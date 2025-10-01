"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { createTeam } from "@/lib/teams/create-team";
import { env } from "@/constatnts/env";
import { useSession } from "@/contexts/SessionContext";

/*****************************************************************************
// Add a new field (example):
// 1. Update FieldName type
type FieldName = "name" | "password" | "retype_password" | "email";

// 2. Update interfaces
interface FormData {
  // ... existing fields
  email: string;
}

// 3. Add validation rules
const validationSchema = {
  // ... existing rules
  email: {
    required: (value: string) => value.length === 0 ? "Email is required" : null,
    pattern: (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return value.length > 0 && !emailRegex.test(value) ? "Invalid email format" : null;
    }
  }
};
*****************************************************************************/

// Types
type FieldName = "name" | "maximum_members";

interface FormData {
	name: string;
	maximum_members: number;
}

interface FormErrors {
	name: string[];
	maximum_members: string[];
}

interface FormTouched {
	name: boolean;
	maximum_members: boolean;
}

interface FormState {
	data: FormData;
	errors: FormErrors;
	touched: FormTouched;
	isSubmitting: boolean;
	isValid: boolean;
}

// Form Actions
type FormAction =
	| { type: "SET_FIELD_VALUE"; field: FieldName; value: string }
	| { type: "SET_FIELD_TOUCHED"; field: FieldName }
	| { type: "SET_FIELD_ERROR"; field: FieldName; errors: string[] }
	| { type: "SET_ALL_TOUCHED" }
	| { type: "VALIDATE_FORM" }
	| { type: "SUBMIT_START" }
	| { type: "SUBMIT_END" }
	| { type: "RESET_FORM" };

// Validation Configuration
interface ValidationRule {
	(value: string, allValues?: FormData): string | null;
}

interface FieldValidation {
	[ruleName: string]: ValidationRule;
}

interface ValidationSchema {
	name: FieldValidation;
	maximum_members: FieldValidation;
}

// Validation functions
const validationSchema: ValidationSchema = {
	name: {
		required: (value: string) => (value.length === 0 ? "Team name is required" : null),
		minLength: (value: string) =>
			value.length > 0 && value.length < 3 ? "Team name must be at least 3 characters" : null,
		maxLength: (value: string) =>
			value.length > 50 ? "Team name must be less than 50 characters" : null,
		pattern: (value: string) => {
			const regex = /^[a-zA-Z0-9\s-_]+$/;
			return value.length > 0 && !regex.test(value)
				? "Team name can only contain letters, numbers, spaces, hyphens, and underscores"
				: null;
		},
	},
	maximum_members: {
		required: (value: string) => (value.length === 0 ? "Maximum members is required" : null),
		isNumber: (value: string) =>
			value.length > 0 && isNaN(Number(value)) ? "Maximum members must be a number" : null,
		minValue: (value: string) =>
			value.length > 0 && Number(value) < env.MIN_TEAM_MEMBERS
				? `There must be at least ${env.MIN_TEAM_MEMBERS} member`
				: null,
		maxValue: (value: string) =>
			value.length > 0 && Number(value) > env.MAX_TEAM_MEMBERS
				? `Maximum members cannot exceed ${env.MAX_TEAM_MEMBERS}`
				: null,
	},
};

// Utility functions
const validateField = (field: FieldName, value: string, allValues: FormData): string[] => {
	const fieldValidation = validationSchema[field];
	const errors: string[] = [];

	Object.values(fieldValidation).forEach((validator) => {
		const error = validator(value, allValues);
		if (error) errors.push(error);
	});

	return errors;
};

const validateAllFields = (data: FormData): FormErrors => {
	return {
		name: validateField("name", data.name, data),
		maximum_members: validateField("maximum_members", String(data.maximum_members), data),
	};
};

const isFormValid = (errors: FormErrors): boolean => {
	return Object.values(errors).every((fieldErrors) => fieldErrors.length === 0);
};

const hasRequiredFields = (data: FormData): boolean => {
	return !!(data.name && data.maximum_members);
};

// Initial state
const initialState: FormState = {
	data: {
		name: "",
		maximum_members: 0,
	},
	errors: {
		name: [],
		maximum_members: [],
	},
	touched: {
		name: false,
		maximum_members: false,
	},
	isSubmitting: false,
	isValid: false,
};

// Form reducer
function formReducer(state: FormState, action: FormAction): FormState {
	switch (action.type) {
		case "SET_FIELD_VALUE": {
			const newData = {
				...state.data,
				[action.field]: action.value,
			};

			// Validate the changed field if it's been touched
			const fieldErrors = state.touched[action.field]
				? validateField(action.field, action.value, newData)
				: state.errors[action.field];

			const newErrors = {
				...state.errors,
				[action.field]: fieldErrors,
			};

			return {
				...state,
				data: newData,
				errors: newErrors,
				isValid: isFormValid(newErrors) && hasRequiredFields(newData),
			};
		}

		case "SET_FIELD_TOUCHED": {
			const newTouched = {
				...state.touched,
				[action.field]: true,
			};

			const fieldValue =
				action.field === "maximum_members"
					? String(state.data.maximum_members)
					: state.data[action.field];
			const fieldErrors = validateField(action.field, fieldValue, state.data);
			const newErrors = {
				...state.errors,
				[action.field]: fieldErrors,
			};

			return {
				...state,
				touched: newTouched,
				errors: newErrors,
				isValid: isFormValid(newErrors) && hasRequiredFields(state.data),
			};
		}

		case "SET_FIELD_ERROR": {
			const newErrors = {
				...state.errors,
				[action.field]: action.errors,
			};

			return {
				...state,
				errors: newErrors,
				isValid: isFormValid(newErrors) && hasRequiredFields(state.data),
			};
		}

		case "SET_ALL_TOUCHED": {
			const newTouched = {
				name: true,
				password: true,
				retype_password: true,
				maximum_members: true,
			};

			const newErrors = validateAllFields(state.data);

			return {
				...state,
				touched: newTouched,
				errors: newErrors,
				isValid: isFormValid(newErrors) && hasRequiredFields(state.data),
			};
		}

		case "VALIDATE_FORM": {
			const newErrors = validateAllFields(state.data);
			const newTouched = {
				name: true,
				password: true,
				retype_password: true,
				maximum_members: true,
			};

			return {
				...state,
				errors: newErrors,
				touched: newTouched,
				isValid: isFormValid(newErrors) && hasRequiredFields(state.data),
			};
		}

		case "SUBMIT_START": {
			return {
				...state,
				isSubmitting: true,
			};
		}

		case "SUBMIT_END": {
			return {
				...state,
				isSubmitting: false,
			};
		}

		case "RESET_FORM": {
			return initialState;
		}

		default:
			return state;
	}
}

