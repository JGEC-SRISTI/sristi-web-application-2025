import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { provider } = body;

        if (!provider) {
            return NextResponse.json(
                { success: false, message: 'OAuth provider is required' },
                { status: 400 }
            );
        }

        const supabase = await createClient();

        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: provider as 'google' | 'github' | 'gitlab',
            options: {
                redirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/callback`
            }
        });

        if (error) {
            console.error('OAuth sign-in error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to initiate authentication' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred during sign-in' },
            { status: 500 }
        );
    }
}
