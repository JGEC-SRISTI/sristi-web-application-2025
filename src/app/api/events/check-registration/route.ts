import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const userId = searchParams.get('userId');
        const eventId = searchParams.get('eventId');

        if (!userId || !eventId) {
            return NextResponse.json(
                { success: false, message: 'User ID and Event ID are required' },
                { status: 400 }
            );
        }

        const { data, error } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .select('*')
            .eq('user_id', userId)
            .eq('event_id', eventId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return NextResponse.json({ success: true, registered: false, paid: false });
            }
            console.error('Check registration error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to check registration status' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            registered: true,
            paid: data.payment_status === 'completed',
            data
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
