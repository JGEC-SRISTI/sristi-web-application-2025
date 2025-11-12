import { renderEmailTemplate } from "@/Utils/emailRenderer";
import Brevo from "@getbrevo/brevo";
import { NextRequest, NextResponse } from "next/server";
const brevo_key = process.env.BREVO_API_KEY as string;
const senderEmailId = process.env.BREVO_VERIFIED_SENDER as string;
// const sristi_url = process.env.BASE_URL as string;

export async function POST(req: NextRequest) {
	const { firstname, lastname, toEmail, subject } = await req.json();
	const htmlContent = renderEmailTemplate("registerConfirmation", {
		firstname,
		lastname,
		dashboardLink: `https://www.sristi.tech/users/me`,
	});
	// VALIDATIOJN
	if (!toEmail || !subject) {
		return NextResponse.json(
			{ error: "Missing required fields (toEmail, subject, templateName)" },
			{ status: 400 }
		);
	}

	const client = new Brevo.TransactionalEmailsApi();
	client.setApiKey(Brevo.TransactionalEmailsApiApiKeys.apiKey, brevo_key);

	const sendSmtpEmial = new Brevo.SendSmtpEmail();

	sendSmtpEmial.subject = subject;
	sendSmtpEmial.htmlContent = htmlContent;
	sendSmtpEmial.sender = {
		name: "SRISTI",
		email: senderEmailId,
	};
	sendSmtpEmial.to = [
		{
			email: toEmail,
		},
	];

	try {
		const response = await client.sendTransacEmail(sendSmtpEmial);
		// console.log(response);
		console.log("Email sent successfully to:", toEmail);
		return NextResponse.json({
			success: true,
			message: "Email sent successfully"
		});
	} catch (error) {
		// Log detailed error for debugging
		console.error("Email sending failed:", error);
		console.error("Failed to send email to:", toEmail);

		// Return error but with proper status that won't block client flow
		return NextResponse.json(
			{
				success: false,
				error: "An error occurred while sending the email",
				// Don't expose detailed error to client for security
			},
			{ status: 500 } // Changed from 409 to 500 (proper server error code)
		);
	}
}
