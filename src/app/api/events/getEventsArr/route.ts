import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest){
    try {
        const eventArr=request.nextUrl.searchParams.getAll('eventArr');
        const evnetIds=JSON.parse(eventArr[0])
        // console.log(evnetIds);
        const { data, error } = await supabaseAdmin
					.from(db.tables.EVENT_TABLE)
					.select("*")
					.in("id", evnetIds);
                  
        if (error) {
            console.error('Events fetch error:', error);
            return NextResponse.json(
                { success: false, message: 'Failed to retrieve events' },
                { status: 500 }
            );
        }
        if(!data || data.length===0){
            return NextResponse.json(
                { success: false, message: 'No events found' },
                { status: 404 }
            );
        }
        return NextResponse.json({success:true,data},{status:200});
    } catch (error) {
        console.error('Unexpected error:', error);
                return NextResponse.json(
                    { success: false, message: 'An unexpected error occurred' },
                    { status: 500 }
                );
    }
}