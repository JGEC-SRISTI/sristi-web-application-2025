import { RazorpayErrorResponse, RazorpayOptions, RazorpaySuccessResponse } from "@/types/Razorpay";
import { createOrderId } from "@/Utils/CreateOrderId";
import Script from "next/script";
import React, { useState } from "react";
import axios from "axios";
import { useSafeUser } from "@/contexts/UserContext";
import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface PaymentProps {
	PaymentLoading?: boolean;
	amount: number;
	event_id: string;
	name?: string;
	email?: string;
}

const IndividualPayment = ({ amount, email, name, event_id }: PaymentProps) => {
	const [isLoading, setIsLoading] = useState(false);
	const { user: AuthUser } = useSession();
	const [paymentInitiation, setPaymentInitiantion] = useState(false);
	const [isRedirecting, setIsRedirecting] = useState(false);

	const router = useRouter();
	const { user: RegisterdUser, refetchUser } = useSafeUser();

	const handlePayment = async (): Promise<void> => {
		setIsLoading(true);
		const price = amount;
		try {
			if (typeof window === "undefined" || !(window as Window).Razorpay) {
				alert("Payment system not ready. Please try again in a few seconds.");
				setIsLoading(false);
				return;
			}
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
						// if (amount > (RegisterdUser?.amount_to_be_paid ?? 1000)) {
						// 	alert(`your payable amount is ${RegisterdUser?.amount_to_be_paid}`);
						// }
						const paymentResponse = await axios.post("/api/verify-payment", {
							razorpay_order_id: orderId,
							razorpay_payment_id: response.razorpay_payment_id,
							razorpay_signature: response.razorpay_signature,
						});
						if (!paymentResponse.data.success) {
							alert("Payment verification failed.");
							setIsLoading(false);
							setPaymentInitiantion(false);
							return;
						}
						const { error: PaymentError } = await supabase.from("payments").insert([
							{
								user_id: AuthUser?.id,
								email: AuthUser?.email,
								contact: RegisterdUser?.mobile_no,
								vpa: null,
								mode: "online",

								amount,
								payment_id: response.razorpay_payment_id,
								order_id: orderId,
								razorpay_signature: response.razorpay_signature,
							},
						]);
						if (PaymentError) console.error("Payment insert error:", PaymentError);

						const { error: UserError } = await supabase
							.from("saved_user_data")
							.update({
								paid:
									(RegisterdUser?.payment_type as string) === "online" &&
									RegisterdUser?.amount_to_be_paid === price,
								amount_to_be_paid:
									(RegisterdUser?.amount_to_be_paid ?? 1000) - price,
							})
							.eq("id", AuthUser?.id);
						if (UserError) {
							console.log("Section 2 user erroir", UserError);
						}
						const { error: InsertionError } = await supabase
							.from("possible_events_users_pair")
							.insert([
								{
									user_id: AuthUser?.id,
									event_id: event_id,
								},
							]);
						if (InsertionError && InsertionError.code !== "23505") {
							console.error("Error linking user to event:", InsertionError);
						}

						setIsRedirecting(true);
						await refetchUser();
						router.replace("/users/me");
						// alert("Payment Successful!");
						// console.log(paymentResponse.data);
						// setTimeout(() => {
						// 	router.push("/users/me");
						// }, 500);
					} catch (error) {
						// alert("Payment verification failed. Please contact support.");
						console.error(
							"error occured during payment initiation on section 2",
							error
						);
						alert("Payment verification failed.");
					} finally {
						if (!isRedirecting) {
							setIsLoading(false);
							setPaymentInitiantion(false);
						}
					}
				},
				prefill: {
					name: { name },
					email: { email },
				},

				theme: {
					color: "#10B981",
				},
			};

			const razorpay = new (window as Window).Razorpay(options);
			razorpay.on("payment.failed", (response: RazorpayErrorResponse) => {
				alert("Payment failed. Please try again.");
				setIsLoading(false);
				setPaymentInitiantion(false);
				console.error(response.error);
			});
			razorpay.open();
		} catch (error) {
			console.error("Error initiating payment:", error);
			alert("Payment initiation failed.");
			setPaymentInitiantion(false);
			setIsLoading(false);
		}
	};

	return (
		<div>
			<button
				className={`rounded-xl px-4 py-2 font-semibold text-white transition-all duration-300 ${
					isLoading || paymentInitiation || isRedirecting
						? "cursor-progress bg-amber-800 opacity-50"
						: "bg-emerald-700 hover:scale-105 hover:bg-emerald-600 hover:shadow-lg"
				}`}
				onClick={handlePayment}
				disabled={isLoading || !amount || paymentInitiation || isRedirecting}
			>
				{isLoading || paymentInitiation || isRedirecting
					? "Processing..."
					: `Pay ₹${amount || 0}`}
			</button>

			{/* {amount > (RegisterdUser?.amount_to_be_paid ?? 1000) && (
				<p className="mt-2 text-sm text-red-500">
					⚠️ You cannot pay more than ₹{RegisterdUser?.amount_to_be_paid ?? 1000}.
				</p>
			)} */}

			<Script id="razorpay-checkout-js" src="https://checkout.razorpay.com/v1/checkout.js" />
		</div>
	);
};

export default IndividualPayment;
