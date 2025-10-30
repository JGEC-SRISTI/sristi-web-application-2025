import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const authId = searchParams.get('authId');

        if (!authId) {
            return NextResponse.json(
                { success: false, message: 'Authentication ID is required' },
                { status: 400 }
            );
        }

        const { data: user, error } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select('*')
            .eq('id', authId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
            
                return NextResponse.json(
                    { success: false, message: 'User profile not found',code:'PGRST116' },
                    { status: 404 }
                );
            }
            console.error('User fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Unable to retrieve user profile' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data: user });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
