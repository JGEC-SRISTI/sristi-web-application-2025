"use client";
import React from "react";
import { Check, Star, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PricingFeature {
	text: string;
	included: boolean;
}

interface PricingCardProps {
	title: string;
	price: number;
	originalPrice?: number;
	description: string;
	features: PricingFeature[];
	isPopular?: boolean;
	buttonText?: string;
	onSelect?: () => void;
	disabled?: boolean;
	highlight?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({
	title,
	price,
	originalPrice,
	description,
	features,
	isPopular = false,
	buttonText = "Select Plan",
	onSelect,
	disabled = false,
	highlight,
}) => {
	return (
		<div
			className={`relative rounded-2xl border p-6 transition-all duration-300 hover:scale-105 ${
				isPopular ? "border-emerald-500 shadow-lg shadow-emerald-500/20" : ""
			} "border-gray-700 hover:border-gray-600" bg-gray-950`}
		>
			{isPopular && (
				<div className="absolute -top-3 left-1/2 -translate-x-1/2">
					<div className="flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
						<Star className="h-3 w-3 fill-current" />
						Most Popular
					</div>
				</div>
			)}

			{highlight && (
				<div className="mb-4 rounded-lg border border-blue-500/30 bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-3">
					<div className="flex items-center gap-2 text-sm text-blue-300">
						<Zap className="h-4 w-4" />
						{highlight}
					</div>
				</div>
			)}

			<div className="mb-4">
				<h3 className="text-xl font-bold text-white">{title}</h3>
				<p className="text-sm text-gray-400">{description}</p>
			</div>

			<div className="mb-6">
				<div className="flex items-baseline gap-2">
					<span className="text-3xl font-bold text-white">
						{price === 0 ? "Variable" : `₹${price}`}
					</span>
					{originalPrice && originalPrice > price && (
						<span className="text-lg text-gray-500 line-through">₹{originalPrice}</span>
					)}
				</div>
				{price === 0 && <div className="mt-1 text-sm text-blue-400">Pay per event</div>}
				{originalPrice && originalPrice > price && (
					<div className="mt-1 text-sm text-emerald-400">
						Save ₹{originalPrice - price} (
						{Math.round(((originalPrice - price) / originalPrice) * 100)}% off)
					</div>
				)}
			</div>

			<ul className="mb-6 space-y-3">
				{features.map((feature, index) => (
					<li key={index} className="flex items-start gap-3">
						<div
							className={`mt-0.5 rounded-full p-0.5 ${
								feature.included ? "bg-emerald-500" : "bg-gray-600"
							}`}
						>
							<Check className="h-3 w-3 text-white" />
						</div>
						<span
							className={`text-sm ${
								feature.included ? "text-gray-200" : "text-gray-500"
							}`}
						>
							{feature.text}
						</span>
					</li>
				))}
			</ul>

			<button
				type="button"
				onClick={onSelect}
				disabled={disabled}
				className={`w-full rounded-lg px-4 py-3 font-semibold transition-all duration-200 ${
					isPopular
						? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-600"
						: "border border-gray-600 bg-gray-800 text-white hover:bg-gray-700"
				} ${disabled ? "cursor-not-allowed opacity-50" : "hover:scale-105"}`}
			>
				{buttonText}
			</button>
		</div>
	);
};

export default PricingCard;
