import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function GET() {
    try {
        // Use RPC function to get distinct categories
        const { data, error } = await supabaseAdmin.rpc('get_distinct_categories');

        if (error) {
            console.error('Categories fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve categories' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data: data || [] });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred while fetching categories' },
            { status: 500 }
        );
    }
}
