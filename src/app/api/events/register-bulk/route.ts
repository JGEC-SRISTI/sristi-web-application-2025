import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, eventIds } = body;

        if (!userId || !Array.isArray(eventIds) || eventIds.length === 0) {
            return NextResponse.json(
                { success: false, message: 'User ID and event IDs are required' },
                { status: 400 }
            );
        }

        // Check which events the user is already registered for
        const { data: existingRegistrations } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .select('event_id')
            .eq('user_id', userId)
            .in('event_id', eventIds);

        const existingEventIds = existingRegistrations?.map(r => r.event_id) || [];
        const newEventIds = eventIds.filter(id => !existingEventIds.includes(id));

        if (newEventIds.length === 0) {
            return NextResponse.json(
                { success: false, message: 'User is already registered for all specified events' },
                { status: 409 }
            );
        }

        const insertData = newEventIds.map(eventId => ({
            user_id: userId,
            event_id: eventId,
            payment_status: 'pending',
            registration_date: new Date().toISOString()
        }));

        const { data, error } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .insert(insertData)
            .select();

        if (error) {
            console.error('Bulk registration error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to register for events' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data,
            registered: newEventIds.length,
            skipped: existingEventIds.length
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during bulk registration' },
            { status: 500 }
        );
    }
}
