import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        console.log('=== ADDING TEST EVENT FOR 1-MEMBER TEAMS ===');

        const testEvent = {
            title: "Small Team Challenge",
            description: "A coding challenge perfect for small teams (1 member minimum)",
            team_category: "team", // Important: team category, not solo
            team_size: 1, // Only requires 1 member
            date: "2025-11-30",
            time: "14:00:00",
            cost: 100,
            event_category: "coding",
            event_lead: "Test Lead",
            event_lead_contact: "+91-1234567890",
            slug: crypto.randomUUID(),
            image: "https://via.placeholder.com/400x300",
            brochure: "Test brochure info",
            lead_id: "29b22c84-eebc-4f34-9468-d8b79dc3a967" // Use the team leader as event lead
        };

        const { data: insertedEvent, error: insertError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .insert(testEvent)
            .select('id, title, team_category, team_size')
            .single();

        if (insertError) {
            console.error('Insert error:', insertError);
            return NextResponse.json({
                success: false,
                error: `Failed to insert test event: ${insertError.message}`
            }, { status: 500 });
        }

        console.log('✅ Test event created:', insertedEvent);

        return NextResponse.json({
            success: true,
            message: "Test event created for 1-member teams",
            event: insertedEvent
        });

    } catch (error) {
        console.error('Add test event error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
