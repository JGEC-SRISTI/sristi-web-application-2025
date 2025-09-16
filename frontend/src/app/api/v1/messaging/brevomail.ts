import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport(
    {
        host: process.env.NEXT_PUBLIC_BREVO_SMTP_HOST || "smtp-relay.brevo.com",
        port: parseInt(process.env.NEXT_PUBLIC_BREVO_SMTP_PORT || "465"),
        secure: true,
        auth: {
            user: process.env.NEXT_PUBLIC_BREVO_SMTP_USER!,
            pass: process.env.NEXT_PUBLIC_BREVO_SMTP_PASS!,
        },
        pool: true,
        maxConnections: 5,
        rateLimit: 10,
    }
)

transporter.verify().then(() => {
    console.log("Brevo SMTP verified successfully");
}).catch((error) => {
    console.error("Error verifying Brevo SMTP:", error);
});

export { transporter };
