"use client";

import axios from "axios";
import React, { useState } from "react";
import Script from "next/script";
import { createOrderId } from "@/Utils/CreateOrderId";
import { supabase } from "@/lib/supabase/client";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { RazorpayErrorResponse, RazorpayOptions, RazorpaySuccessResponse } from "@/types/Razorpay";
import { useRouter } from "next/navigation";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";

interface IndividualEventPaymentButtonProps {
	eventId: string;
	eventCost: number;
	eventName: string;
	disabled?: boolean;
	className?: string;
	children: React.ReactNode;
}

const IndividualEventPaymentButton: React.FC<IndividualEventPaymentButtonProps> = ({
	eventId,
	eventCost,
	eventName,
	disabled = false,
	className = "",
	children,
}) => {
	const [isLoading, setIsLoading] = useState(false);
	const { user: AuthUser } = useSession();
	const { user: RegisterdUser, refetchUser } = useSafeUser();
	const router = useRouter();

	const handlePayment = async (): Promise<void> => {
		if (!AuthUser?.id || !RegisterdUser) {
			alert("Please log in to continue with payment.");
			return;
		}

		setIsLoading(true);

		try {
			if (typeof window === "undefined" || !(window as any).Razorpay) {
				alert("Payment system not ready. Please try again in a few seconds.");
				setIsLoading(false);
				return;
			}

			const orderId: string = await createOrderId(eventCost, "INR");

			const options: RazorpayOptions = {
				key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
				amount: eventCost * 100,
				currency: "INR",
				name: "SRISTI",
				description: `Payment for ${eventName}`,
				order_id: orderId,
				handler: async function (response: RazorpaySuccessResponse): Promise<void> {
					try {
						// Verify payment
						const paymentResponse = await axios.post("/api/verify-payment", {
							razorpay_order_id: orderId,
							razorpay_payment_id: response.razorpay_payment_id,
							razorpay_signature: response.razorpay_signature,
							purchaserEmail: AuthUser.email,
							firstname: RegisterdUser.first_name,
							lastname: RegisterdUser.last_name,
							eventName: eventName,
							amount: eventCost,
							eventLink: typeof window !== 'undefined' ? window.location.href : undefined,
						});

						if (!paymentResponse.data.success) {
							alert("Payment verification failed.");
							setIsLoading(false);
							return;
						}

						// Store payment record
						const { error: PaymentError } = await supabase
							.from(db.tables.ONLINE_PAYMENTS)
							.insert([
								{
									user_id: AuthUser.id,
									email: AuthUser.email,
									contact: RegisterdUser.mobile_no,
									vpa: null,
									mode: "online",
									amount: eventCost,
									payment_id: response.razorpay_payment_id,
									order_id: orderId,
									razorpay_signature: response.razorpay_signature,
								},
							]);

						if (PaymentError) {
							console.error("Error storing payment record:", PaymentError);
						}

						// Add user to event
						const { error: UserEventError } = await supabase
							.from(db.tables.USER_EVENT_PAIRS)
							.insert([
								{
									user_id: AuthUser.id,
									event_id: eventId,
								},
							]);

						if (UserEventError) {
							console.error("Error adding user to event:", UserEventError);
						}

						// Update user's payment amount
						const newAmountToBePaid = Math.max(
							0,
							(RegisterdUser.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT) - eventCost
						);
						const { error: UserUpdateError } = await supabase
							.from(db.tables.SAVED_USER_TABLE)
							.update({
								amount_to_be_paid: newAmountToBePaid,
							})
							.eq("id", AuthUser.id);

						if (UserUpdateError) {
							console.error("Error updating user payment amount:", UserUpdateError);
						}

						await refetchUser();

						alert(`Payment successful! You now have access to ${eventName}.`);

						// Refresh the page to update the UI
						window.location.reload();
					} catch (error) {
						alert("Payment verification failed. Please contact support.");
						console.error("Error during payment processing:", error);
					}
				},
				prefill: {
					name: { name: `${RegisterdUser.first_name} ${RegisterdUser.last_name}` },
					email: { email: AuthUser.email },
				},
				theme: {
					color: "#06b6d4", // Cyan color for Matrix theme
				},
			};

			const razorpay = new (window as any).Razorpay(options);

			razorpay.on("payment.failed", function (response: RazorpayErrorResponse): void {
				alert("Payment failed. Please try again.");
				console.error("Payment failed:", response.error);
			});

			razorpay.open();
		} catch (error) {
			alert("Payment failed. Please try again.");
			console.error("Payment error:", error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<>
			<button onClick={handlePayment} disabled={disabled || isLoading} className={className}>
				{isLoading ? (
					<span className="flex items-center gap-2">
						<div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
						PROCESSING...
					</span>
				) : (
					children
				)}
			</button>
			<Script id="razorpay-checkout-js" src="https://checkout.razorpay.com/v1/checkout.js" />
		</>
	);
};

export default IndividualEventPaymentButton;
