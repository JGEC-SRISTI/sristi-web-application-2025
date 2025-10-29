import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');

        if (!category) {
            return NextResponse.json(
                { success: false, message: 'Category parameter is required' },
                { status: 400 }
            );
        }

        const { data: events, error } = await supabaseAdmin
            .from(db.tables.EVENT_TABLE)
            .select('*')
            .eq('event_category', category)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Events by category fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve events' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data: events || [] });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred while fetching events' },
            { status: 500 }
        );
    }
}
