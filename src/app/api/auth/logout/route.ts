import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error('Logout error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to complete logout process' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Successfully logged out'
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during logout' },
            { status: 500 }
        );
    }
}
