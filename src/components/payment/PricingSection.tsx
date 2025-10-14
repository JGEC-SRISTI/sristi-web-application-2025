"use client";
import React, { useState } from "react";
import PricingCard from "./PricingCard-v2";
import PaymentModal from "./PaymentModal";
import { Shield, Trophy, Users, Calendar } from "lucide-react";
import { env } from "@/constatnts/env";

interface PricingSectionProps {
	currentAmount: number;
	onPlanSelect?: (amount: number, planType: string) => void;
	onRedirect?: (path: string) => void;
	userType?: "student" | "professional" | "other";
	hasFullAccess?: boolean;
	isLoggedIn?: boolean;
}

const PricingSection: React.FC<PricingSectionProps> = ({
	currentAmount,
	onPlanSelect,
	onRedirect,
	userType = "student",
	hasFullAccess = false,
	isLoggedIn = false,
}) => {
	const pricingPlans = [
		{
			title: "Individual Events",
			price: 0, // This will redirect to events page
			description: "Choose specific events you want to attend",
			highlight: "Pay only for what you attend",
			features: [
				{ text: "Select individual workshops", included: true },
				{ text: "Flexible event selection", included: true },
				{ text: "Certificate for attended events", included: true },
				{ text: "Basic event materials", included: true },
				{ text: "All-access pass benefits", included: false },
				{ text: "Premium swag kit", included: false },
			],
			isPopular: false,
			isRedirect: true,
			redirectTo: "/pricing/p/events",
			hasSecondaryAction: false,
			secondaryActionText: "",
			secondaryActionTo: "",
		},
		{
			title: "Full Package",
			price: env.FULL_PACKAGE_AMOUNT,
			description: "Complete SRISTI experience - All events included",
			highlight: "🔥 Most Popular - Best Value!",
			features: [
				{ text: "Access to ALL events & workshops", included: true },
				{ text: "Priority seating in all sessions", included: true },
				{ text: "Complete certificate collection", included: true },
				{ text: "Premium event materials & resources", included: true },
				{ text: "Exclusive networking opportunities", included: true },
				{ text: "Premium SRISTI swag kit", included: true },
				{ text: "One-on-one mentorship session", included: true },
				{ text: "VIP lunch & refreshments", included: true },
				{ text: "Alumni network access", included: true },
				{ text: "Digital event recordings", included: true },
			],
			isPopular: true,
			isRedirect: false,
			hasSecondaryAction: false,
			secondaryActionText: "",
			secondaryActionTo: "",
		},
	];

	return (
		<div className="mx-auto w-full max-w-6xl px-4">
			{/* Header Section */}
			<div className="glow mb-12 text-center font-mono">
				<h2 className="mb-4 text-4xl font-bold text-white">
					Choose Your SRISTI Experience
				</h2>
				<p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
					Select the perfect plan for your journey. All plans include access to our
					amazing events and workshops.
				</p>

				{/* Current Payment Info */}
				{/* {currentAmount > 0 && (
					<div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-950/50 px-4 py-2 text-blue-300">
						<Shield className="h-4 w-4" />
						<span>Current due amount: ₹{currentAmount}</span>
					</div>
				)} */}
			</div>

			{/* Trust Indicators */}
			{/* <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
				<div className="text-center">
					<div className="mb-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
						<Users className="mx-auto h-6 w-6 text-emerald-400" />
					</div>
					<div className="text-sm text-gray-300">500+ Participants</div>
				</div>
				<div className="text-center">
					<div className="mb-2 rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
						<Trophy className="mx-auto h-6 w-6 text-blue-400" />
					</div>
					<div className="text-sm text-gray-300">Industry Recognition</div>
				</div>
				<div className="text-center">
					<div className="mb-2 rounded-lg border border-purple-500/20 bg-purple-500/10 p-4">
						<Calendar className="mx-auto h-6 w-6 text-purple-400" />
					</div>
					<div className="text-sm text-gray-300">3-Day Event</div>
				</div>
				<div className="text-center">
					<div className="mb-2 rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
						<Shield className="mx-auto h-6 w-6 text-orange-400" />
					</div>
					<div className="text-sm text-gray-300">Secure Payment</div>
				</div>
			</div> */}

			{/* Pricing Cards */}
			<div className="mx-auto mb-8 grid max-w-4xl gap-8 md:grid-cols-2">
				{pricingPlans.map((plan, index) => {
					const isFullPackage = plan.price === env.FULL_PACKAGE_AMOUNT;
					const isFullPackageDisabled = isFullPackage && hasFullAccess;
					const isPaymentDisabled = !isLoggedIn && !plan.isRedirect;

					return (
						<PricingCard
							key={index}
							title={plan.title}
							price={plan.price}
							description={plan.description}
							features={plan.features}
							isPopular={plan.isPopular && !isFullPackageDisabled}
							highlight={
								isFullPackageDisabled ? "✅ Already Purchased" : plan.highlight
							}
							buttonText={
								isFullPackageDisabled
									? "Already Purchased"
									: !isLoggedIn && !plan.isRedirect
										? "Login to Purchase"
										: plan.isRedirect
											? "Browse Individual Events →"
											: "Select Full Package"
							}
							disabled={isFullPackageDisabled || isPaymentDisabled}
							hasSecondaryAction={plan.hasSecondaryAction}
							secondaryActionText={plan.secondaryActionText}
							onSelect={() => {
								if (plan.isRedirect && plan.redirectTo) {
									onRedirect?.(plan.redirectTo);
								} else if (!isFullPackageDisabled && !isPaymentDisabled) {
									onPlanSelect?.(plan.price, plan.title);
								}
							}}
							onSecondaryAction={() => {
								if (plan.secondaryActionTo) {
									onRedirect?.(plan.secondaryActionTo);
								}
							}}
						/>
					);
				})}
			</div>

			{/* Additional Info */}
			<div className="glow text-center font-mono text-sm text-gray-400">
				{/* <p className="mb-2">🔒 Secure payment processing • 💯 Money-back guarantee</p> */}
				<p>
					Need help? Contact our support team at{" "}
					<a href="mailto:support@sristi.com" className="underline">
						support@sristi.com
					</a>
				</p>
			</div>
		</div>
	);
};

export default PricingSection;
