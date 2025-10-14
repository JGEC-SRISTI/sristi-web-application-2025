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
	hasSecondaryAction?: boolean;
	secondaryActionText?: string;
	onSecondaryAction?: () => void;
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
	hasSecondaryAction = false,
	secondaryActionText = "Secondary Action",
	onSecondaryAction,
}) => {
	return (
		<Card
			className={cn(
				"bg-card hover:shadow-primary/10 relative rounded-md border-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:drop-shadow-2xl hover:drop-shadow-green-900/20",
				isPopular &&
					"ring-primary/20 shadow-primary/10 rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 shadow-xl ring-2",
				disabled && "opacity-60",
				"font-mono"
			)}
		>
			{isPopular && (
				<div className="absolute -top-3 left-1/2 -translate-x-1/2">
					<div className="bg-primary text-primary-foreground flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold">
						<Star className="h-3 w-3 fill-current" />
						Most Popular
					</div>
				</div>
			)}

			<CardHeader className="pb-4">
				{highlight && (
					<div className="bg-accent/50 border-border mb-4 rounded-lg border p-3">
						<div className="text-accent-foreground flex items-center gap-2 text-sm">
							<Zap className="h-4 w-4" />
							{highlight}
						</div>
					</div>
				)}

				<CardTitle className="text-xl">{title}</CardTitle>
				<CardDescription>{description}</CardDescription>

				<div className="pt-4">
					<div className="flex items-baseline gap-2">
						<span className="text-foreground text-3xl font-bold">
							{price === 0 ? "Variable" : `₹${price}`}
						</span>
						{originalPrice && originalPrice > price && (
							<span className="text-muted-foreground text-lg line-through">
								₹{originalPrice}
							</span>
						)}
					</div>
					{price === 0 && <div className="text-primary mt-1 text-sm">Pay per event</div>}
					{originalPrice && originalPrice > price && (
						<div className="text-primary mt-1 text-sm">
							Save ₹{originalPrice - price} (
							{Math.round(((originalPrice - price) / originalPrice) * 100)}% off)
						</div>
					)}
				</div>
			</CardHeader>

			<CardContent className="pb-4">
				<ul className="space-y-3">
					{features.map((feature, index) => (
						<li key={index} className="flex items-start gap-3">
							<div
								className={cn(
									"mt-0.5 rounded-full p-0.5",
									feature.included ? "bg-primary" : "bg-muted"
								)}
							>
								<Check className="text-primary-foreground h-3 w-3" />
							</div>
							<span
								className={cn(
									"text-sm",
									feature.included ? "text-foreground" : "text-muted-foreground"
								)}
							>
								{feature.text}
							</span>
						</li>
					))}
				</ul>
			</CardContent>

			<CardFooter className={hasSecondaryAction ? "space-y-2" : ""}>
				<div className="w-full space-y-2">
					<Button
						onClick={onSelect}
						disabled={disabled}
						variant={isPopular ? "default" : "outline"}
						size="lg"
						className="w-full"
					>
						{buttonText}
					</Button>

					{hasSecondaryAction && (
						<Button
							onClick={onSecondaryAction}
							disabled={disabled}
							variant="secondary"
							size="lg"
							className="w-full"
						>
							{secondaryActionText}
						</Button>
					)}
				</div>
			</CardFooter>
		</Card>
	);
};

export default PricingCard;
