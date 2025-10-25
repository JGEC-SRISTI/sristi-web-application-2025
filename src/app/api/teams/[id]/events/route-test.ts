import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const teamId = params.id;

        if (!teamId) {
            return NextResponse.json({
                success: false,
                error: "Team ID is required"
            }, { status: 400 });
        }

        // Get available events that support teams
        const { data: allEvents, error: eventsError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select('*')
            .eq('team_category', 'team')
            .order('created_at', { ascending: false });

        if (eventsError) {
            return NextResponse.json({
                success: false,
                error: "Failed to fetch events"
            }, { status: 500 });
        }

        // Get team's registered events
        const { data: teamRegistrations, error: regError } = await supabase
            .from('teams_events_pair')
            .select(`
                event_id,
                isParticipating,
                created_at
            `)
            .eq('team_id', teamId);

        if (regError) {
            return NextResponse.json({
                success: false,
                error: "Failed to fetch team registrations"
            }, { status: 500 });
        }

        // Combine events with registration status
        const eventsWithStatus = allEvents.map(event => {
            const registration = teamRegistrations?.find(reg => reg.event_id === event.id);
            return {
                ...event,
                isRegistered: registration ? registration.isParticipating : false,
                registeredAt: registration ? registration.created_at : null
            };
        });

        return NextResponse.json({
            success: true,
            data: eventsWithStatus
        });

    } catch (error) {
        console.error('Get team events error:', error);
        return NextResponse.json({
            success: false,
            error: "Internal server error"
        }, { status: 500 });
    }
}