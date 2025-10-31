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
		console.log("Success");
		return NextResponse.json({ success: true });
	} catch (error) {
		console.log(error);
		return NextResponse.json(
			{ error: "An error occurred while sending the email" },
			{ status: 409 }
		);
	}
}
