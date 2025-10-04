"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import { createOrderId } from "@/Utils/CreateOrderId";
import { supabase } from "@/lib/supabase/client";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { RazorpayErrorResponse, RazorpayOptions, RazorpaySuccessResponse } from "@/types/Razorpay";
import { useRouter } from "next/navigation";

interface PaymentProps {
	PaymentLoading?: boolean;
	amount: number;
	paymentType: string | null;
	name?: string;
	email?: string;
}

/**
 * @prop {name,email,amount,}
 *
 * @returns
 * orderid,paymentid,signature
 */

export default function PurchaseButton({ amount, email, name, paymentType }: PaymentProps) {
	const [isLoading, setIsLoading] = useState(false);
	const { user: AuthUser } = useSession();
	const [paymentInitiation, setPaymentInitiantion] = useState(false);

	const router = useRouter();
	const { user: RegisterdUser, refetchUser } = useSafeUser();

	const handlePayment = async (): Promise<void> => {
		setIsLoading(true);
		const price = amount;
		try {
			setPaymentInitiantion(true);
			const orderId: string = await createOrderId(price, "INR");
			const options: RazorpayOptions = {
				key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
				amount: price * 100,
				currency: "INR",
				name: "SRISTI",
				description: "Payment for your order",
				order_id: orderId,
				handler: async function (response: RazorpaySuccessResponse): Promise<void> {
					try {
						const paymentResponse = await axios.post("/api/verify-payment", {
							razorpay_order_id: orderId,
							razorpay_payment_id: response.razorpay_payment_id,
							razorpay_signature: response.razorpay_signature,
						});
						console.log(response);
						const { error: PaymentError } = await supabase.from("payments").insert([
							{
								user_id: AuthUser?.id,
								email: AuthUser?.email,
								contact: RegisterdUser?.mobile_no,
								vpa: null,
								mode:
									paymentType && paymentType.startsWith("online")
										? "online"
										: "offline",
								amount,
								payment_id: response.razorpay_payment_id,
								order_id: orderId,
								razorpay_signature: response.razorpay_signature,
							},
						]);
						if (PaymentError) {
							console.log("Error in PaYMENTS TABLe");
							console.log(PaymentError);
						}
						const { error: UserError } = await supabase
							.from("saved_user_data")
							.update({
								payment_type: paymentType,
								paid: true,
							})
							.eq("id", AuthUser?.id);
						if (UserError) {
							console.log(UserError);
						}
						// setIsRedirecting(true);
						await refetchUser();
						// redirect("/users/me");
						router.push("/users/me");
						// alert("Payment Successful!");
						// console.log(paymentResponse.data);
						setTimeout(() => {
							router.push("/users/me");
						}, 500);
					} catch (error) {
						// alert("Payment verification failed. Please contact support.");
						console.error(error);
					}
				},
				prefill: {
					name: { name },
					email: { email },
				},
				theme: {
					color: "#3399cc",
				},
			};

			const razorpay = new (window as Window).Razorpay(options);
			razorpay.on("payment.failed", function (response: RazorpayErrorResponse): void {
				alert("Payment failed");
				setPaymentInitiantion(false);
				console.error(response.error);
			});
			razorpay.open();
		} catch (error) {
			alert("Payment failed. Please try again.");
			setPaymentInitiantion(false);
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};
	// console.log(isRedirecting);
	return (
		<div>
			<button
				className={`rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white transition-all duration-300 ${
					isLoading || paymentInitiation
						? "cursor-progress bg-amber-800 opacity-50"
						: "hover:scale-105 hover:bg-emerald-600 hover:shadow-lg"
				}`}
				onClick={handlePayment}
				disabled={isLoading || !amount || !paymentType || paymentInitiation}
			>
				{isLoading ? "Processing..." : `Pay ${amount}`}
			</button>
			<Script id="razorpay-checkout-js" src="https://checkout.razorpay.com/v1/checkout.js" />
		</div>
	);
}
