import { NextResponse } from "next/server";
import { google } from "googleapis";
import { z } from "zod";
import { Phone } from "lucide-react";

// Validation schema for contact form data
const contactSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(10, 'Phone number must be at least 10 characters long'),
    subject: z.string().min(1, 'Subject is required'),
    message: z.string().min(10, 'Message must be at least 10 characters long'),
});

// Load service account credentials from environment variable
const credentials = {
    client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL as string,
    private_key: (process.env.GOOGLE_SHEETS_PRIVATE_KEY as string).replace(/\\n/g, '\n'),
}

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];
const auth = new google.auth.JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: SCOPES,
});

const sheets = google.sheets({ version: "v4", auth });

const SPREADSHEET_ID = process.env.SPREADSHEET_ID as string; // put your sheet id in .env

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Validate the request body
        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Validation failed',
                    details: result.error.issues
                },
                { status: 400 }
            );
        }

        const { firstName, lastName, email, phone, subject, message } = result.data;
        const timestamp = new Date().toISOString();
        const fullName = `${firstName} ${lastName}`;

        // Save to Google Sheets with all form fields
        await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: "Sheet1!A:Z", // Updated range to include more columns
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [[timestamp, fullName, email, phone, subject, message]],
            },
        });

        return NextResponse.json({
            success: true,
            message: "Contact form submitted successfully!"
        });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json({
            success: false,
            error: "Failed to submit contact form"
        }, { status: 500 });
    }
}
