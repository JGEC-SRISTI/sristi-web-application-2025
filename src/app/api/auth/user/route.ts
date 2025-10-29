import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();

        const { data: { user }, error } = await supabase.auth.getUser();

        if (error) {
            console.error('User fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve user authentication details' },
                { status: 500 }
            );
        }

        if (!user) {
            return NextResponse.json(
                { success: false, message: 'User is not authenticated' },
                { status: 401 }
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
