import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';
import { db } from "@/constatnts/db-details";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

const sampleEvents = [
    {
        title: "Web Development Challenge",
        description: "Build a full-stack web application using modern frameworks",
        team_category: "team",
        team_size: 3,
        date: "2025-11-15",
        time: "10:00:00",
        cost: 500,
        event_category: "Technical",
        event_lead: "John Doe",
        event_lead_contact: "+91-9876543210"
    },
    {
        title: "Mobile App Contest",
        description: "Design and develop innovative mobile applications",
        team_category: "team",
        team_size: 2,
        date: "2025-11-20",
        time: "09:00:00",
        cost: 300,
        event_category: "Technical",
        event_lead: "Jane Smith",
        event_lead_contact: "+91-9876543211"
    },
    {
        title: "AI/ML Hackathon",
        description: "Create intelligent solutions using AI and machine learning",
        team_category: "team",
        team_size: 4,
        date: "2025-11-25",
        time: "08:00:00",
        cost: 750,
        event_category: "Technical",
        event_lead: "Alex Johnson",
        event_lead_contact: "+91-9876543212"
    }
];

export async function POST(request: NextRequest) {
    try {
        console.log('=== ADDING SAMPLE EVENTS ===');

        // Check current events
        const { data: currentEvents, error: checkError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select('id, title');

        if (checkError) {
            return NextResponse.json({
                success: false,
                error: `Error checking events: ${checkError.message}`
            }, { status: 500 });
        }

        console.log(`Current events in database: ${currentEvents?.length || 0}`);

        // Add sample events
        const { data: insertedEvents, error: insertError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .insert(sampleEvents)
            .select('id, title, team_category, team_size');

        if (insertError) {
            console.error('Insert error:', insertError);
            return NextResponse.json({
                success: false,
                error: `Failed to insert events: ${insertError.message}`,
                details: insertError
            }, { status: 500 });
        }

        console.log('✅ Events inserted successfully');

        // Verify by getting all events
        const { data: allEvents, error: verifyError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select('id, title, team_category, team_size');

        return NextResponse.json({
            success: true,
            message: `Successfully added ${insertedEvents?.length || 0} events`,
            data: {
                inserted: insertedEvents,
                totalEvents: allEvents?.length || 0,
                allEvents: allEvents
            }
        });

    } catch (error) {
        console.error('Add events error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    try {
        // Just return current events for verification
        const { data: events, error } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select('*');

        if (error) {
            return NextResponse.json({
                success: false,
                error: error.message
            }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            count: events?.length || 0,
            events: events
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
