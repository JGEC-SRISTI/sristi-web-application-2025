import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';
import {Ratelimit} from "@upstash/ratelimit"
import {Redis} from "@upstash/redis"
// import {} from"@/vercel/funcitons

const rateLimit= new Ratelimit({
    redis: Redis.fromEnv(),
    limiter:Ratelimit.slidingWindow(5,"3600 s"),
    analytics:true,
    prefix:"sristi_api_users_get"
})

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

        const identifier=authId || "unknown";

        const { success ,limit,remaining} = await rateLimit.limit(identifier);
       const res={
            limit,
            remaining,
            success
       }
        if (!success) {
            return NextResponse.json(
                { res: res, success: false, message: 'Rate limit exceeded. Please try again later.' },
                { status: 429 }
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

        return NextResponse.json({res, success: true, data: user });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json(
            { success: false, message: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
