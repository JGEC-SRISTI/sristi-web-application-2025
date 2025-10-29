import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json(
                { success: false, message: 'User ID is required' },
                { status: 400 }
            );
        }

        const { data: registrations, error } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .select(`
                *,
                event:${db.tables.EVENT_TABLE}(*)
            `)
            .eq('user_id', userId)
            .order('registration_date', { ascending: false });

        if (error) {
            console.error('User events fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve user events' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data: registrations });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
