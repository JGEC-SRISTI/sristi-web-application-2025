"use client";
import React from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { env } from "@/constatnts/env";
import { useRouter } from "next/navigation";

// Types for session management
export interface SessionContextType {
	user: User | null;
	session: Session | null;
	loading: boolean;
	isAuthenticated: boolean;
	signIn: (provider?: "google") => Promise<void>;
	signOut: () => Promise<void>;
	refreshSession: () => Promise<void>;
	error: string | null;
}

// Create the context
const SessionContext = React.createContext<SessionContextType | undefined>(undefined);

// Session Provider Props
interface SessionProviderProps {
	children: React.ReactNode;
}

// Session Provider Component
const SessionProvider: React.FC<SessionProviderProps> = ({ children }) => {
	const router = useRouter();

	const _manage_session_state = (
		state: {
			user: User | null;
			session: Session | null;
			loading: boolean;
			error: Error | null;
		},
		action:
			| { type: "session"; value: Session | null }
			| { type: "user"; value: User | null }
			| { type: "error"; value: Error | null }
			| { type: "loading"; value: boolean }
	) => {
		switch (action.type) {
			case "session":
				return {
					...state,
					session: action.value as Session,
					user: action.value ? (action.value.user as User) : null,
					loading: false,
					error: null,
				};
			case "user":
				return { ...state, user: action.value as User, loading: false, error: null };
			case "loading":
				return { ...state, loading: action.value as boolean };
			case "error":
				return { ...state, error: action.value as Error };
			default:
				return state;
		}
	};

	const [sessionState, dispatchSession] = React.useReducer(_manage_session_state, {
		user: null,
		session: null,
		loading: true,
		error: null,
	});

	// Initialize session on mount
	React.useEffect(() => {
		let mounted = true;

		const initializeSession = async () => {
			dispatchSession({
				type: "loading",
				value: true,
			});
			try {
				const {
					data: { session: initialSession },
					error: sessionError,
				} = await supabase.auth.getSession();

				if (sessionError) {
					console.error("Error getting initial session:", sessionError);
					dispatchSession({ type: "error", value: sessionError });
				} else if (mounted && initialSession) {
					dispatchSession({ type: "session", value: initialSession });
				}
			} catch (err) {
				console.error("Error initializing session:", err);
				dispatchSession({
					type: "error",
					value: new Error("Failed to initialize a session"),
				});
			} finally {
				if (mounted) {
					dispatchSession({
						type: "loading",
						value: false,
					});
				}
			}
		};

		initializeSession();

		// Listen for auth state changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange(async (event, newSession) => {
			console.log("Auth state changed:", event, newSession?.user?.email);

			if (mounted && newSession) {
				dispatchSession({
					type: "session",
					value: newSession,
				});

				// Enhanced session persistence
				if (newSession) {
					// SessionStorage.storeSession(newSession);
					// SessionStorage.setSessionCookie(newSession);
				} else {
					// SessionStorage.clearSession();
					// SessionStorage.clearSessionCookie();
				}

				// Handle different auth events
				switch (event) {
					case "SIGNED_IN":
						console.log("User signed in successfully");
						// SessionStorage.updateLastActivity();
						break;
					case "SIGNED_OUT":
						console.log("User signed out");
						// SessionStorage.clearAllData();
						break;
					case "TOKEN_REFRESHED":
						console.log("Session token refreshed");
						// SessionStorage.updateLastActivity();
						break;
					case "USER_UPDATED":
						console.log("User profile updated");
						break;
				}
			}
		});

		return () => {
			mounted = false;
			subscription.unsubscribe();
		};
	}, []);

	// Sign in with OAuth provider
	const signIn = async (provider: "google" = "google") => {
		try {
			dispatchSession({ type: "loading", value: true });
			dispatchSession({ type: "error", value: null });

			const { data, error: signInError } = await supabase.auth.signInWithOAuth({
				provider,
				options: {
					redirectTo: `${env.BASE_URL}/auth/callback`,
					queryParams: {
						access_type: "offline",
						prompt: "consent",
					},
					// Additional options can be added here
				},
				// Additional headers can be added here
			});

			if (signInError) {
				dispatchSession({ type: "error", value: signInError });
				throw signInError;
			}

			console.log("Sign in initiated:", data);
		} catch (err) {
			console.error("Sign in error:", err);
			const message = err instanceof Error ? err.message : "Failed to sign in";
			dispatchSession({ type: "error", value: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", value: false });
			router.refresh();
		}
	};

	// Sign out
	const signOut = async () => {
		try {
			dispatchSession({ type: "loading", value: true });
			dispatchSession({ type: "error", value: null });

			const { error: signOutError } = await supabase.auth.signOut();

			if (signOutError) {
				dispatchSession({ type: "error", value: signOutError });
				throw signOutError;
			}

			dispatchSession({ type: "session", value: null });
			dispatchSession({ type: "user", value: null });

			console.log("User signed out successfully");
		} catch (err) {
			console.error("Sign out error:", err);
			const message = err instanceof Error ? err.message : "Failed to sign out";
			dispatchSession({ type: "error", value: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", value: false });
		}
	};

	// Refresh session
	const refreshSession = async () => {
		try {
			dispatchSession({ type: "loading", value: true });
			dispatchSession({ type: "error", value: null });

			const {
				data: { session: refreshedSession },
				error: refreshError,
			} = await supabase.auth.refreshSession();

			if (refreshError) {
				dispatchSession({ type: "error", value: refreshError });
				throw refreshError;
			}

			if (refreshedSession) {
				dispatchSession({ type: "session", value: refreshedSession });
			}

			console.log("Session refreshed successfully");
		} catch (err) {
			console.error("Session refresh error:", err);
			const message = err instanceof Error ? err.message : "Failed to refresh session";
			dispatchSession({ type: "error", value: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", value: false });
		}
	};

	const value: SessionContextType = {
		session: sessionState.session,
		user: sessionState.user,
		loading: sessionState.loading,
		isAuthenticated: !!sessionState.user && !!sessionState.session,
		signIn,
		signOut,
		refreshSession,
		error: sessionState.error?.message || null,
	};

	return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

// Custom hook to use the session context
export const useSession = (): SessionContextType => {
	const context = React.useContext(SessionContext);
	if (context === undefined) {
		throw new Error("useSession must be used within a SessionProvider");
	}
	return context;
};

// Hook for protected routes
export const useRequireAuth = () => {
	const { user, loading } = useSession();
	const [shouldRedirect, setShouldRedirect] = React.useState(false);

	React.useEffect(() => {
		if (!loading && !user) {
			setShouldRedirect(true);
		}
	}, [user, loading]);

	return {
		user,
		loading,
		shouldRedirect,
		isAuthenticated: !!user,
	};
};

export { SessionProvider };
