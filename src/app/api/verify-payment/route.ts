import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Brevo from "@getbrevo/brevo";
import { renderEmailTemplate } from "@/Utils/emailRenderer";

export interface VerifyBody {
	razorpay_order_id: string;
	razorpay_payment_id: string;
	razorpay_signature: string;
}

export interface VerifyWithReceiptBody extends VerifyBody {
	purchaserEmail?: string;
	firstname?: string;
	lastname?: string;
	eventName?: string;
	amount?: number;
	eventLink?: string;
}

export async function POST(request: NextRequest) {
	try {
		const {
			razorpay_order_id,
			razorpay_payment_id,
			razorpay_signature,
			purchaserEmail,
			firstname,
			lastname,
			eventName,
			amount,
			eventLink,
		}: VerifyWithReceiptBody = await request.json();

		if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
			return NextResponse.json(
				{ error: "Missing required parameters", success: false },
				{ status: 400 }
			);
		}

		const secret = process.env.RAZORPAY_KEY_SECRET as string;
		if (!secret) {
			return NextResponse.json({ error: "Razorpay secret not found" }, { status: 400 });
		}

		const HMAC = crypto.createHmac("sha256", secret);
		HMAC.update(`${razorpay_order_id}|${razorpay_payment_id}`);
		const generatedSignature = HMAC.digest("hex");

		if (generatedSignature === razorpay_signature) {
			// If purchaser email present, send receipt
			if (purchaserEmail) {
				try {
					const brevo_key = process.env.BREVO_API_KEY as string;
					const senderEmailId = process.env.BREVO_VERIFIED_SENDER as string;
					const client = new Brevo.TransactionalEmailsApi();
					client.setApiKey(Brevo.TransactionalEmailsApiApiKeys.apiKey, brevo_key);

					const htmlContent = renderEmailTemplate("receipt", {
						firstname,
						lastname,
						eventName,
						amount,
						orderId: razorpay_order_id,
						paymentId: razorpay_payment_id,
						purchaseDate: new Date().toLocaleString(),
						eventLink,
					} as any);

					const sendSmtpEmail = new Brevo.SendSmtpEmail();
					sendSmtpEmail.subject = `SRISTI - Receipt for ${eventName ?? "your purchase"}`;
					sendSmtpEmail.htmlContent = htmlContent;
					sendSmtpEmail.sender = { name: "SRISTI", email: senderEmailId };
					sendSmtpEmail.to = [{ email: purchaserEmail }];

					await client.sendTransacEmail(sendSmtpEmail);
				} catch (e) {
					console.error("Failed to send receipt email:", e);
					// don't fail the verification if email sending fails
				}
			}

			return NextResponse.json({ message: "Payment verified successfully", success: true });
		} else {
			return NextResponse.json(
				{ error: "Invalid signature", success: false },
				{ status: 400 }
			);
		}
	} catch (error) {
		return NextResponse.json({ error: "An error occurred", success: false }, { status: 500 });
	}
}
