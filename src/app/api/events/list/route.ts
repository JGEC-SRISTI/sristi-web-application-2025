import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const { data: events, error } = await supabaseAdmin
            .from(db.tables.EVENT_TABLE)
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Events fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve events' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data: events });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred while fetching events' },
            { status: 500 }
        );
    }
}
