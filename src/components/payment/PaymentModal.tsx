"use client";
import React, { useState } from "react";
import { X, Shield, CreditCard, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PurchaseButton from "./CheckOutButton";

interface PaymentModalProps {
	isOpen: boolean;
	onClose: () => void;
	amount: number;
	planTitle: string;
	name?: string;
	email?: string;
	paymentType: string;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
	isOpen,
	onClose,
	amount,
	planTitle,
	name,
	email,
	paymentType,
}) => {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			{/* Backdrop */}
			<div className="bg-background/80 absolute inset-0 backdrop-blur-sm" onClick={onClose} />

			{/* Modal */}
			<Card className="relative w-full max-w-md shadow-2xl">
				<CardHeader>
					<div className="flex items-center justify-between">
						<CardTitle className="text-2xl">Complete Payment</CardTitle>
						<Button
							variant="ghost"
							size="icon"
							onClick={onClose}
							title="Close payment modal"
							aria-label="Close payment modal"
							className="h-8 w-8"
						>
							<X className="h-4 w-4" />
						</Button>
					</div>
				</CardHeader>

				<CardContent className="space-y-6">
					{/* Order Summary */}
					<Card className="bg-accent/50">
						<CardHeader className="pb-3">
							<CardTitle className="text-primary text-lg">Order Summary</CardTitle>
						</CardHeader>
						<CardContent className="space-y-2 text-sm">
							<div className="flex justify-between">
								<span className="text-muted-foreground">Plan:</span>
								<span className="text-foreground font-medium">{planTitle}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-muted-foreground">Amount:</span>
								<span className="text-primary text-xl font-bold">₹{amount}</span>
							</div>
						</CardContent>
					</Card>

					{/* Security Features */}
					<Card className="bg-secondary/50 border-primary/20">
						<CardContent className="p-4">
							<div className="text-primary mb-2 flex items-center gap-2">
								<Shield className="h-4 w-4" />
								<span className="text-sm font-semibold">Secure Payment</span>
							</div>
							<div className="text-muted-foreground space-y-1 text-xs">
								<div className="flex items-center gap-2">
									<Lock className="h-3 w-3" />
									<span>256-bit SSL encryption</span>
								</div>
								<div className="flex items-center gap-2">
									<CreditCard className="h-3 w-3" />
									<span>Powered by Razorpay</span>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* User Info */}
					{(name || email) && (
						<div className="text-muted-foreground space-y-1 text-sm">
							{name && (
								<div>
									Name:{" "}
									<span className="text-foreground font-medium">{name}</span>
								</div>
							)}
							{email && (
								<div>
									Email:{" "}
									<span className="text-foreground font-medium">{email}</span>
								</div>
							)}
						</div>
					)}

					{/* Payment Actions */}
					<div className="w-full space-y-3 text-center">
						<PurchaseButton
							amount={amount}
							name={name}
							email={email}
							paymentType={paymentType}
						/>

						<Button variant="outline" onClick={onClose} className="w-full">
							Cancel
						</Button>
					</div>

					{/* Footer */}
					<div className="text-muted-foreground text-center text-xs">
						<p>🔒 Your payment information is secure and encrypted</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default PaymentModal;
