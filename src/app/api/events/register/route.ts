import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, eventId } = body;

        if (!userId || !eventId) {
            return NextResponse.json(
                { success: false, message: 'User ID and Event ID are required' },
                { status: 400 }
            );
        }

        // Check if already registered
        const { data: existing } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .select('*')
            .eq('user_id', userId)
            .eq('event_id', eventId)
            .single();

        if (existing) {
            return NextResponse.json(
                { success: false, message: 'User is already registered for this event' },
                { status: 409 }
            );
        }
console.log(existing)
        const { data, error } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .insert({
                user_id: userId,
                event_id: eventId,
                isParticipating: true,
                // payment_status: 'pending',
                // registration_date: new Date().toISOString()
            })
            .select()
            .single();

        if (error) {
            console.error('Event registration error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to register for event' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during event registration' },
            { status: 500 }
        );
    }
}
