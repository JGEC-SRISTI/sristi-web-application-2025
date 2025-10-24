import { db } from "@/constatnts/db-details";
import { supabase } from "@/lib/supabase/client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        console.log('=== FETCH EVENTS DEBUG ===');

        const { data, error } = await supabase.from(db.tables.EVENT_TABLE).select('*');
        console.log('Fetched events:', { data, error });

        return NextResponse.json({
            success: true,
            events: data || [],
            error: error ? (error as any).message : null
        });

    } catch (error: any) {
        console.error('Fetch events error:', error);
        return NextResponse.json({
            success: false,
            error: error?.message ?? String(error)
        }, { status: 500 });
    }
}
