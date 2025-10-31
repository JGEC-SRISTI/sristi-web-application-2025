"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { userForm } from "../../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Timeline } from "../ui/timeline";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import axios from "axios";
import { registerUser, verifyParticipationKey } from "@/services/userService";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useSafeUser } from "@/contexts/UserContext";
import { env } from "@/constatnts/env";
import { useToast } from "../ui/toast-1";
import { ParticipationKeyModal } from "../custom/ParticipationKeyModal";
import Loading from "@/app/loading";

function debounce(func: Function, delay: number) {
	let timeoutId: NodeJS.Timeout;
	return (...args: any[]) => {
		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => func(...args), delay);
	};
}

function normalizeCollegeKey(s?: string) {
	if (!s) return "";
	return s
		.toLowerCase()
		.replace(/[^a-z0-9\s]/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

function toTitleCase(s: string) {
	return s
		.toLowerCase()
		.split(" ")
		.map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : ""))
		.join(" ");
}

const RegisterPage = ({ user }: { user: User | null }) => {
	const router = useRouter();
	const registerButtonRef = useRef<HTMLButtonElement>(null);
	const [formData, setFormData] = useState<userForm>({
		username: "",
		firstName: "",
		lastName: "",
		mobileNumber: "",
		department: "",
		yearOfStudy: 0,
		yearOfPassing: 0,
		collegeName: "",
		package: "full",
		gender: "male",
	});
	const [allColleges, setAllColleges] = useState<string[]>([]);
	const [collegeSuggestions, setCollegeSuggestions] = useState<string[]>([]);
	const [isOtherSelected, setIsOtherSelected] = useState(false);
	const [collegeInput, setCollegeInput] = useState("");
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [isLoadingColleges, setIsLoadingColleges] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isRegisterting, setIsRegisterting] = useState(false);
	const [showKeyModal, setShowKeyModal] = useState(false);
	const [participationKey, setParticipationKey] = useState<string | undefined>(undefined);
	const { user: RegisteredUser } = useSafeUser();
	const { showToast } = useToast();
	useEffect(() => {
		if (isLoading) return;
		if (RegisteredUser) {
			router.replace("/users/me");
		}
	}, [RegisteredUser, router]);

	// const fetchAllColleges = useCallback(async () => {
	// 	setIsLoadingColleges(true);
	// 	try {
	// 		const { data, error } = await supabase
	// 			.from(db.tables.SAVED_USER_TABLE)
	// 			.select("college")
	// 			.not("college", "is", null)
	// 			.order("college");

	// 		if (error) {
	// 			env.ENV_STATE === "dev" && console.error("Error fetching colleges:", error);
	// 			return;
	// 		}

	// 		const map = new Map<string, string>();
	// 		data.map((item) => item.college)
	// 			.filter(Boolean)
	// 			.forEach((raw) => {
	// 				const key = normalizeCollegeKey(raw as string);
	// 				if (!map.has(key)) {
	// 					map.set(key, toTitleCase((raw as string).trim()));
	// 				}
	// 			});

	// 		const colleges = Array.from(map.values());
	// 		setAllColleges(colleges);
	// 	} catch (error) {
	// 		env.ENV_STATE === "dev" && console.error("Error fetching all colleges:", error);
	// 	} finally {
	// 		setIsLoadingColleges(false);
	// 	}
	// }, []);

	// useEffect(() => {
	// 	fetchAllColleges();
	// }, [fetchAllColleges]);

	// const filterCollegeSuggestions = useCallback(
	// 	debounce((query: string) => {
	// 		if (query.length < 2) {
	// 			const popularColleges = allColleges
	// 				.filter((college) => college !== "Jalpaiguri Government Engineering College")
	// 				.slice(0, 8);
	// 			setCollegeSuggestions(popularColleges);
	// 			setIsDropdownOpen(popularColleges.length > 0);
	// 			return;
	// 		}

	// 		const filtered = allColleges
	// 			.filter((college) =>
	// 				normalizeCollegeKey(college).includes(normalizeCollegeKey(query))
	// 			)
	// 			.slice(0, 10);

	// 		setCollegeSuggestions(filtered);
	// 		setIsDropdownOpen(true);
	// 	}, 200),
	// 	[allColleges]
	// );

	// useEffect(() => {
	// 	if (isOtherSelected) {
	// 		filterCollegeSuggestions(collegeInput);
	// 	} else {
	// 		setCollegeSuggestions([]);
	// 		setIsDropdownOpen(false);
	// 	}
	// }, [collegeInput, isOtherSelected, filterCollegeSuggestions]);

	if (!user) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-black">
				<div className="text-center">
					<div className="matrix-text text-2xl font-bold text-green-400">
						SYSTEM MESSAGE
					</div>
					<div className="mt-4 text-lg text-green-300">
						Please log in to access the registration protocol
					</div>
				</div>
			</div>
		);
	}

	const handleCollegeSelect = (value: string) => {
		if (value === "other") {
			setIsOtherSelected(true);
			setFormData({ ...formData, collegeName: "", package: "notJGEC" });
			setCollegeInput("");
			const initialSuggestions = allColleges
				.filter((college) => college !== "Jalpaiguri Government Engineering College")
				.slice(0, 8);
			setCollegeSuggestions(initialSuggestions);
			setIsDropdownOpen(true);
		} else {
			setIsOtherSelected(false);
			setFormData({
				...formData,
				collegeName: value,
				package: value === "Jalpaiguri Government Engineering College" ? "full" : "notJGEC",
			});
			setCollegeInput(value);
			setIsDropdownOpen(false);
		}
	};

	const handleCollegeInputChange = (value: string) => {
		setCollegeInput(value);
		if (isOtherSelected) {
			setFormData({ ...formData, collegeName: value, package: "notJGEC" });
		}
	};

	const handleSuggestionClick = (suggestion: string) => {
		setCollegeInput(suggestion);
		setFormData({ ...formData, collegeName: suggestion, package: "notJGEC" });
		setIsDropdownOpen(false);
	};

	const handleInputFocus = () => {
		if (collegeInput.length === 0 && allColleges.length > 0) {
			const initialSuggestions = allColleges
				.filter((college) => college !== "Jalpaiguri Government Engineering College")
				.slice(0, 8);
			setCollegeSuggestions(initialSuggestions);
		}
		setIsDropdownOpen(true);
	};

	const handleInputBlur = () => {
		setTimeout(() => setIsDropdownOpen(false), 200);
	};

	const handleParticipationKeySubmit = async (key: string) => {
		try {
			setIsLoading(true);
			// Verify the key with backend before proceeding
			const data = await verifyParticipationKey(key);
			setParticipationKey(key);
			setShowKeyModal(false);
			data &&
				showToast(
					"Participation key verified! Proceeding with registration...",
					"success",
					"top-right"
				);
			// Trigger registration with the key
			setTimeout(() => handleRegister(key), 500);
		} catch (error) {
			setIsLoading(false);
			// Key verification failed, throw error to modal
			showToast("Invalid or already used participation key", "error", "top-right");
			throw new Error("Invalid or already used participation key");
		}
		// finally {
		// 	setIsLoading(false);
		// }
	};

	const handleRegisterClick = async () => {
		if (!(formData.firstName && formData.lastName && formData.username)) {
			showToast("Please fill in all required fields", "error", "top-right");
		}
		if (formData.mobileNumber.length !== 10) {
			showToast("Please enter a valid 10-digit mobile number", "error", "top-right");
			// throw new Error("Invalid mobile number");
			return;
		}
		if (!formData.department) {
			showToast("Please enter your department", "error", "top-right");
			return;
		}
		if (formData.yearOfStudy === 0) {
			showToast("Please select your year of study", "error", "top-right");
			// throw new Error("Year of study not selected");
			return;
		}
		if (formData.yearOfPassing === 0) {
			showToast("Please enter your year of passing", "error", "top-right");
			// throw new Error("Year of passing not entered");
			return;
		}
		if (!formData.collegeName) {
			showToast("Please select or enter a college name", "error", "top-right");
			// throw new Error("College name not entered");
			return;
		}

		try {
			// Check if mobile number already exists
			const { data } = await axios.get("/api/users/checkPhone", {
				params: { phone: formData.mobileNumber },
			});

			if (data.exists) {
				showToast(
					"This mobile number is already registered. Please use a different number.",
					"error",
					"top-right"
				);
				return;
			}

			setShowKeyModal(true);
		} catch (err) {
			console.error("Mobile number validation failed:", err);
			showToast("Something went wrong. Please try again.", "error", "top-right");
		}
	};

	const handleRegister = async (keyOverride?: string) => {
		try {
			setIsRegisterting(true);
			if (
				!(formData.firstName && formData.lastName && formData.username && formData.gender)
			) {
				showToast("Please fill in all required fields", "error", "top-right");
			}
			if (formData.mobileNumber.length !== 10) {
				showToast("Please enter a valid 10-digit mobile number", "error", "top-right");
				throw new Error("Invalid mobile number");
			}
			if (formData.yearOfStudy === 0) {
				showToast("Please select your year of study", "error", "top-right");
				throw new Error("Year of study not selected");
			}
			if (formData.yearOfPassing === 0) {
				showToast("Please enter your year of passing", "error", "top-right");
				throw new Error("Year of passing not entered");
			}
			if (!formData.collegeName) {
				showToast("Please select or enter a college name", "error", "top-right");
				throw new Error("College name not entered");
			}

			const cleanedCollege = toTitleCase(formData.collegeName.trim());
			const payload: typeof formData = {
				...formData,
				collegeName: cleanedCollege,
				package:
					cleanedCollege === "Jalpaiguri Government Engineering College"
						? "full"
						: "notJGEC",
			};

			const keyToUse = keyOverride || participationKey;
			const res = await registerUser(user, payload, keyToUse);
			console.log(res);
			if (res) {
				// Try to send email, but don't block registration if it fails
				try {
					await axios.post("/api/send-email", {
						firstname: formData.firstName,
						lastname: formData.lastName,
						toEmail: user?.email,
						subject: "Welcome To SRISTI",
					});
					console.log("Welcome email sent successfully");
				} catch (emailError) {
					// Log error but don't block registration flow
					console.error("Failed to send welcome email:", emailError);
					// Optionally show a subtle warning to user
					// showToast("Registration successful! (Email notification could not be sent)", "warning", "top-right");
				}

				if (keyToUse) {
					showToast(
						"Registration successful with participation key! Welcome to SRISTI",
						"success",
						"top-right"
					);
					// If key was used, user is already paid, redirect to home
					router.push("/users/me");
				} else {
					showToast("Registration successful! Welcome to SRISTI", "success", "top-right");
					if (env.PAGE_ACCESS) {
						router.push("/payments/online");
					} else {
						router.push("/");
					}
				}
			}
		} catch (error) {
			console.log(error);
			if (error instanceof Error) {
				env.ENV_STATE === "dev" && console.error("Registration error:", error);

				// Check for duplicate constraints
				if (
					error.message.includes("mobile_no") ||
					error.message.includes("Mobile number")
				) {
					showToast(
						"This mobile number is already registered. Please use a different number.",
						"error",
						"top-right"
					);
				} else if (
					error.message.includes("username") ||
					error.message.includes("Username")
				) {
					showToast(
						"This username is already taken. Please choose a different username.",
						"error",
						"top-right"
					);
				} else if (error.message.includes("participation key")) {
					showToast(error.message, "error", "top-right");
				} else if (error.message.includes("409")) {
					showToast(
						"User Registered Successfully. Failed to send Email. Please Reload the page to your dashboard.",
						"error",
						"top-right"
					);
				} else {
					// Generic error message
					showToast(
						"Registration failed. Please check your details and try again.",
						"error",
						"top-right"
					);
				}
			}
			setIsRegisterting(false);
		}
	};

	const data = [
		{
			title: "IDENTITY PROTOCOL",
			content: (
				<form className="w-full max-w-full">
					<div className="grid w-full grid-cols-1 gap-3 sm:gap-6">
						<Input
							type="text"
							placeholder="USERNAME"
							name="username"
							value={formData.username}
							onChange={(e) => setFormData({ ...formData, username: e.target.value })}
							className="matrix-input w-full max-w-full"
						/>
						<Input
							type="text"
							placeholder="FIRST NAME"
							name="firstName"
							value={formData.firstName}
							onChange={(e) =>
								setFormData({ ...formData, firstName: e.target.value })
							}
							className="matrix-input w-full max-w-full"
						/>
						<Input
							type="text"
							placeholder="LAST NAME"
							name="lastName"
							value={formData.lastName}
							onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
							className="matrix-input w-full max-w-full"
						/>
						<Input
							type="tel"
							placeholder="MOBILE NUMBER"
							name="mobileNumber"
							value={formData.mobileNumber}
							onChange={(e) =>
								setFormData({ ...formData, mobileNumber: e.target.value })
							}
							className="matrix-input w-full max-w-full"
						/>
						<Select
							onValueChange={(value) =>
								setFormData({
									...formData,
									gender: value === "male" ? "male" : "female",
								})
							}
						>
							<SelectTrigger className="matrix-select w-full max-w-full">
								<SelectValue placeholder="SELECT GENDER" />
							</SelectTrigger>
							<SelectContent className="matrix-dropdown">
								<SelectItem value="male" className="matrix-dropdown-item">
									MALE
								</SelectItem>
								<SelectItem value="female" className="matrix-dropdown-item">
									FEMALE
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</form>
			),
		},
		{
			title: "ACADEMIC PROFILE",
			content: (
				<form className="w-full max-w-full">
					<div className="grid w-full grid-cols-1 gap-3 sm:gap-6">
						<Input
							type="text"
							placeholder="DEPARTMENT"
							name="department"
							value={formData.department}
							onChange={(e) =>
								setFormData({ ...formData, department: e.target.value })
							}
							className="matrix-input w-full max-w-full"
						/>
						<Select
							onValueChange={(value) =>
								setFormData({ ...formData, yearOfStudy: parseInt(value) })
							}
						>
							<SelectTrigger className="matrix-select w-full max-w-full">
								<SelectValue placeholder="SELECT YEAR OF STUDY" />
							</SelectTrigger>
							<SelectContent className="matrix-dropdown">
								<SelectItem value="1" className="matrix-dropdown-item">
									1ST YEAR
								</SelectItem>
								<SelectItem value="2" className="matrix-dropdown-item">
									2ND YEAR
								</SelectItem>
								<SelectItem value="3" className="matrix-dropdown-item">
									3RD YEAR
								</SelectItem>
								<SelectItem value="4" className="matrix-dropdown-item">
									4TH YEAR
								</SelectItem>
							</SelectContent>
						</Select>
						<Select
							onValueChange={(value) =>
								setFormData({ ...formData, yearOfPassing: parseInt(value) })
							}
						>
							<SelectTrigger className="matrix-select w-full max-w-full">
								<SelectValue placeholder="SELECT YEAR OF PASSING" />
							</SelectTrigger>
							<SelectContent className="matrix-dropdown">
								<SelectItem value="2026" className="matrix-dropdown-item">
									2026
								</SelectItem>
								<SelectItem value="2027" className="matrix-dropdown-item">
									2027
								</SelectItem>
								<SelectItem value="2028" className="matrix-dropdown-item">
									2028
								</SelectItem>
								<SelectItem value="2029" className="matrix-dropdown-item">
									2029
								</SelectItem>
							</SelectContent>
						</Select>
						<div className="relative">
							<Select
								onValueChange={handleCollegeSelect}
								value={isOtherSelected ? "other" : formData.collegeName}
							>
								<SelectTrigger className="matrix-select w-full max-w-full">
									<SelectValue placeholder="SELECT COLLEGE" />
								</SelectTrigger>
								<SelectContent className="matrix-dropdown">
									<SelectItem
										value="Jalpaiguri Government Engineering College"
										className="matrix-dropdown-item"
									>
										JGEC - JALPAIGURI GOVERNMENT ENGINEERING COLLEGE
									</SelectItem>
									<SelectItem value="other" className="matrix-dropdown-item">
										OTHER INSTITUTION
									</SelectItem>
								</SelectContent>
							</Select>
							{isOtherSelected && (
								<div className="relative mt-3 w-full max-w-full">
									<Input
										type="text"
										placeholder="SEARCH COLLEGE NAME..."
										value={collegeInput}
										onChange={(e) => handleCollegeInputChange(e.target.value)}
										onFocus={handleInputFocus}
										onBlur={handleInputBlur}
										className="matrix-input w-full max-w-full"
									/>
								</div>
							)}
						</div>
					</div>
				</form>
			),
		},
		{
			title: "SYSTEM INTEGRATION",
			content: (
				<div className="flex h-20 w-full max-w-full items-center justify-center md:h-40">
					<Button
						ref={registerButtonRef}
						onClick={handleRegisterClick}
						disabled={isRegisterting}
						className="matrix-button relative w-full max-w-full overflow-hidden rounded-none border-2 border-green-500 bg-black px-4 py-3 font-mono text-green-400 transition-all duration-300 hover:border-green-300 hover:text-black hover:shadow-lg hover:shadow-green-500/20 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8 sm:py-4"
					>
						<span className="text-xs font-bold tracking-wider sm:text-sm">
							{isRegisterting ? "INITIALIZING PROFILE..." : "EXECUTE REGISTRATION"}
						</span>
						<div className="matrix-button-glitch"></div>
					</Button>
				</div>
			),
		},
	];
	if (isLoading || isRegisterting) {
		return <Loading />;
	}
	return (
		<div className="min-h-screen bg-transparent">
			{/* Participation Key Modal */}
			<ParticipationKeyModal
				isOpen={showKeyModal}
				onClose={() => setShowKeyModal(false)}
				onSubmit={handleParticipationKeySubmit}
				isLoading={isRegisterting}
			/>

			{/* Main content */}
			<div className="relative z-10">
				{!user ? (
					<div className="flex min-h-screen items-center justify-center">
						<div className="text-center">
							<div className="matrix-text text-2xl font-bold text-green-400">
								SYSTEM MESSAGE
							</div>
							<div className="mt-4 text-lg text-green-300">
								Please log in to access the registration protocol
							</div>
						</div>
					</div>
				) : (
					<div className="container mx-auto w-full max-w-[98%] px-0 py-8 sm:max-w-full sm:px-4">
						<Timeline data={data} />
					</div>
				)}
			</div>

			<style jsx>{`
				.matrix-bg {
					background:
						radial-gradient(circle at 20% 50%, rgba(0, 80, 0, 0.1) 0%, transparent 50%),
						radial-gradient(
							circle at 80% 20%,
							rgba(0, 100, 0, 0.1) 0%,
							transparent 50%
						),
						radial-gradient(circle at 40% 80%, rgba(0, 60, 0, 0.1) 0%, transparent 50%);
					background-color: #000;
				}

				.matrix-text {
					text-shadow:
						0 0 10px #00ff00,
						0 0 20px #00ff00,
						0 0 30px #00ff00;
				}

				.matrix-input {
					background: rgba(0, 20, 0, 0.8);
					border: 1px solid #00ff00;
					color: #00ff00;
					font-family: "Courier New", monospace;
					font-weight: bold;
					transition: all 0.3s ease;
					width: 100%;
					max-width: 100%;
					padding: 10px 14px;
					font-size: 12px;
					min-height: 40px;
				}

				@media (min-width: 375px) {
					.matrix-input {
						padding: 12px 16px;
						font-size: 13px;
						min-height: 42px;
					}
				}

				@media (min-width: 425px) {
					.matrix-input {
						padding: 14px 18px;
						font-size: 14px;
						min-height: 44px;
					}
				}

				@media (min-width: 640px) {
					.matrix-input {
						padding: 16px 20px;
						font-size: 15px;
						min-height: 48px;
					}
				}

				.matrix-input::placeholder {
					color: #00ff00;
					opacity: 0.7;
					font-size: inherit;
				}

				.matrix-input:focus {
					box-shadow: 0 0 15px #00ff00;
					border-color: #00ff00;
					background: rgba(0, 30, 0, 0.9);
				}

				.matrix-select {
					background: rgba(0, 20, 0, 0.8);
					border: 1px solid #00ff00;
					color: #00ff00;
					font-family: "Courier New", monospace;
					font-weight: bold;
					width: 100%;
					max-width: 100%;
					padding: 10px 14px;
					font-size: 12px;
					min-height: 40px;
				}

				@media (min-width: 375px) {
					.matrix-select {
						padding: 12px 16px;
						font-size: 13px;
						min-height: 42px;
					}
				}

				@media (min-width: 425px) {
					.matrix-select {
						padding: 14px 18px;
						font-size: 14px;
						min-height: 44px;
					}
				}

				@media (min-width: 640px) {
					.matrix-select {
						padding: 16px 20px;
						font-size: 15px;
						min-height: 48px;
					}
				}

				.matrix-dropdown {
					background: rgba(0, 0, 0, 0.95);
					border: 1px solid #00ff00;
					color: #00ff00;
					font-size: 12px;
				}

				@media (min-width: 375px) {
					.matrix-dropdown {
						font-size: 13px;
					}
				}

				@media (min-width: 425px) {
					.matrix-dropdown {
						font-size: 14px;
					}
				}

				@media (min-width: 640px) {
					.matrix-dropdown {
						font-size: 15px;
					}
				}

				.matrix-dropdown-item {
					font-family: "Courier New", monospace;
					font-weight: bold;
					color: #00ff00;
					padding: 8px 12px;
					font-size: inherit;
				}

				@media (min-width: 375px) {
					.matrix-dropdown-item {
						padding: 10px 14px;
					}
				}

				@media (min-width: 425px) {
					.matrix-dropdown-item {
						padding: 12px 16px;
					}
				}

				.matrix-dropdown-item:hover {
					background: rgba(0, 80, 0, 0.5);
					color: #00ff00;
				}

				.matrix-button {
					background: linear-gradient(45deg, #003300, #006600);
					border: 2px solid #00ff00;
					color: #00ff00;
					font-family: "Courier New", monospace;
					padding: 10px 16px;
					font-size: 11px;
					transition: all 0.3s ease;
					position: relative;
					width: 100%;
					max-width: 100%;
					min-height: 44px;
				}

				@media (min-width: 375px) {
					.matrix-button {
						padding: 12px 20px;
						font-size: 12px;
						min-height: 48px;
					}
				}

				@media (min-width: 425px) {
					.matrix-button {
						padding: 14px 24px;
						font-size: 13px;
						min-height: 52px;
					}
				}

				@media (min-width: 640px) {
					.matrix-button {
						padding: 16px 28px;
						font-size: 14px;
						min-height: 56px;
						width: auto;
						max-width: none;
					}
				}

				.matrix-button:hover:not(:disabled) {
					background: linear-gradient(45deg, #004400, #008800);
					box-shadow: 0 0 20px #00ff00;
					transform: translateY(-2px);
				}

				.matrix-button:disabled {
					opacity: 0.6;
					cursor: not-allowed;
				}

				.matrix-button-glitch {
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					height: 100%;
					background: linear-gradient(
						45deg,
						transparent 30%,
						rgba(0, 255, 0, 0.1) 50%,
						transparent 70%
					);
					opacity: 0;
					animation: glitch 2s infinite;
				}

				@keyframes glitch {
					0%,
					100% {
						opacity: 0;
					}
					50% {
						opacity: 1;
					}
				}
			`}</style>
		</div>
	);
};

export default RegisterPage;
