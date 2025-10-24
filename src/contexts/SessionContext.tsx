"use client";
import React, { useCallback } from "react";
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

	const sessionReducer = useCallback(
		(
			state: {
				user: User | null;
				session: Session | null;
				loading: boolean;
				error: Error | null;
			},
			action:
				| { type: "session"; payload: Session | null }
				| { type: "user"; payload: User | null }
				| { type: "error"; payload: Error | null }
				| { type: "loading"; payload: boolean }
		) => {
			switch (action.type) {
				case "session":
					return {
						...state,
						session: action.payload as Session,
						user: action.payload?.user ?? null,
						loading: false,
						error: null,
					};
				case "user":
					return { ...state, user: action.payload as User, loading: false, error: null };
				case "loading":
					return { ...state, loading: action.payload as boolean };
				case "error":
					return { ...state, error: action.payload as Error };
				default:
					return state;
			}
		},
		[]
	);

	const [sessionState, dispatchSession] = React.useReducer(sessionReducer, {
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
				payload: true,
			});
			dispatchSession({
				type: "error",
				payload: null,
			});

			try {
				const {
					data: { session },
					error: sessionError,
				} = await supabase.auth.getSession();

				if (sessionError) {
					env.ENV_STATE === "dev" &&
						console.log("Error getting initial session:", sessionError);
					dispatchSession({ type: "error", payload: sessionError });
				}

				if (mounted && session) {
					dispatchSession({ type: "session", payload: session });
				}
			} catch (err) {
				env.ENV_STATE === "dev" && console.log("Error initializing session:", err);
				dispatchSession({
					type: "error",
					payload: new Error("Failed to initialize a session"),
				});
			} finally {
				if (mounted) {
					dispatchSession({
						type: "loading",
						payload: false,
					});
				}
			}
		};

		initializeSession();

		return () => {
			mounted = false;
		};
	}, []);

	// Sign in with OAuth provider
	const signIn = async (provider: "google" = "google") => {
		try {
			dispatchSession({ type: "loading", payload: true });
			dispatchSession({ type: "error", payload: null });

			// Prefer the browser origin in client runtime so production doesn't redirect to localhost
			const origin =
				typeof window !== "undefined" && window.location?.origin
					? window.location.origin
					: env.BASE_URL;
			const redirectTo = `${origin.replace(/\/$/, "")}/auth/callback`;

			const { data, error: signInError } = await supabase.auth.signInWithOAuth({
				provider,
				options: {
					redirectTo,
					queryParams: {
						access_type: "offline",
						prompt: "consent",
					},
				},
			});

			if (signInError) {
				dispatchSession({ type: "error", payload: signInError });
				throw signInError;
			}

			env.ENV_STATE === "dev" && console.log("Sign in initiated:", data);
		} catch (err) {
			env.ENV_STATE === "dev" && console.log("Sign in error:", err);
			const message = err instanceof Error ? err.message : "Failed to sign in";
			dispatchSession({ type: "error", payload: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", payload: false });
			router.refresh();
		}
	};

	// Sign out
	const signOut = async () => {
		try {
			dispatchSession({ type: "loading", payload: true });
			dispatchSession({ type: "error", payload: null });

			const { error: signOutError } = await supabase.auth.signOut();

			if (signOutError) {
				dispatchSession({ type: "error", payload: signOutError });
				throw signOutError;
			}

			dispatchSession({ type: "session", payload: null });
			dispatchSession({ type: "user", payload: null });

			env.ENV_STATE === "dev" && console.log("User signed out successfully");
		} catch (err) {
			env.ENV_STATE === "dev" && console.log("Sign out error:", err);
			const message = err instanceof Error ? err.message : "Failed to sign out";
			dispatchSession({ type: "error", payload: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", payload: false });
		}
	};

	// Refresh session
	const refreshSession = async () => {
		try {
			dispatchSession({ type: "loading", payload: true });
			dispatchSession({ type: "error", payload: null });

			const {
				data: { session: refreshedSession },
				error: refreshError,
			} = await supabase.auth.refreshSession();

			if (refreshError) {
				dispatchSession({ type: "error", payload: refreshError });
				throw refreshError;
			}

			if (refreshedSession) {
				dispatchSession({ type: "session", payload: refreshedSession });
			}

			env.ENV_STATE === "dev" && console.log("Session refreshed successfully");
		} catch (err) {
			env.ENV_STATE === "dev" && console.log("Session refresh error:", err);
			const message = err instanceof Error ? err.message : "Failed to refresh session";
			dispatchSession({ type: "error", payload: new Error(message) });
			throw new Error(message);
		} finally {
			dispatchSession({ type: "loading", payload: false });
		}
	};

	const payload: SessionContextType = {
		session: sessionState.session,
		user: sessionState.user,
		loading: sessionState.loading,
		isAuthenticated: !!sessionState.user && !!sessionState.session,
		signIn,
		signOut,
		refreshSession,
		error: sessionState.error?.message || null,
	};

	return <SessionContext.Provider value={payload}>{children}</SessionContext.Provider>;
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
