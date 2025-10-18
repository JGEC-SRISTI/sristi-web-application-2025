import { NextResponse } from "next/server";
import { google } from "googleapis";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";

// Validation schema for accommodation form data
const accommodationSchema = z.object({
    userEmail: z.string().email('Valid email is required'), // User identification
    checkInDate: z.string().optional(),
    checkOutDate: z.string().optional(),
    requireBedding: z.boolean().optional(),
    emergencyContactName: z.string().optional(),
    emergencyContactNumber: z.string().optional(),
    specialRequirements: z.string().optional(),
    agreement: z.boolean().refine(val => val === true, 'Agreement is required'),
    paymentMode: z.string().min(1, 'Payment mode is required'),
    upiTransactionId: z.string().optional(),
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
        const result = accommodationSchema.safeParse(body);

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

        const {
            userEmail,
            checkInDate,
            checkOutDate,
            requireBedding,
            emergencyContactName,
            emergencyContactNumber,
            specialRequirements,
            agreement,
            paymentMode,
            upiTransactionId
        } = result.data;
        const timestamp = new Date().toISOString();

        // Save to Google Sheets with accommodation form data
        await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: "Sheet1!A:Z",
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [[
                    timestamp,
                    userEmail,
                    checkInDate || '',
                    checkOutDate || '',
                    requireBedding ? 'Yes' : 'No',
                    emergencyContactName || '',
                    emergencyContactNumber || '',
                    specialRequirements || '',
                    agreement ? 'Yes' : 'No',
                    paymentMode,
                    upiTransactionId || ''
                ]],
            },
        });

        return NextResponse.json({
            success: true,
            message: "Accommodation request submitted successfully!"
        });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json({
            success: false,
            error: "Failed to submit accommodation request"
        }, { status: 500 });
    }
}
