import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, userData } = body;

        if (!userId || !userData) {
            return NextResponse.json(
                { success: false, message: 'User ID and data are required for update' },
                { status: 400 }
            );
        }

        const { data, error } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .update(userData)
            .eq('id', userId)
            .select()
            .single();

        if (error) {
            console.error('User update error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to update user profile' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during profile update' },
            { status: 500 }
        );
    }
}
