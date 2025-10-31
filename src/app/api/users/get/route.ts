import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { db } from '@/constatnts/db-details';



export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json(
                { success: false, message: 'User identifier is required' },
                { status: 400 }
            );
        }

        const { data: user, error } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select('id')
            .eq('id', userId)
            .single();

        if (error && error.code!=='PGRST116') {
            console.error('User fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Unable to retrieve user information' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: user });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred while fetching user data' },
            { status: 500 }
        );
    }
}
