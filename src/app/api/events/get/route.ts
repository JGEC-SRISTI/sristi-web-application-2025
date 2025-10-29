import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const eventId = searchParams.get('eventId');

        if (!eventId) {
            return NextResponse.json(
                { success: false, message: 'Event ID is required' },
                { status: 400 }
            );
        }

        const { data: event, error } = await supabaseAdmin
            .from(db.tables.EVENT_TABLE)
            .select('*')
            .eq('id', eventId)
            .single();

        if (error) {
            console.error('Event fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Event not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: event });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
