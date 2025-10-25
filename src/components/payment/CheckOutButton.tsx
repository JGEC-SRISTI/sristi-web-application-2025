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
import { db } from "@/constatnts/db-details";
import { addAllEvent } from "@/Utils/addAllEvents";
import { boolean } from "zod";
import { PostgrestError } from "@supabase/supabase-js";
import { env } from "@/constatnts/env";
interface PaymentProps {
	PaymentLoading?: boolean;
	amount: number;
	paymentType: string | null;
	name?: string;
	email?: string;
}

interface UserEvent {
	status: boolean;
	msg: PostgrestError | string;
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
	env.ENV_STATE === "dev" && console.log("Checkout btn ", RegisterdUser);
	useEffect(() => {
		if (AuthUser?.id && !RegisterdUser) {
			refetchUser();
		}
	}, [AuthUser, RegisterdUser, refetchUser]);

	if (!AuthUser?.id) {
		return null;
	}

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
						// if (amount > (RegisterdUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT)) {
						// 	alert(`your payable amount is ${RegisterdUser?.amount_to_be_paid}`);
						// }
						const paymentResponse = await axios.post("/api/verify-payment", {
							razorpay_order_id: orderId,
							razorpay_payment_id: response.razorpay_payment_id,
							razorpay_signature: response.razorpay_signature,
							purchaserEmail: AuthUser?.email,
							firstname: RegisterdUser?.first_name,
							lastname: RegisterdUser?.last_name,
							amount: price,
							eventName: paymentType ?? "Package",
							eventLink:
								typeof window !== "undefined" ? window.location.href : undefined,
						});
						if (!paymentResponse.data.success) {
							alert("Payment verification failed.");
							setIsLoading(false);
							setPaymentInitiantion(false);
							return;
						}
						// console.log(response);
						const { error: PaymentError } = await supabase
							.from(db.tables.ONLINE_PAYMENTS)
							.insert([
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
							env.ENV_STATE === "dev" && console.log("Error in PaYMENTS TABLe");
							env.ENV_STATE === "dev" && console.log(PaymentError);
						}

						env.ENV_STATE === "dev" && console.log(RegisterdUser);
						/**
						 * User Table update
						 * paid true if payment type online and amount to be paid is 0
						 * amount to be paid = amount to be paid - price
						 * if payment type is offline, no changes
						 *
						 *
						 */
						const { error: UserError } = await supabase
							.from(db.tables.SAVED_USER_TABLE)
							.update({
								payment_type: "online",
								paid:
									paymentType && paymentType.startsWith("online")
										? (RegisterdUser?.amount_to_be_paid ?? 0) - price <= 0
										: RegisterdUser?.paid,
								amount_to_be_paid:
									(RegisterdUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT) -
									price,
							})
							.eq("id", AuthUser?.id);
						if (UserError) {
							env.ENV_STATE === "dev" &&
								console.log("Paymnet Error (UserError)", UserError);
						}
						env.ENV_STATE === "dev" && console.log("Calling ADD TO USER EVENT");
						env.ENV_STATE === "dev" && console.log(RegisterdUser);
						const addToUserEventPair: UserEvent = await addAllEvent(AuthUser?.id);
						if (!addToUserEventPair.status) {
							env.ENV_STATE === "dev" &&
								console.log("FAILED TO ADD ALL USERE TO EVENT");
							env.ENV_STATE === "dev" && console.log(addToUserEventPair.msg);
						}
						env.ENV_STATE === "dev" && console.log("ALL evenst add tio the isetr ");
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
						env.ENV_STATE === "dev" &&
							console.error(
								"Error occiured during payments initiation pls look into the checkout component",
								error
							);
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
			razorpay.on("payment.failed", function (response: RazorpayErrorResponse): void {
				alert("Payment failed");
				setPaymentInitiantion(false);
				env.ENV_STATE === "dev" && console.error(response.error);
			});
			razorpay.open();
		} catch (error) {
			alert("Payment failed. Please try again.");
			setPaymentInitiantion(false);
			env.ENV_STATE === "dev" && console.error(error);
		} finally {
			setIsLoading(false);
		}
	};
	// console.log(isRedirecting);
	return (
		<div className="w-full">
			<button
				className={`rounded-md px-4 py-2 font-semibold text-white transition-all duration-300 ${
					isLoading || paymentInitiation
						? "cursor-progress bg-amber-800 opacity-50"
						: "bg-emerald-700 hover:scale-105 hover:bg-emerald-600 hover:shadow-lg"
				} `}
				onClick={handlePayment}
				disabled={
					isLoading ||
					!amount ||
					!paymentType ||
					paymentInitiation ||
					amount > (RegisterdUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT)
				}
			>
				{isLoading || paymentInitiation ? "Processing..." : `Pay ₹${amount || 0}`}
			</button>
			<Script id="razorpay-checkout-js" src="https://checkout.razorpay.com/v1/checkout.js" />
		</div>
	);
}
