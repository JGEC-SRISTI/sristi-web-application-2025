import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";
import { transporter } from "./brevomail";

export const POST = async (request: Request) => {
    const { to, subject, text, html } = await request.json();
    try {
        const response =
            await transporter.sendMail({
                from: process.env.NEXT_PUBLIC_BREVO_VERIFIED_SENDER!,
                to,
                subject,
                text,
                html,
            });
        console.log("Email sent via Brevo SMTP:", response);
        return NextResponse.json(
            { message: "Email sent successfully (Brevo SMTP)" },
            { status: 200 }
        );
    } catch (err) {
        console.error("Brevo SMTP failed, falling back to SendGrid:", err);

        try {
            sgMail.setApiKey(process.env.NEXT_PUBLIC_SENDGRID_API_KEY!);
            const msg = {
                to,
                from: process.env.NEXT_PUBLIC_SENDGRID_VERIFIED_SENDER!,
                subject,
                text,
                html,
            };
            const response = await sgMail.send(msg);
            console.log("Email sent via SendGrid:", response);
            return NextResponse.json(
                { message: "Email sent successfully (SendGrid)" },
                { status: 200 }
            );
        } catch (sgError) {
            console.error("SendGrid also failed:", sgError);
            return NextResponse.json(
                { error: "Failed to send email with both Brevo SMTP and SendGrid" },
                { status: 500 }
            );
        }
    }
};
