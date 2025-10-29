"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { useToast } from "./toast-1";

interface AccommodationFormProps {
	title?: string;
	description?: string;
	contactInfo?: {
		phone1?: string;
		phone2?: string;
		email?: string;
	};
	className?: classNames.Argument;
}

const accommodationInfo = {
	info: [
		"Basic beddings and shared washrooms",
		"24 x 7 Water Access",
		"Seperate Arrangements for boys and girls",
		"Proper security and check-in system",
		"Hygenic Food stalls available in campus (on paid basis)",
		"Check in from the evening prior to your registered event / workshop date",
		"Check out by 10 AM next day after your participation ends",
	],
};

// Custom DateInput component with calendar icon
interface DateInputProps {
	id: string;
	name: string;
	value: string;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	required?: boolean;
	className?: string;
	placeholder?: string;
}

const DateInput: React.FC<DateInputProps> = ({
	id,
	name,
	value,
	onChange,
	required = false,
	className = "",
	placeholder,
}) => {
	const inputRef = React.useRef<HTMLInputElement>(null);

	const handleContainerClick = () => {
		if (inputRef.current) {
			inputRef.current.showPicker?.(); // Modern browsers
			inputRef.current.focus(); // Fallback
		}
	};

	return (
		<div className={`relative cursor-pointer ${className}`} onClick={handleContainerClick}>
			<Input
				ref={inputRef}
				id={id}
				name={name}
				type="date"
				value={value}
				onChange={onChange}
				required={required}
				placeholder={placeholder}
				className="xs:h-9 xs:pr-10 xs:text-xs h-8 cursor-pointer border-green-600/30 bg-black/60 pr-8 font-[sourcecode] text-[10px] text-white focus:border-green-400 sm:h-10 sm:text-sm"
			/>
			<div className="xs:right-3 pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
				<Calendar className="xs:h-4 xs:w-4 h-3.5 w-3.5 text-green-400" />
			</div>
		</div>
	);
};

