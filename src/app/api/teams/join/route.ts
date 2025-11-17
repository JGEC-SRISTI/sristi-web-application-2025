import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";
import { JoinTeamForm, TeamResponse } from "@/types/TeamTypes";
import { isValidJoiningCodeFormat, normalizeJoiningCode } from "@/lib/teams/team-joining-code";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { joining_code, users_id }: JoinTeamForm & { users_id: string } = body;

        // Validate input
        if (!joining_code || !users_id) {
            return NextResponse.json(
                { success: false, error: "Joining code and user ID are required" },
                { status: 400 }
            );
        }

        console.log("Join team API - users_id received:", users_id); // Debug log

        const normalizedCode = normalizeJoiningCode(joining_code);

        if (!isValidJoiningCodeFormat(normalizedCode)) {
            return NextResponse.json(
                { success: false, error: "Invalid joining code format" },
                { status: 400 }
            );
        }

        // Check if user exists
        const { data: user, error: userError } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select("id, first_name, last_name, email")
            .eq("id", users_id)
            .single();

        if (userError || !user) {
            console.error("User lookup failed:", { users_id, userError });
            return NextResponse.json(
                { success: false, error: "User not found. Please ensure you are registered and logged in correctly." },
                { status: 400 }
            );
        }

        // Find team by joining code
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("team_id, team_name, total_members, maximum_members, leader_id")
            .eq("access_code", normalizedCode)
            .single();

        if (teamError || !team) {
            return NextResponse.json(
                { success: false, error: "Invalid joining code" },
                { status: 400 }
            );
        }

        // Check if team is full
        if (team.total_members >= team.maximum_members) {
            return NextResponse.json(
                { success: false, error: "Team is full" },
                { status: 400 }
            );
        }

        // Check if user is already in this team
        const { data: existingMembership, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("team_id")
            .eq("team_id", team.team_id)
            .eq("users_id", users_id)
            .single();

        if (existingMembership) {
            return NextResponse.json(
                { success: false, error: "You are already a member of this team" },
                { status: 400 }
            );
        }

        // Add user to team
        const { data: membership, error: joinError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .insert([{
                team_id: team.team_id,
                users_id: users_id
            }])
            .select()
            .single();

        if (joinError || !membership) {
            throw new Error("Failed to join team");
        }

        // Update team member count
        const { error: updateError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .update({ total_members: team.total_members + 1 })
            .eq("team_id", team.team_id);

        if (updateError) {
            // Rollback membership if update fails
            await supabaseAdmin
                .from(db.tables.TEAMS_USERS_TABLE)
                .delete()
                .eq("team_id", team.team_id)
                .eq("users_id", users_id);

            throw new Error("Failed to update team member count");
        }

        // AUTO-REGISTER NEW MEMBER FOR TEAM EVENTS
        // Get all events the team is registered for
        const { data: teamEvents, error: teamEventsError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('event_id')
            .eq('team_id', team.team_id)
            .eq('isParticipating', true);

        let autoRegisteredEvents: string[] = [];
        let blockedEvents: string[] = [];

        if (teamEvents && teamEvents.length > 0) {
            const eventIds = teamEvents.map(te => te.event_id);

            // Check if user is already registered for any of these events
            const { data: existingRegistrations, error: existingRegError } = await supabaseAdmin
                .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                .select('event_id, isParticipating')
                .eq('user_id', users_id)
                .in('event_id', eventIds)
                .eq('isParticipating', true);

            if (existingRegError) {
                console.error('Error checking existing registrations:', existingRegError);
            }

            const existingEventIds = new Set(existingRegistrations?.map(r => r.event_id) || []);

            // Filter events: only register for events user is NOT already registered for
            const eventsToRegister = eventIds.filter(eventId => !existingEventIds.has(eventId));
            const alreadyRegistered = eventIds.filter(eventId => existingEventIds.has(eventId));

            if (alreadyRegistered.length > 0) {
                // User is already registered for some events - this is a conflict
                // Get event details for better error message
                const { data: conflictEvents } = await supabaseAdmin
                    .from(db.tables.EVENT_TABLE)
                    .select('id, title')
                    .in('id', alreadyRegistered);

                blockedEvents = conflictEvents?.map(e => e.title) || [];
            }

            // If user is already registered for ALL team events, block the join
            if (eventsToRegister.length === 0 && alreadyRegistered.length > 0) {
                // Rollback the membership
                await supabaseAdmin
                    .from(db.tables.TEAMS_USERS_TABLE)
                    .delete()
                    .eq("team_id", team.team_id)
                    .eq("users_id", users_id);

                // Rollback member count
                await supabaseAdmin
                    .from(db.tables.TEAMS_TABLE)
                    .update({ total_members: team.total_members })
                    .eq("team_id", team.team_id);

                return NextResponse.json({
                    success: false,
                    error: `Cannot join team: You are already registered for the following event(s) that this team is participating in: ${blockedEvents.join(', ')}. Each member can only register for an event once.`
                }, { status: 400 });
            }

            // Register user for events they're not already in
            if (eventsToRegister.length > 0) {
                const registrationData = eventsToRegister.map(eventId => ({
                    user_id: users_id,
                    event_id: eventId,
                    isParticipating: true
                }));

                const { error: regError } = await supabaseAdmin
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .upsert(registrationData, {
                        onConflict: 'user_id,event_id',
                        ignoreDuplicates: false
                    });

                if (regError) {
                    console.error('Failed to auto-register for team events:', regError);
                    // Don't block join, but log the error
                } else {
                    // Get event titles for success message
                    const { data: registeredEvents } = await supabaseAdmin
                        .from(db.tables.EVENT_TABLE)
                        .select('id, title')
                        .in('id', eventsToRegister);

                    autoRegisteredEvents = registeredEvents?.map(e => e.title) || [];
                }
            }
        }

        const message = autoRegisteredEvents.length > 0
            ? `Successfully joined ${team.team_name}. You have been automatically registered for ${autoRegisteredEvents.length} team event(s): ${autoRegisteredEvents.join(', ')}.`
            : `Successfully joined ${team.team_name}`;

        return NextResponse.json({
            success: true,
            data: {
                team_id: team.team_id,
                team_name: team.team_name,
                message,
                auto_registered_events: autoRegisteredEvents,
                blocked_events: blockedEvents
            }
        });

    } catch (error) {
        console.error("Join team API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
