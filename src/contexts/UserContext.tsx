"use client";
import { UserAction, UserContextType, UserState } from "@/types/UserTypes";
import React, {
	createContext,
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useReducer,
} from "react";
import { useSession } from "./SessionContext";
import { supabase } from "@/lib/supabase/client";
import { safeUserData, validateUserData } from "@/Utils/UserValidation";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import axios, { AxiosError } from "axios";
const initialState: UserState = {
	user: null,
	loading: false,
	error: null,
	paymentType: null,
	isRegistered: false,
	packageType: null,
	refetchUser: async () => {
		return;
	},
};
const userReducer = (state: UserState, action: UserAction): UserState => {
	switch (action.type) {
		case "SET_USER":
			return {
				...state,
				user: action.payload,
			};
		case "SET_LOADING":
			return {
				...state,
				loading: action.payload,
			};
		case "SET_ERROR":
			return {
				...state,
				error: action.payload,
			};
		case "SET_PAYMENT_TYPE":
			return {
				...state,
				paymentType: action.payload,
			};
		case "SET_PACKAGE_TYPE":
			return {
				...state,
				packageType: action.payload,
			};
		case "SET_IS_REGISTERED":
			return {
				...state,
				isRegistered: action.payload,
			};
		case "RESET_USER_STATE":
			return {
				...initialState,
				refetchUser: state.refetchUser,
			};
		default:
			return state;
	}
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const { user, isAuthenticated, loading } = useSession();
	const [state, dispatch] = useReducer(userReducer, initialState);

	const fetchUserInfo = useCallback(async () => {
		if (loading) {
			return;
		}

		if (!isAuthenticated || !user) {
			dispatch({
				type: "RESET_USER_STATE",
			});
			return;
		}
		try {
			dispatch({
				type: "SET_LOADING",
				payload: true,
			});

			const userData = await axios.get("/api/users/by-auth", {
				params: { authId: user.id },
			});

			if (userData.data.success === false) {
				throw new Error("Error fetching user data");
			}
			// Check if user exists in the table
			if (userData.data.success && userData.data.data) {
				if (validateUserData(userData.data.data)) {
					const safeData = safeUserData(userData.data.data);
					if (safeData) {
						dispatch({
							type: "SET_USER",
							payload: safeData,
						});

						dispatch({
							type: "SET_PACKAGE_TYPE",
							payload: safeData.package_type ?? "notJGEC",
						});
						dispatch({
							type: "SET_PAYMENT_TYPE",
							payload: safeData.payment_type ?? null,
						});
						dispatch({
							type: "SET_IS_REGISTERED",
							payload: true,
						});
					} else {
						throw new Error("Invalid user data format");
					}
				} else {
					// User exists but data format is invalid
					dispatch({
						type: "SET_IS_REGISTERED",
						payload: false,
					});
					dispatch({
						type: "SET_USER",
						payload: null,
					});
				}
			} else {
				// User doesn't exist in saved_user_data table
				dispatch({
					type: "SET_IS_REGISTERED",
					payload: false,
				});
				dispatch({
					type: "SET_USER",
					payload: null,
				});
			}
		} catch (error) {
			if (axios.isAxiosError(error)) {
				if (error.response?.status === 404 || error.response?.data.code === "PGRST116") {
					// No rows found
					dispatch({
						type: "SET_IS_REGISTERED",
						payload: false,
					});
					dispatch({
						type: "SET_USER",
						payload: null,
					});
					return;
				}
			}
			const errorMessage =
				error instanceof Error
					? error.message
					: typeof error === "string"
						? error
						: "Unknown error occurred while fetching user data";
			dispatch({
				type: "SET_ERROR",
				payload: (error as Error).message,
			});
			env.ENV_STATE === "dev" && console.error("Error fetching user data:", error);
		} finally {
			dispatch({
				type: "SET_LOADING",
				payload: false,
			});
		}
	}, [isAuthenticated, user, loading]);

	useEffect(() => {
		fetchUserInfo();
	}, [fetchUserInfo]);

	const refetchUser = useCallback(async () => {
		try {
			await fetchUserInfo();
		} catch (error) {
			env.ENV_STATE === "dev" && console.error("Error in refetchUser:", error);
		}
	}, [fetchUserInfo]);

	const value: UserContextType = {
		state: {
			...state,
			refetchUser,
		},
		dispatch,
	};

	return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

const useUser = () => {
	const context = useContext(UserContext);
	if (context === undefined) {
		throw new Error("useUser must be used within a UserProvider");
	}
	return context;
};

export const useSafeUser = () => {
	const { state } = useUser();

	const safeUser = state.user
		? {
				username: state.user.username ?? "Unknown",
				first_name: state.user.first_name ?? "",
				last_name: state.user.last_name ?? "",
				email: state.user.email ?? "",
				mobile_no: state.user.mobile_no ?? "",
				department: state.user.department ?? "",
				yearOfStudy: state.user.yearOfStudy ?? 0,
				year_of_passing: state.user.year_of_passing ?? 0,
				college: state.user.college ?? "",
				package_type: state.user.package_type ?? "notJGEC",
				payment_type: state.user.payment_type ?? null,
				paid: state.user.paid,
				amount_to_be_paid: state.user.amount_to_be_paid,
				token: state.user.token,
				gender: state.user.gender,
			}
		: null;

	return {
		...state,
		user: safeUser,
	};
};
