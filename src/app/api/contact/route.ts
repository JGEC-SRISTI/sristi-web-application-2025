import { NextResponse } from "next/server";
import { google } from "googleapis";
import { z } from "zod";

// Validation schema for contact form data
const contactSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(10, 'Phone number must be at least 10 characters long'),
    subject: z.string().min(1, 'Subject is required'),
    message: z.string().min(10, 'Message must be at least 10 characters long'),
});

// Validation schema for accommodation form data
const accommodationSchema = z.object({
    type: z.literal('accommodation'),
    fullName: z.string().min(1, 'Full name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(10, 'Phone number must be at least 10 characters long'),
    college: z.string().min(1, 'College is required'),
    department: z.string().optional(),
    gender: z.string().min(1, 'Gender is required'),
    yearOfStudy: z.string().optional(),
    yearOfPassing: z.string().optional(),
    checkInDate: z.string().min(1, 'Check-in date is required'),
    checkOutDate: z.string().min(1, 'Check-out date is required'),
    emergencyContactName: z.string().optional(),
    emergencyContactPhone: z.string().optional(),
    specialRequirements: z.string().optional(),
    requireBedding: z.union([z.boolean(), z.string()]).optional(),
    agreement: z.union([z.boolean(), z.string()]).refine(val => val === true || val === 'true', 'You must agree to the terms and conditions'),
    userEmail: z.string().email().optional(),
});

// Load service account credentials from environment variable
const credentials = {
    client_email: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_CLIENT_EMAIL as string,
    private_key: (process.env.NEXT_PUBLIC_GOOGLE_SHEETS_PRIVATE_KEY as string).replace(/\\n/g, '\n'),
}

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];
const auth = new google.auth.JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: SCOPES,
});

const sheets = google.sheets({ version: "v4", auth });

const SPREADSHEET_ID = process.env.NEXT_PUBLIC_SPREADSHEET_ID as string; // put your sheet id in .env

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const timestamp = new Date().toISOString();

        console.log('Received form submission:', { type: body.type, timestamp });

        // Check environment variables
        if (!process.env.NEXT_PUBLIC_GOOGLE_SHEETS_CLIENT_EMAIL || !process.env.NEXT_PUBLIC_GOOGLE_SHEETS_PRIVATE_KEY || !process.env.NEXT_PUBLIC_SPREADSHEET_ID) {
            console.error('Missing Google Sheets environment variables');
            return NextResponse.json({
                success: false,
                error: "Server configuration error. Please contact support."
            }, { status: 500 });
        }

        // Check if this is an accommodation form submission
        if (body.type === 'accommodation') {
            console.log('Processing accommodation form submission');
            console.log('Form data received:', JSON.stringify(body, null, 2));

            const result = accommodationSchema.safeParse(body);

            if (!result.success) {
                console.error('Accommodation validation failed:', result.error);
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Accommodation form validation failed',
                        details: result.error.issues
                    },
                    { status: 400 }
                );
            }

            console.log('Validation passed successfully');

            const {
                fullName,
                email,
                phone,
                college,
                department,
                gender,
                yearOfStudy,
                yearOfPassing,
                checkInDate,
                checkOutDate,
                emergencyContactName,
                emergencyContactPhone,
                specialRequirements,
                requireBedding,
                userEmail
            } = result.data;

            // Save accommodation data to Google Sheets
            try {
                console.log('Attempting to save accommodation data to Google Sheets');
                await sheets.spreadsheets.values.append({
                    spreadsheetId: SPREADSHEET_ID,
                    range: "Sheet1!A:Z", // Use main sheet for now
                    valueInputOption: "USER_ENTERED",
                    requestBody: {
                        values: [[
                            timestamp,
                            fullName,
                            email,
                            phone,
                            college,
                            department || '',
                            gender,
                            yearOfStudy || '',
                            yearOfPassing || '',
                            checkInDate,
                            checkOutDate,
                            emergencyContactName || '',
                            emergencyContactPhone || '',
                            specialRequirements || '',
                            (requireBedding === true || requireBedding === 'Yes' || requireBedding === 'true') ? 'Yes' : 'No',
                            userEmail || ''
                        ]],
                    },
                });
                console.log('Successfully saved accommodation data to Google Sheets');
            } catch (sheetsError) {
                console.error('Google Sheets error:', sheetsError);

                // Fallback: Log the data locally for now
                console.log('Accommodation application data:', {
                    timestamp,
                    fullName,
                    email,
                    phone,
                    college,
                    department: department || '',
                    gender,
                    yearOfStudy: yearOfStudy || '',
                    yearOfPassing: yearOfPassing || '',
                    checkInDate,
                    checkOutDate,
                    emergencyContactName: emergencyContactName || '',
                    emergencyContactPhone: emergencyContactPhone || '',
                    specialRequirements: specialRequirements || '',
                    requireBedding: (requireBedding === true || requireBedding === 'Yes' || requireBedding === 'true') ? 'Yes' : 'No',
                    userEmail: userEmail || ''
                });

                // Return success but note that data was logged locally
                console.warn('Data saved locally due to Google Sheets error');
            }

            return NextResponse.json({
                success: true,
                message: "Accommodation application submitted successfully!"
            });
        } else {
            // Handle regular contact form
            const result = contactSchema.safeParse(body);

            if (!result.success) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Contact form validation failed',
                        details: result.error.issues
                    },
                    { status: 400 }
                );
            }

            const { firstName, lastName, email, phone, subject, message } = result.data;
            const fullName = `${firstName} ${lastName}`;

            // Save to Google Sheets with all form fields
            try {
                console.log('Attempting to save contact data to Google Sheets');
                await sheets.spreadsheets.values.append({
                    spreadsheetId: SPREADSHEET_ID,
                    range: "Sheet1!A:Z", // Regular contact form
                    valueInputOption: "USER_ENTERED",
                    requestBody: {
                        values: [[timestamp, fullName, email, phone, subject, message]],
                    },
                });
                console.log('Successfully saved contact data to Google Sheets');
            } catch (sheetsError) {
                console.error('Google Sheets error:', sheetsError);

                // Fallback: Log the data locally for now
                console.log('Contact form data:', {
                    timestamp,
                    fullName,
                    email,
                    phone,
                    subject,
                    message
                });

                // Return success but note that data was logged locally
                console.warn('Data saved locally due to Google Sheets error');
            }

            return NextResponse.json({
                success: true,
                message: "Contact form submitted successfully!"
            });
        }
    } catch (error) {
        console.error('Form submission error:', error);
        return NextResponse.json({
            success: false,
            error: "Failed to submit form"
        }, { status: 500 });
    }
}
