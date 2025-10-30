import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function POST(request: NextRequest) {
    try {
      const body = await request.json();
      
        const { id,
			username,
			first_name,
			last_name,
			email,
			mobile_no,
			department,
			yearOfStudy,
			year_of_passing,
			college,
			gender,
			package_type,
			paid,
			amount_to_be_paid,
			participation_key
        } = body;

        if (!id || !username || !email) {
            return NextResponse.json(
                { success: false, message: 'Required fields are missing' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const { data: existingUser } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select('id')
            .eq('id', id)
            .single();

        if (existingUser) {
            return NextResponse.json(
                { success: false, message: 'User profile already exists' },
                { status: 409 }
            );
        }

        const { data, error } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .insert([{
              id,
			username,
			first_name,
			last_name,
			email,
			mobile_no,
			department,
			yearOfStudy,
			year_of_passing,
			college,
			gender,
			package_type,
			paid,
			amount_to_be_paid,
			participation_key
            }])
            .select()
            .single();

        if (error) {
            console.error('User registration error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to create user profile' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data },{ status: 200 });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during registration' },
            { status: 500 }
        );
    }
}
