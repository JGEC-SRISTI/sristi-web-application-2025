import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, users_id }: { team_id: string; users_id: string } = body;

        // Validate input
        if (!team_id || !users_id) {
            return NextResponse.json(
                { success: false, error: "Team ID and user ID are required" },
                { status: 400 }
            );
        }

        // Check if team exists and get team info
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("team_id, team_name, total_members, leader_id")
            .eq("team_id", team_id)
            .single();

        if (teamError || !team) {
            return NextResponse.json(
                { success: false, error: "Team not found" },
                { status: 404 }
            );
        }

        // CHECK: Prevent leaving if team is registered for any events
        const { data: teamRegistrations, error: registrationError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('event_id, isParticipating')
            .eq('team_id', team_id)
            .eq('isParticipating', true);

        if (registrationError) {
            console.error("Error checking team registrations:", registrationError);
            // Continue anyway - this shouldn't block the operation
        }

        if (teamRegistrations && teamRegistrations.length > 0) {
            // Get event names for better error message
            const eventIds = teamRegistrations.map(reg => reg.event_id);
            const { data: events } = await supabaseAdmin
                .from(db.tables.EVENT_TABLE)
                .select('title')
                .in('id', eventIds);

            const eventTitles = events?.map(e => e.title).join(', ') || 'events';

            return NextResponse.json(
                {
                    success: false,
                    error: `Cannot leave team while registered for events: ${eventTitles}. Please ask team leader to unregister from all events first.`,
                    registeredEvents: teamRegistrations.length
                },
                { status: 400 }
            );
        }

        // Check if the user is actually a member of the team
        const { data: membershipCheck, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("users_id")
            .eq("team_id", team_id)
            .eq("users_id", users_id)
            .single(); if (membershipError || !membershipCheck) {
                return NextResponse.json(
                    { success: false, error: "You are not a member of this team" },
                    { status: 400 }
                );
            }

        // Check if user is the team leader
        if (team.leader_id === users_id) {
            // If leader is leaving and there are other members, transfer leadership
            if (team.total_members > 1) {
                const { data: otherMembers, error: otherMembersError } = await supabaseAdmin
                    .from(db.tables.TEAMS_USERS_TABLE)
                    .select("users_id")
                    .eq("team_id", team_id)
                    .neq("users_id", users_id)
                    .limit(1)
                    .single();

                if (otherMembersError || !otherMembers) {
                    return NextResponse.json(
                        { success: false, error: "Cannot find another member to transfer leadership" },
                        { status: 400 }
                    );
                }

                // Transfer leadership
                const { error: leadershipError } = await supabaseAdmin
                    .from(db.tables.TEAMS_TABLE)
                    .update({ leader_id: otherMembers.users_id })
                    .eq("team_id", team_id);

                if (leadershipError) {
                    throw new Error("Failed to transfer leadership");
                }
            } else {
                // If leader is the only member, delete the team
                const { error: deleteTeamError } = await supabaseAdmin
                    .from(db.tables.TEAMS_TABLE)
                    .delete()
                    .eq("team_id", team_id);

                if (deleteTeamError) {
                    throw new Error("Failed to delete team");
                }

                // Remove membership (this should cascade delete, but let's be explicit)
                await supabaseAdmin
                    .from(db.tables.TEAMS_USERS_TABLE)
                    .delete()
                    .eq("team_id", team_id)
                    .eq("users_id", users_id);

                return NextResponse.json({
                    success: true,
                    data: {
                        message: "Team deleted successfully as you were the only member"
                    }
                });
            }
        }

        // Remove user from team
        const { error: leaveError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .delete()
            .eq("team_id", team_id)
            .eq("users_id", users_id);

        if (leaveError) {
            throw new Error("Failed to leave team");
        }

        // Update team member count
        const { error: updateError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .update({ total_members: team.total_members - 1 })
            .eq("team_id", team_id);

        if (updateError) {
            console.error("Failed to update team member count:", updateError);
            // This is not critical, so we won't rollback
        }

        return NextResponse.json({
            success: true,
            data: {
                message: `Successfully left ${team.team_name}`
            }
        });

    } catch (error) {
        console.error("Leave team API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
