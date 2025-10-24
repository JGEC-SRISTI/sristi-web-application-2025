import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ teamId: string }> }
) {
    try {
        const { teamId } = await params;

        // Get team members
        const { data: teamMembers, error: membersError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('users_id, saved_user_data!users_id(first_name, last_name)')
            .eq('team_id', teamId);

        if (membersError) {
            return NextResponse.json({ success: false, error: membersError.message });
        }

        // Get team registered events
        const { data: teamEvents, error: eventsError } = await supabase
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('event_id, isParticipating, events!event_id(title)')
            .eq('team_id', teamId)
            .eq('isParticipating', true);

        if (eventsError) {
            return NextResponse.json({ success: false, error: eventsError.message });
        }

        // Check individual participation
        const participationChecks = [];

        for (const member of teamMembers || []) {
            for (const event of teamEvents || []) {
                const { data: participation, error: participationError } = await supabase
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .select('isParticipating')
                    .eq('user_id', member.users_id)
                    .eq('event_id', event.event_id);

                // Handle multiple records or no records gracefully
                let isParticipating = false;
                let errorMsg = null;

                if (participationError) {
                    errorMsg = participationError.message;
                } else if (participation && participation.length > 0) {
                    // If multiple records exist, take the first one
                    isParticipating = participation[0].isParticipating;
                    if (participation.length > 1) {
                        errorMsg = `Multiple records found (${participation.length})`;
                    }
                } else {
                    errorMsg = "No participation record found";
                }

                participationChecks.push({
                    member_id: member.users_id,
                    member_name: `${member.saved_user_data?.first_name} ${member.saved_user_data?.last_name}`,
                    event_id: event.event_id,
                    event_title: event.events?.title,
                    is_participating: isParticipating,
                    error: errorMsg
                });
            }
        }

        return NextResponse.json({
            success: true,
            data: {
                team_id: teamId,
                team_members: teamMembers,
                registered_events: teamEvents,
                participation_status: participationChecks
            }
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