// Custom hook for form management
function useFormManager() {
	const [state, dispatch] = React.useReducer(formReducer, initialState);

	const setFieldValue = React.useCallback((field: FieldName, value: string) => {
		dispatch({ type: "SET_FIELD_VALUE", field, value });
	}, []);

	const setFieldTouched = React.useCallback((field: FieldName) => {
		dispatch({ type: "SET_FIELD_TOUCHED", field });
	}, []);

	const validateForm = React.useCallback(() => {
		dispatch({ type: "VALIDATE_FORM" });
		return state.isValid;
	}, [state.isValid]);

	const handleSubmit = React.useCallback(() => {
		dispatch({ type: "SUBMIT_START" });
		// Validate first
		dispatch({ type: "VALIDATE_FORM" });
		return state.isValid;
	}, [state.isValid]);

	const endSubmit = React.useCallback(() => {
		dispatch({ type: "SUBMIT_END" });
	}, []);

	const resetForm = React.useCallback(() => {
		dispatch({ type: "RESET_FORM" });
	}, []);

	return {
		state,
		actions: {
			setFieldValue,
			setFieldTouched,
			validateForm,
			handleSubmit,
			endSubmit,
			resetForm,
		},
	};
}

export const UniqueForm = () => {
	const { user } = useSession();
	const { state, actions } = useFormManager();

	const handleFieldChange = (field: FieldName, value: string) => {
		actions.setFieldValue(field, value);
	};

	const handleFieldBlur = (field: FieldName) => {
		actions.setFieldTouched(field);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const isValid = actions.handleSubmit();

		if (isValid) {
			console.log("Form is valid! Submitting:", state.data);
			// alert("Team created successfully!");
			try {
				await createTeam({
					name: state.data.name,
					leader_id: user!.id,
					maximum_members: state.data.maximum_members,
				});
			} catch (error) {
				console.error("Error creating team:", error);
			}
			// actions.resetForm(); // Reset after successful submission
		} else {
			console.log("Form has errors:", state.errors);
		}

		actions.endSubmit();
	};

	const getFieldClassName = (fieldName: FieldName) => {
		const hasError = state.touched[fieldName] && state.errors[fieldName].length > 0;
		return `rounded border shadow-none focus-visible:ring-0 focus-visible:outline-none ${
			hasError
				? "border-red-500 focus:border-red-500"
				: "border-gray-300 focus:border-blue-500"
		}`;
	};

	const isSubmitDisabled = !state.isValid || state.isSubmitting || !hasRequiredFields(state.data);

	return (
		<Card className="w-full max-w-xl rounded-2xl border border-gray-200 shadow-lg before:bg-white/10 after:bg-white/50">
			<CardHeader>
				<CardTitle className="text-center text-2xl font-semibold text-gray-800">
					Create Your Team
				</CardTitle>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit} className="space-y-5">
					{/* Team Name Field */}
					<div>
						<Label htmlFor="name">Team Name</Label>
						<Input
							id="name"
							type="text"
							placeholder="Enter team name"
							value={state.data.name}
							onChange={(e) => handleFieldChange("name", e.target.value)}
							onBlur={() => handleFieldBlur("name")}
							className={getFieldClassName("name")}
							disabled={state.isSubmitting}
						/>
						{state.touched.name && state.errors.name.length > 0 && (
							<div className="mt-1 space-y-1">
								{state.errors.name.map((error, index) => (
									<p key={index} className="text-sm text-red-600">
										{error}
									</p>
								))}
							</div>
						)}
					</div>

					{/* Maximum Members Field */}
					<div>
						<Label htmlFor="maximum_members">Maximum Members</Label>
						<Input
							id="maximum_members"
							type="number"
							placeholder="Enter maximum members"
							value={state.data.maximum_members}
							onChange={(e) => handleFieldChange("maximum_members", e.target.value)}
							onBlur={() => handleFieldBlur("maximum_members")}
							className={getFieldClassName("maximum_members")}
							disabled={state.isSubmitting}
						/>
						{state.touched.maximum_members &&
							state.errors.maximum_members.length > 0 && (
								<div className="mt-1 space-y-1">
									{state.errors.maximum_members.map((error, index) => (
										<p key={index} className="text-sm text-red-600">
											{error}
										</p>
									))}
								</div>
							)}
					</div>

					<Button
						type="submit"
						className="w-full rounded-xl font-medium text-white shadow-md hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
						disabled={isSubmitDisabled}
					>
						{state.isSubmitting ? "Creating Team..." : "Create Team"}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
};
