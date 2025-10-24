import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';
import { db } from "@/constatnts/db-details";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, event_id, user_id } = body;

        console.log('Team registration request:', { team_id, event_id, user_id });

        if (!team_id || !event_id || !user_id) {
            return NextResponse.json({
                success: false,
                error: "Missing required fields: team_id, event_id, user_id"
            }, { status: 400 });
        }


        // Verify user is team leader
        const { data: teamData, error: teamError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('is_leader')
            .eq('team_id', team_id)
            .eq('user_id', user_id)
            .single();

        if (teamError || !teamData) {
            return NextResponse.json({
                success: false,
                error: `User is not a member of this team: ${teamError?.message || 'No team data found'}`
            }, { status: 403 });
        }

        if (!teamData.is_leader) {
            return NextResponse.json({
                success: false,
                error: "Only team leaders can register for events"
            }, { status: 403 });
        }

        // Check if team is already registered for this event
        const { data: existingRegistration, error: checkError } = await supabase
            .from('teams_events_pair')
            .select('*')
            .eq('team_id', team_id)
            .eq('event_id', event_id)
            .single();

        if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "not found"
            return NextResponse.json({
                success: false,
                error: `Database error checking existing registration: ${checkError.message}`
            }, { status: 500 });
        }

        if (existingRegistration) {
            // Toggle registration status
            const newStatus = !existingRegistration.isParticipating;

            const { error: updateError } = await supabase
                .from('teams_events_pair')
                .update({ isParticipating: newStatus })
                .eq('team_id', team_id)
                .eq('event_id', event_id);

            if (updateError) {
                return NextResponse.json({
                    success: false,
                    error: `Failed to update registration status: ${updateError.message}`
                }, { status: 500 });
            }

            return NextResponse.json({
                success: true,
                message: newStatus
                    ? "Team successfully registered for event"
                    : "Team successfully unregistered from event",
                isRegistered: newStatus
            });
        } else {
            // Create new registration
            const { error: insertError } = await supabase
                .from('teams_events_pair')
                .insert({
                    team_id,
                    event_id,
                    isParticipating: true
                });

            if (insertError) {
                return NextResponse.json({
                    success: false,
                    error: `Failed to register team for event: ${insertError.message}`
                }, { status: 500 });
            }

            return NextResponse.json({
                success: true,
                message: "Team successfully registered for event",
                isRegistered: true
            });
        }

    } catch (error) {
        console.error('Team registration error:', error);
        return NextResponse.json({
            success: false,
            error: `Registration error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}
