import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, member_id, leader_id }: {
            team_id: string;
            member_id: string;
            leader_id: string;
        } = body;

        // Validate input
        if (!team_id || !member_id || !leader_id) {
            return NextResponse.json(
                { success: false, error: "Team ID, Member ID, and Leader ID are required" },
                { status: 400 }
            );
        }

        // Verify the requester is the team leader
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("leader_id, total_members")
            .eq("team_id", team_id)
            .single();

        if (teamError || !team) {
            return NextResponse.json(
                { success: false, error: "Team not found" },
                { status: 404 }
            );
        }

        if (team.leader_id !== leader_id) {
            return NextResponse.json(
                { success: false, error: "Only team leaders can remove members" },
                { status: 403 }
            );
        }

        // Check if team is registered for any events (prevent removal if registered)
        const { data: registrations, error: regError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('event_id')
            .eq('team_id', team_id)
            .eq('isParticipating', true);

        if (regError) {
            console.warn('Could not check team registrations:', regError);
        }

        if (registrations && registrations.length > 0) {
            return NextResponse.json({
                success: false,
                error: `Cannot remove team members. Team is registered for ${registrations.length} event(s). Unregister from all events first.`
            }, { status: 400 });
        }

        // Check if trying to remove the leader
        if (member_id === leader_id) {
            return NextResponse.json(
                { success: false, error: "Team leaders cannot remove themselves. Transfer leadership first." },
                { status: 400 }
            );
        }

        // CHECK: Prevent member removal if team is registered for any events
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
                    error: `Cannot remove team members while team is registered for events: ${eventTitles}. Please unregister from all events first.`,
                    registeredEvents: teamRegistrations.length
                },
                { status: 400 }
            );
        }

        // Check if member exists in team
        const { data: membership, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("users_id")
            .eq("team_id", team_id)
            .eq("users_id", member_id)
            .single();

        if (membershipError || !membership) {
            return NextResponse.json(
                { success: false, error: "Member not found in team" },
                { status: 404 }
            );
        }

        // Remove member from team
        const { error: deleteError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .delete()
            .eq("team_id", team_id)
            .eq("users_id", member_id);

        if (deleteError) {
            throw new Error("Failed to remove member from team");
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

        // Remove member from any team events
        const { error: eventRemovalError } = await supabaseAdmin
            .from(db.tables.USER_EVENT_PAIRS)
            .delete()
            .eq("team_id", team_id)
            .eq("user_id", member_id);

        if (eventRemovalError) {
            console.error("Failed to remove member from team events:", eventRemovalError);
            // This is not critical for the main operation
        }

        return NextResponse.json({
            success: true,
            data: {
                message: "Member removed successfully"
            }
        });

    } catch (error) {
        console.error("Remove member API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
