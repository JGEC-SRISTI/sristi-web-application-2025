"use client";

import React, { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "./toast-1";
import RotatingBorder from "./rotating-border";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { useState } from "react";
import { Calendar, RangeValue } from "@/components/ui/calendar";
import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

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

	// Initialize form data with user's existing information
	const [formData, setFormData] = React.useState({
		checkInDate: "",
		checkOutDate: "",
		requireBedding: false,
		emergencyContactName: "",
		emergencyContactNumber: "",
		specialRequirements: "",
		agreement: false,
		paymentMode: "",
		upiTransactionId: "",
	});
	const [isSubmitting, setIsSubmitting] = React.useState(false);
	const [submitStatus, setSubmitStatus] = React.useState<"idle" | "success" | "error">("idle");

	const showToast = useToast().showToast;

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { id, value, type } = e.target;
		const checked = (e.target as HTMLInputElement).checked;
		setFormData((prev) => ({
			...prev,
			[id]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSelectChange = (id: string, value: string) => {
		setFormData((prev) => ({ ...prev, [id]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus("idle");

		// Validate required fields
		if (!formData.paymentMode || !formData.agreement) {
			showToast("Please fill in all required fields.", "error");
			setIsSubmitting(false);
			return;
		}

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					...formData,
					userEmail: user?.email || safeUser?.email,
				}),
			});

			const result = await response.json();

			if (result.success) {
				setSubmitStatus("success");
				showToast("Message sent successfully!", "success");
				// Reset form
				setFormData({
					checkInDate: "",
					checkOutDate: "",
					requireBedding: false,
					emergencyContactName: "",
					emergencyContactNumber: "",
					specialRequirements: "",
					agreement: false,
					paymentMode: "",
					upiTransactionId: "",
				});
			} else {
				setSubmitStatus("error");
				console.error("Form submission failed:", result.error);
				showToast("Failed to send message. Please try again.", "error");
			}
		} catch (error) {
			setSubmitStatus("error");
			console.error("Error submitting form:", error);
			showToast("Failed to send message. Please try again.", "error");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className={classNames("px-2 sm:px-4 md:px-6 lg:px-8", className)}>
			<AnimatePresence>
				<motion.div
					className="grid grid-cols-1 place-items-center"
					initial={{
						opacity: 0,
						y: -200,
					}}
					animate={{
						opacity: 1000,
						y: 0,
					}}
					transition={{ duration: 1 }}
				>
					<div className="mx-auto grid h-full w-full max-w-4xl grid-rows-[auto_1fr_auto] justify-items-center gap-4 border-2 border-green-600/50 bg-black/80 p-3 font-[sourcecode] drop-shadow-xl drop-shadow-green-600/20 sm:gap-6 sm:p-4 md:gap-8 md:p-6">
						<div className="flex w-full flex-col items-center gap-3 px-1 text-center sm:gap-4 sm:px-2 md:px-4 lg:text-left">
							<h1 className="mb-1 text-xl font-semibold sm:text-2xl md:text-3xl lg:mb-2 lg:text-4xl xl:text-5xl">
								{title}
							</h1>
							<p className="text-muted-foreground text-xs leading-relaxed sm:text-sm md:text-base">
								{description}
							</p>
						</div>
						<div className="grid w-full items-start gap-4 text-center sm:gap-6 md:grid-cols-[auto_auto] lg:gap-8">
							{/* Informations about accomodations */}
							<div className="order-2 px-1 text-left sm:px-2 md:order-1">
								<ol className="ml-2 list-disc space-y-1 sm:ml-4 sm:space-y-2">
									{accommodationInfo.info.map((i, idx) => (
										<li
											key={idx}
											className="text-xs leading-relaxed sm:text-sm md:text-base"
										>
											{i}
										</li>
									))}
								</ol>
							</div>
							<div className="order-1 flex justify-center px-1 sm:px-2 md:order-2 md:justify-end">
								<Image
									className="h-32 w-32 rounded-lg border border-amber-50 object-contain sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-56 lg:w-56"
									width={224}
									height={224}
									src={"/logo/sristi-logo.png"}
									alt="accommodation"
									priority
								/>
							</div>
						</div>
						<div className="grid w-full gap-3 sm:gap-4 md:grid-cols-[auto_auto]">
							<div className="mx-auto flex w-full max-w-sm flex-col justify-start px-1 sm:px-2 lg:mx-0">
								<h3 className="mb-2 text-center text-lg font-semibold sm:text-xl md:text-2xl lg:text-left">
									Contact Details
								</h3>
								<ul className="ml-2 list-disc space-y-1 sm:ml-4">
									<li className="text-xs sm:text-sm md:text-base">
										{/* <span className="font-bold">Phone: </span> */}
										<span className="break-all">
											Sourasish Ghatak: +91-{contactInfo.phone1}
										</span>
									</li>
									<li className="text-xs sm:text-sm md:text-base">
										{/* <span className="font-bold">Phone: </span> */}
										<span className="break-all">
											Ankit Ghosh: +91-{contactInfo.phone2}
										</span>
									</li>
									<li className="text-xs sm:text-sm md:text-base">
										<span className="font-bold">Email: </span>
										<a
											href={`mailto:${contactInfo.email}`}
											className="break-all underline"
										>
											{contactInfo.email}
										</a>
									</li>
								</ul>
							</div>
							<div className="flex w-full justify-center px-1 sm:px-2 md:justify-end">
								<Button className="w-full max-w-xs px-4 py-2 text-sm sm:px-6 sm:py-3 sm:text-base md:w-auto">
									Apply
								</Button>
							</div>
						</div>
					</div>
				</motion.div>
			</AnimatePresence>
		</section>
	);
};

// const t = (
// 	<RotatingBorder colour="bg-green-600">
// 		<form
// 			onSubmit={handleSubmit}
// 			className="mx-auto flex max-w-lg flex-col gap-6 rounded-lg border border-black/65 bg-[#111111] p-10 backdrop-blur-2xl"
// 		>
// 			{submitStatus === "success" && (
// 				<div className="rounded-lg border border-green-500/20 bg-green-900/20 p-4 text-green-400">
// 					Thank you! Your accommodation request has been submitted successfully. You will
// 					receive confirmation details via WhatsApp or email shortly.
// 				</div>
// 			)}
// 			{submitStatus === "error" && (
// 				<div className="rounded-lg border border-red-500/20 bg-red-900/20 p-4 text-red-400">
// 					Sorry, there was an error submitting your accommodation request. Please try
// 					again.
// 				</div>
// 			)}

// 			{/* <div className="grid w-full items-center gap-1.5">
// 							<Label>Full Name</Label>
// 							<div className="rounded-md border bg-gray-100 px-3 py-2 text-gray-700">
// 								{safeUser?.first_name && safeUser?.last_name
// 									? `${safeUser.first_name} ${safeUser.last_name}`
// 									: "Please complete your profile first"}
// 							</div>
// 						</div>
// 						<div className="grid w-full items-center gap-1.5">
// 							<Label>College Name</Label>
// 							<div className="rounded-md border bg-gray-100 px-3 py-2 text-gray-700">
// 								{safeUser?.college || "Please complete your profile first"}
// 							</div>
// 						</div>
// 						<div className="grid w-full items-center gap-1.5">
// 							<Label>Year of Graduation</Label>
// 							<div className="rounded-md border bg-gray-100 px-3 py-2 text-gray-700">
// 								{safeUser?.year_of_passing || "Please complete your profile first"}
// 							</div>
// 						</div>
// 						<div className="grid w-full items-center gap-1.5">
// 							<Label htmlFor="email">Email</Label>
// 							<Input
// 								type="email"
// 								id="email"
// 								placeholder="Email"
// 								value={user?.email}
// 								onChange={handleInputChange}
// 								readOnly={!!user?.email}
// 								required
// 							/>
// 						</div>
// 						<div className="grid w-full items-center gap-1.5">
// 							<Label>Phone Number</Label>
// 							<div className="rounded-md border bg-gray-100 px-3 py-2 text-gray-700">
// 								{safeUser?.mobile_no || "Please complete your profile first"}
// 							</div>
// 						</div>
// 						<div className="grid w-full items-center gap-1.5">
// 							<Label>Gender</Label>
// 							<div className="rounded-md border bg-gray-100 px-3 py-2 text-gray-700 capitalize">
// 								{safeUser?.gender || "Please complete your profile first"}
// 							</div>
// 						</div> */}
// 			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
// 				<div className="grid w-full items-center gap-1.5">
// 					<Label htmlFor="checkInDate">Preferred Check-in Date</Label>
// 					<Input
// 						type="date"
// 						id="checkInDate"
// 						value={formData.checkInDate}
// 						onChange={handleInputChange}
// 					/>
// 				</div>
// 				<div className="grid w-full items-center gap-1.5">
// 					<Label htmlFor="checkOutDate">Preferred Check-out Date</Label>
// 					<Input
// 						type="date"
// 						id="checkOutDate"
// 						value={formData.checkOutDate}
// 						onChange={handleInputChange}
// 					/>
// 				</div>
// 			</div>

// 			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
// 				<div className="grid w-full items-center gap-1.5">
// 					<Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
// 					<Input
// 						type="text"
// 						id="emergencyContactName"
// 						placeholder="Emergency Contact Name"
// 						value={formData.emergencyContactName}
// 						onChange={handleInputChange}
// 					/>
// 				</div>
// 				<div className="grid w-full items-center gap-1.5">
// 					<Label htmlFor="emergencyContactNumber">Emergency Contact Number</Label>
// 					<Input
// 						type="tel"
// 						id="emergencyContactNumber"
// 						placeholder="Emergency Contact Number"
// 						value={formData.emergencyContactNumber}
// 						onChange={handleInputChange}
// 					/>
// 				</div>
// 			</div>
// 			<div className="grid w-full gap-2.5">
// 				<Label htmlFor="specialRequirements">
// 					Any special requirements or medical conditions we should know about?{" "}
// 					<strong className="text-red-500">*</strong>
// 				</Label>
// 				<Textarea
// 					placeholder="Type your special requirements here."
// 					id="specialRequirements"
// 					value={formData.specialRequirements}
// 					onChange={handleInputChange}
// 				/>
// 			</div>
// 			<div className="flex items-center space-x-3">
// 				<input
// 					type="checkbox"
// 					id="requireBedding"
// 					checked={formData.requireBedding}
// 					onChange={handleInputChange}
// 					className="rounded border-gray-300 text-green-600 focus:ring-green-500"
// 					aria-label="Require bedding checkbox"
// 				/>
// 				<Label htmlFor="requireBedding" className="cursor-pointer">
// 					I require bedding (mat/blanket) to be arranged
// 				</Label>
// 			</div>
// 			<div className="flex items-start space-x-3">
// 				<input
// 					type="checkbox"
// 					id="agreement"
// 					checked={formData.agreement}
// 					onChange={handleInputChange}
// 					required
// 					className="mt-1 rounded border-gray-300 text-green-600 focus:ring-green-500"
// 					aria-label="Agreement checkbox"
// 				/>
// 				<Label htmlFor="agreement" className="cursor-pointer text-sm leading-relaxed">
// 					I agree to abide by the hostel and fest accommodation rules, maintain
// 					cleanliness, and respect the code of conduct during my stay.{" "}
// 					<strong className="text-red-500">*</strong>
// 				</Label>
// 			</div>
// 			<div className="grid w-full items-center gap-1.5">
// 				<Label htmlFor="paymentMode">
// 					Mode of Payment <strong className="text-red-500">*</strong>
// 				</Label>
// 				<Select
// 					value={formData.paymentMode}
// 					onValueChange={(value) => handleSelectChange("paymentMode", value)}
// 				>
// 					<SelectTrigger className="!w-full">
// 						<SelectValue placeholder="Select payment mode" />
// 					</SelectTrigger>
// 					<SelectContent>
// 						<SelectItem value="UPI">UPI</SelectItem>
// 						<SelectItem value="CASH ON ARRIVAL">CASH ON ARRIVAL</SelectItem>
// 					</SelectContent>
// 				</Select>
// 			</div>
// 			{formData.paymentMode === "UPI" && (
// 				<div className="grid w-full items-center gap-1.5">
// 					<Label htmlFor="upiTransactionId">UPI Transaction ID</Label>
// 					<Input
// 						type="text"
// 						id="upiTransactionId"
// 						placeholder="UPI Transaction ID"
// 						value={formData.upiTransactionId}
// 						onChange={handleInputChange}
// 					/>
// 				</div>
// 			)}
// 			<Button
// 				type="submit"
// 				className="w-full bg-green-600 hover:bg-green-700"
// 				disabled={isSubmitting}
// 			>
// 				{isSubmitting ? "Submitting..." : "Submit Accommodation Request"}
// 			</Button>
// 		</form>
// 	</RotatingBorder>
// );
