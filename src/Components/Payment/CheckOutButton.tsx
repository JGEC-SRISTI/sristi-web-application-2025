"use client";

import axios from "axios";
import React from "react";
import Script from "next/script";
import { createOrderId } from "@/Utils/CreateOrderId";
import { supabase } from "@/lib/supabase/client";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { RazorpayErrorResponse, RazorpayOptions, RazorpaySuccessResponse } from "@/types/Razorpay";
import { useRouter } from "next/navigation";

interface PaymentProps {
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
	const [isLoading, setIsLoading] = React.useState(false);
	const { user: AuthUser } = useSession();
	const router = useRouter();
	const { user: RegisterdUser } = useSafeUser();
	const handlePayment = async (): Promise<void> => {
		setIsLoading(true);
		const price = amount; // Replace with dynamic price
		try {
			const orderId: string = await createOrderId(price, "INR");
			const options: RazorpayOptions = {
				key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
				amount: price * 100,
				currency: "INR",
				name: "SRISTI", // Replace with dynamic company name
				description: "Payment for your order", // Replace with dynamic order description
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
							})
							.eq("id", AuthUser?.id);
						if (UserError) {
							console.log(UserError);
						}

						router.push("/users/me");
						// alert("Payment Successful!");
						// console.log(paymentResponse.data);
					} catch (error) {
						// alert("Payment verification failed. Please contact support.");
						console.error(error);
					}
				},
				prefill: {
					name: { name }, // Replace with dynamic user data
					email: { email }, // Replace with dynamic user data
				},
				theme: {
					color: "#3399cc",
				},
			};

			const razorpay = new (window as Window).Razorpay(options);
			razorpay.on("payment.failed", function (response: RazorpayErrorResponse): void {
				alert("Payment failed");
				console.error(response.error);
			});
			razorpay.open();
		} catch (error) {
			alert("Payment failed. Please try again.");
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div>
			<button
				className="rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:shadow-lg"
				onClick={handlePayment}
				disabled={isLoading || !amount || !paymentType}
			>
				{isLoading ? "Processing..." : `Pay ${amount}`}
			</button>
			<Script id="razorpay-checkout-js" src="https://checkout.razorpay.com/v1/checkout.js" />
		</div>
	);
}