export const AccommodationForm = ({
	title = "Accommodation",
	description = "Welcome to SRISTI 2025 – The Annual Techno-Management Fest! Book your on-campus accommodation at just ₹100 per day per person. Enjoy basic bedding, shared washrooms, 24×7 water access, and proper security arrangements.",
	contactInfo = {
		phone1: "8420102512",
		phone2: "8100466692",
		email: "support@sristi.tech",
	},
	className,
}: AccommodationFormProps) => {
	const { user } = useSession();
	const { user: safeUser } = useSafeUser();
	const router = useRouter();
	const { showToast } = useToast();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isFormInitialized, setIsFormInitialized] = useState(false);
	const [formData, setFormData] = useState({
		fullName: "",
		email: user?.email || "",
		phone: "",
		college: "",
		department: "",
		gender: "",
		yearOfStudy: "",
		yearOfPassing: "",
		checkInDate: "",
		checkOutDate: "",
		emergencyContactName: "",
		emergencyContactPhone: "",
		specialRequirements: "",
		requireBedding: false,
		agreement: false,
	});
	const [error, setError] = useState("");
	// Auto-populate form data when modal opens
	useEffect(() => {
		if (isModalOpen && safeUser && !isFormInitialized) {
			const userEmail = safeUser.email || user?.email || "";
			setFormData((prev) => ({
				...prev,
				fullName:
					safeUser.first_name && safeUser.last_name
						? `${safeUser.first_name} ${safeUser.last_name}`
						: prev.fullName,
				email: userEmail || prev.email,
				phone: safeUser.mobile_no || prev.phone,
				college: safeUser.college || prev.college,
				department: safeUser.department || prev.department,
				gender: safeUser.gender || prev.gender,
				yearOfStudy: safeUser.yearOfStudy?.toString() || prev.yearOfStudy,
				yearOfPassing: safeUser.year_of_passing?.toString() || prev.yearOfPassing,
			}));
			setIsFormInitialized(true);
		}

		// Reset form initialized flag when modal closes
		if (!isModalOpen) {
			setIsFormInitialized(false);
		}
	}, [isModalOpen, safeUser, isFormInitialized]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value, type } = e.target;
		const checked = (e.target as HTMLInputElement).checked;

		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSelectChange = (name: string, value: string) => {
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	if (error) {
		showToast(error, "error", "top-right");
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		// Check if user is registered
		if (!safeUser) {
			showToast("Please complete registration first", "error", "top-right");
			router.push("/users/register");
			return;
		}

		// Validate required fields from profile
		if (!formData.fullName.trim()) {
			setError("Your profile is missing full name. Please update your profile first.");
			return;
		}

		if (!formData.email.trim()) {
			setError("Your profile is missing email address. Please update your profile first.");
			return;
		}

		if (!formData.phone.trim()) {
			setError("Your profile is missing phone number. Please update your profile first.");
			return;
		}

		if (formData.phone.length < 10) {
			setError("Your profile phone number is invalid. Please update your profile first.");
			return;
		}

		if (!formData.college.trim()) {
			setError(
				"Your profile is missing college information. Please update your profile first."
			);
			return;
		}

		if (!formData.gender.trim()) {
			setError(
				"Your profile is missing gender information. Please update your profile first."
			);
			return;
		}

		if (!formData.checkInDate) {
			setError("Please select a check-in date");
			return;
		}

		if (!formData.checkOutDate) {
			setError("Please select a check-out date");
			return;
		}

		// Validate date range
		const checkIn = new Date(formData.checkInDate + "T00:00:00");
		const checkOut = new Date(formData.checkOutDate + "T00:00:00");
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		// Allow today and future dates
		if (checkIn < today) {
			setError("Check-in date cannot be in the past");
			return;
		}

		if (checkOut <= checkIn) {
			setError("Check-out date must be after check-in date");
			return;
		}

		if (!formData.agreement) {
			showToast("Please agree to the terms and conditions", "error", "top-right");
			return;
		}

		setIsSubmitting(true);

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					type: "accommodation",
					...formData,
					userEmail: user?.email || safeUser?.email,
				}),
			});

			const result = await response.json();

			if (result.success) {
				showToast(
					"Accommodation application submitted successfully! We will contact you soon.",
					"success",
					"top-right"
				);
				setIsModalOpen(false);
				setIsFormInitialized(false);
				// Reset form but keep user data
				setFormData({
					fullName:
						safeUser?.first_name && safeUser?.last_name
							? `${safeUser.first_name} ${safeUser.last_name}`
							: "",
					email: safeUser?.email || user?.email || "",
					phone: safeUser?.mobile_no || "",
					college: safeUser?.college || "",
					department: safeUser?.department || "",
					gender: safeUser?.gender || "",
					yearOfStudy: safeUser?.yearOfStudy?.toString() || "",
					yearOfPassing: safeUser?.year_of_passing?.toString() || "",
					checkInDate: "",
					checkOutDate: "",
					emergencyContactName: "",
					emergencyContactPhone: "",
					specialRequirements: "",
					requireBedding: false,
					agreement: false,
				});
			} else {
				showToast("Failed to submit application. Please try again.", "error", "top-right");
			}
		} catch (error) {
			console.error("Error submitting form:", error);
			showToast("Failed to submit application. Please try again.", "error", "top-right");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section
			className={classNames(
				"xs:px-4 xs:py-4 mb-20 min-h-screen w-full px-3 py-3 sm:px-6 sm:py-6 md:mb-0 md:px-8 md:py-8 lg:px-12 lg:py-12 xl:px-16",
				className
			)}
		>
			<AnimatePresence>
				<motion.div
					className="mx-auto max-w-7xl"
					initial={{
						opacity: 0,
						y: -50,
					}}
					animate={{
						opacity: 1,
						y: 0,
					}}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					{/* Hero Section */}
					<div className="xs:rounded-3xl relative overflow-hidden rounded-2xl border border-[#008F11]/30 bg-gradient-to-br from-black/75 via-black/90 to-green-900/20 shadow-2xl shadow-green-900/20 backdrop-blur-sm transition-all duration-500 hover:border-[#00FF41]/50 hover:shadow-[0_0_30px_rgba(0,255,65,0.4)]">
						{/* Background Pattern */}
						<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,65,0.05)_0%,transparent_50%)]" />

						{/* Header Section */}
						<div className="xs:px-6 xs:pt-8 xs:pb-6 relative z-10 px-3 pt-6 pb-4 sm:px-8 sm:pt-12 sm:pb-8 md:px-12 md:pt-16 md:pb-10 lg:px-16 lg:pt-20 lg:pb-12">
							<div className="xs:space-y-4 space-y-3 text-center sm:space-y-6">
								<motion.h1
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.3, duration: 0.6 }}
									className="xs:text-2xl font-[sourcecode] text-xl leading-tight font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
								>
									{title}
								</motion.h1>

								<motion.p
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.4, duration: 0.6 }}
									className="xs:text-sm mx-auto max-w-4xl text-xs leading-relaxed font-light text-gray-300 sm:text-base md:text-lg lg:text-xl"
								>
									{description}
								</motion.p>
							</div>
						</div>

						{/* Main Content Grid */}
						<div className="xs:px-6 xs:pb-8 relative z-10 px-3 pb-6 sm:px-8 sm:pb-12 md:px-12 md:pb-16 lg:px-16 lg:pb-20">
							<div className="xs:gap-8 grid gap-6 lg:grid-cols-12 lg:gap-12">
								{/* Accommodation Features */}
								<motion.div
									initial={{ opacity: 0, x: -50 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.5, duration: 0.6 }}
									className="lg:col-span-7"
								>
									<div className="xs:rounded-2xl xs:p-6 h-full rounded-xl border border-green-600/30 bg-black/40 p-4 backdrop-blur-sm sm:p-8 md:p-10">
										<h2 className="xs:mb-6 xs:text-xl mb-4 font-[sourcecode] text-lg font-bold text-green-400 sm:text-2xl md:text-3xl">
											What We Provide
										</h2>
										<div className="xs:gap-4 grid gap-3 sm:gap-5">
											{accommodationInfo.info.map((feature, idx) => (
												<motion.div
													key={idx}
													initial={{ opacity: 0, x: -20 }}
													animate={{ opacity: 1, x: 0 }}
													transition={{
														delay: 0.6 + idx * 0.1,
														duration: 0.5,
													}}
													className="group xs:gap-4 flex items-start gap-3"
												>
													<div className="xs:h-6 xs:w-6 mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-green-400/40 bg-green-500/20 transition-all duration-300 group-hover:bg-green-500/30">
														<div className="xs:h-2 xs:w-2 h-1.5 w-1.5 rounded-full bg-green-400" />
													</div>
													<p className="xs:text-sm text-xs leading-relaxed text-gray-200 transition-colors duration-300 group-hover:text-white sm:text-base md:text-lg">
														{feature}
													</p>
												</motion.div>
											))}
										</div>
									</div>
								</motion.div>

								{/* Logo Section */}
								<motion.div
									initial={{ opacity: 0, x: 50 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.6, duration: 0.6 }}
									className="lg:col-span-5"
								>
									<div className="xs:rounded-2xl xs:p-6 flex h-full flex-col rounded-xl border border-green-600/30 bg-black/40 p-4 backdrop-blur-sm sm:p-8 md:p-10">
										{/* Logo */}
										<div className="xs:mb-6 mb-4 flex flex-1 justify-center">
											<div className="group relative">
												<div className="absolute inset-0 rounded-2xl bg-green-400/20 blur-xl transition-all duration-500 group-hover:bg-green-400/30" />
												<Image
													className="xs:h-32 xs:w-32 xs:p-4 relative h-24 w-24 rounded-2xl border border-green-400/30 bg-black/60 object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-56 lg:w-56"
													width={224}
													height={224}
													src="/logo/sristi-logo.png"
													alt="SRISTI Logo"
													priority
												/>
											</div>
										</div>

										<Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
											<DialogTrigger asChild>
												<Button className="xs:rounded-xl xs:py-3 xs:text-base w-full transform rounded-lg border border-green-400/20 bg-gradient-to-r from-green-600 to-green-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-900/30 transition-all duration-300 hover:scale-105 hover:from-green-500 hover:to-green-400 hover:shadow-xl hover:shadow-green-900/40 sm:py-4 sm:text-lg">
													Apply for Accommodation
												</Button>
											</DialogTrigger>
										</Dialog>
									</div>
								</motion.div>
							</div>
						</div>

						{/* Contact Section */}
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.7, duration: 0.6 }}
							className="xs:px-6 xs:pb-8 relative z-10 px-3 pb-6 sm:px-8 sm:pb-12 md:px-12 md:pb-16 lg:px-16 lg:pb-20"
						>
							<div className="xs:rounded-2xl xs:p-6 rounded-xl border border-green-600/30 bg-gradient-to-r from-black/60 via-black/40 to-black/60 p-4 backdrop-blur-sm sm:p-8 md:p-10">
								{/* Contact Details */}
								<div className="w-full">
									<h3 className="xs:mb-6 xs:text-xl mb-4 text-center font-[sourcecode] text-lg font-bold text-green-400 sm:text-2xl md:text-3xl">
										Contact Details
									</h3>
									<div className="xs:gap-4 mx-auto grid max-w-4xl gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
										{/* Phone Contact 1 */}
										<div className="group xs:gap-4 xs:rounded-xl xs:p-4 flex items-center gap-3 rounded-lg border border-green-600/20 bg-black/30 p-3 transition-all duration-300 hover:border-green-400/40">
											<div className="xs:h-10 xs:w-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-green-400/40 bg-green-500/20 transition-all duration-300 group-hover:bg-green-500/30">
												<svg
													className="xs:h-5 xs:w-5 h-4 w-4 text-green-400"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
													/>
												</svg>
											</div>
											<div className="min-w-0">
												<p className="xs:text-sm truncate text-xs text-gray-300">
													Sourasish Ghatak
												</p>
												<p className="xs:text-sm truncate text-xs font-medium text-white sm:text-base">
													+91-{contactInfo.phone1}
												</p>
											</div>
										</div>

										{/* Phone Contact 2 */}
										<div className="group xs:gap-4 xs:rounded-xl xs:p-4 flex items-center gap-3 rounded-lg border border-green-600/20 bg-black/30 p-3 transition-all duration-300 hover:border-green-400/40">
											<div className="xs:h-10 xs:w-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-green-400/40 bg-green-500/20 transition-all duration-300 group-hover:bg-green-500/30">
												<svg
													className="xs:h-5 xs:w-5 h-4 w-4 text-green-400"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
													/>
												</svg>
											</div>
											<div className="min-w-0">
												<p className="xs:text-sm truncate text-xs text-gray-300">
													Ankit Ghosh
												</p>
												<p className="xs:text-sm truncate text-xs font-medium text-white sm:text-base">
													+91-{contactInfo.phone2}
												</p>
											</div>
										</div>

										{/* Email Contact */}
										<div className="group xs:gap-4 xs:rounded-xl xs:p-4 flex items-center gap-3 rounded-lg border border-green-600/20 bg-black/30 p-3 transition-all duration-300 hover:border-green-400/40 md:col-span-2 lg:col-span-1">
											<div className="xs:h-10 xs:w-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-green-400/40 bg-green-500/20 transition-all duration-300 group-hover:bg-green-500/30">
												<svg
													className="xs:h-5 xs:w-5 h-4 w-4 text-green-400"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
													/>
												</svg>
											</div>
											<div className="min-w-0">
												<p className="xs:text-sm truncate text-xs text-gray-300">
													Email Support
												</p>
												<a
													href={`mailto:${contactInfo.email}`}
													className="xs:text-sm block truncate text-xs font-medium text-green-400 underline transition-colors duration-300 hover:text-green-300 sm:text-base"
												>
													{contactInfo.email}
												</a>
											</div>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</div>
				</motion.div>
			</AnimatePresence>

			{/* Accommodation Application Modal */}
			<Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
				<DialogContent className="xs:max-w-sm max-h-[95vh] w-[95vw] max-w-[280px] overflow-y-scroll border-green-600/30 bg-black/95 p-0 font-[sourcecode] sm:max-h-[90vh] sm:max-w-3xl md:max-w-4xl">
					<div className="flex max-h-full flex-col">
						<DialogHeader className="xs:px-4 xs:py-4 flex-shrink-0 border-b border-green-600/20 px-3 py-3 sm:px-6 sm:py-6">
							<DialogTitle className="xs:text-xl font-[sourcecode] text-base font-bold text-green-400 sm:text-2xl">
								Apply for Accommodation
							</DialogTitle>
							<DialogDescription className="xs:text-sm text-xs text-gray-300 sm:text-base">
								Fill out the form below to apply for accommodation at SRISTI 2025.
							</DialogDescription>
						</DialogHeader>

						{/* Scrollable Content */}
						<div
							className="xs:px-4 xs:py-4 flex-1 overflow-y-auto px-3 py-3 sm:px-6 sm:py-6"
							style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
						>
							<style jsx>{`
								div::-webkit-scrollbar {
									display: none;
								}
							`}</style>

							<form
								onSubmit={handleSubmit}
								className="xs:space-y-4 space-y-3 sm:space-y-6"
							>
								{/* User Info Display */}
								{safeUser && (
									<div className="xs:p-3 rounded-lg border border-green-600/20 bg-green-900/10 p-2.5 sm:p-4">
										<div className="xs:text-xs text-[10px] text-green-300 sm:text-sm">
											<p className="font-medium text-green-400">
												Applying as:
											</p>
											<p className="text-green-200">
												{safeUser.first_name} {safeUser.last_name} (
												{safeUser.email})
											</p>
											{safeUser.college && (
												<p className="text-green-200/80">
													{safeUser.college}
												</p>
											)}
										</div>
									</div>
								)}

								{/* Personal Information */}
								{/* Accommodation Details */}
								<div className="xs:space-y-3 space-y-2.5 sm:space-y-4">
									<h3 className="xs:text-base font-[sourcecode] text-sm font-semibold text-green-400 sm:text-lg">
										Accommodation Details
									</h3>

									<div className="xs:gap-3 grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-2">
										<div className="xs:space-y-2 space-y-1.5">
											<Label
												htmlFor="checkInDate"
												className="xs:text-sm text-xs text-green-300 sm:text-base"
											>
												Check-in Date *
											</Label>
											<DateInput
												id="checkInDate"
												name="checkInDate"
												value={formData.checkInDate}
												onChange={handleInputChange}
												required
												placeholder="Select check-in date"
											/>
										</div>

										<div className="xs:space-y-2 space-y-1.5">
											<Label
												htmlFor="checkOutDate"
												className="xs:text-sm text-xs text-green-300 sm:text-base"
											>
												Check-out Date *
											</Label>
											<DateInput
												id="checkOutDate"
												name="checkOutDate"
												value={formData.checkOutDate}
												onChange={handleInputChange}
												required
												placeholder="Select check-out date"
											/>
										</div>
									</div>
								</div>

								{/* Emergency Contact */}
								<div className="xs:space-y-3 space-y-2.5 sm:space-y-4">
									<h3 className="xs:text-base font-[sourcecode] text-sm font-semibold text-green-400 sm:text-lg">
										Emergency Contact
									</h3>

									<div className="xs:gap-3 grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-2">
										<div className="xs:space-y-2 space-y-1.5">
											<Label
												htmlFor="emergencyContactName"
												className="xs:text-sm text-xs text-green-300 sm:text-base"
											>
												Emergency Contact Name
											</Label>
											<Input
												id="emergencyContactName"
												name="emergencyContactName"
												type="text"
												value={formData.emergencyContactName}
												onChange={handleInputChange}
												className="xs:h-9 xs:text-xs h-8 border-green-600/30 bg-black/60 font-[sourcecode] text-[10px] text-white focus:border-green-400 sm:h-10 sm:text-sm"
												placeholder="Emergency contact name"
											/>
										</div>

										<div className="xs:space-y-2 space-y-1.5">
											<Label
												htmlFor="emergencyContactPhone"
												className="xs:text-sm text-xs text-green-300 sm:text-base"
											>
												Emergency Contact Phone
											</Label>
											<Input
												id="emergencyContactPhone"
												name="emergencyContactPhone"
												type="tel"
												value={formData.emergencyContactPhone}
												onChange={handleInputChange}
												className="xs:h-9 xs:text-xs h-8 border-green-600/30 bg-black/60 font-[sourcecode] text-[10px] text-white focus:border-green-400 sm:h-10 sm:text-sm"
												placeholder="Emergency contact phone"
											/>
										</div>
									</div>
								</div>

								{/* Special Requirements */}
								<div className="xs:space-y-2 space-y-1.5">
									<Label
										htmlFor="specialRequirements"
										className="xs:text-sm text-xs text-green-300 sm:text-base"
									>
										Special Requirements
									</Label>
									<Textarea
										id="specialRequirements"
										name="specialRequirements"
										value={formData.specialRequirements}
										onChange={handleInputChange}
										className="xs:min-h-[80px] xs:text-xs min-h-[70px] border-green-600/30 bg-black/60 font-[sourcecode] text-[10px] text-white focus:border-green-400 sm:min-h-[100px] sm:text-sm"
										placeholder="Any special requirements or medical conditions..."
									/>
								</div>

								{/* Checkboxes */}
								<div className="xs:space-y-3 space-y-2.5 sm:space-y-4">
									<div className="xs:space-x-3 flex items-start space-x-2">
										<input
											type="checkbox"
											id="requireBedding"
											name="requireBedding"
											checked={formData.requireBedding}
											onChange={handleInputChange}
											aria-label="I require bedding arrangement"
											className="xs:h-4 xs:w-4 mt-0.5 h-3.5 w-3.5 rounded border-green-600 bg-black text-green-600 focus:ring-2 focus:ring-green-500"
										/>
										<Label
											htmlFor="requireBedding"
											className="xs:text-xs cursor-pointer text-[10px] text-green-300 sm:text-sm"
										>
											I require bedding (mat/blanket) arrangement
										</Label>
									</div>

									<div className="xs:space-x-3 flex items-start space-x-2">
										<input
											type="checkbox"
											id="agreement"
											name="agreement"
											checked={formData.agreement}
											onChange={handleInputChange}
											required
											aria-label="Agreement to accommodation rules"
											className="xs:h-4 xs:w-4 mt-0.5 h-3.5 w-3.5 rounded border-green-600 bg-black text-green-600 focus:ring-2 focus:ring-green-500"
										/>
										<Label
											htmlFor="agreement"
											className="xs:text-xs cursor-pointer text-[10px] leading-relaxed text-green-300 sm:text-sm"
										>
											I agree to abide by the hostel and fest accommodation
											rules, maintain cleanliness, and respect the code of
											conduct during my stay. *
										</Label>
									</div>
								</div>
							</form>
						</div>

						{/* Footer */}
						<DialogFooter className="xs:px-4 xs:py-4 flex-shrink-0 border-t border-green-600/20 px-3 py-3 sm:px-6 sm:py-6">
							<div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3">
								<Button
									type="button"
									variant="outline"
									onClick={() => setIsModalOpen(false)}
									className="xs:h-9 xs:text-xs h-8 border-green-600/30 font-[sourcecode] text-[10px] text-green-400 hover:bg-green-600/10 sm:h-10 sm:text-sm"
								>
									Cancel
								</Button>
								<Button
									type="submit"
									disabled={isSubmitting}
									onClick={handleSubmit}
									className="xs:h-9 xs:text-xs h-8 bg-gradient-to-r from-green-600 to-green-500 font-[sourcecode] text-[10px] text-white hover:from-green-500 hover:to-green-400 sm:h-10 sm:text-sm"
								>
									{isSubmitting ? "Submitting..." : "Submit Application"}
								</Button>
							</div>
						</DialogFooter>
					</div>
				</DialogContent>
			</Dialog>
		</section>
	);
};
