import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();

        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
            console.error('Session fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve session information' },
                { status: 500 }
            );
        }

        if (!session) {
            return NextResponse.json(
                { success: false, message: 'No active session found' },
                { status: 401 }
            );
        }

        return NextResponse.json({ success: true, data: session });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred while checking session' },
            { status: 500 }
        );
    }
}
