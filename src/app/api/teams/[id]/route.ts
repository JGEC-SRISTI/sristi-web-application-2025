import { NextRequest, NextResponse } from "next/server";
import { supabaseAdminAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";
import { TeamWithDetails, TeamMember, TeamResponse } from "@/types/TeamTypes";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: team_id } = await params;
        const { searchParams } = new URL(request.url);
        const user_id = searchParams.get("user_id");

        if (!team_id) {
            return NextResponse.json(
                { success: false, error: "Team ID is required" },
                { status: 400 }
            );
        }

        // Get team details
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("*")
            .eq("team_id", team_id)
            .single();

        if (teamError || !team) {
            console.error("Team not found:", teamError);
            return NextResponse.json(
                { success: false, error: "Team not found" },
                { status: 404 }
            );
        }

        // Fetch team memberships
        const { data: memberships, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("*")
            .eq("team_id", team_id);

        if (membershipError) {
            console.error("Error fetching team members:", membershipError);
            return NextResponse.json(
                { success: false, error: "Failed to fetch team members" },
                { status: 500 }
            );
        }

        // Get user details for all members
        const userIds = (memberships || []).map(m => m.users_id);
        let users: any[] = [];

        if (userIds.length > 0) {
            const { data: userData, error: usersError } = await supabaseAdmin
                .from(db.tables.SAVED_USER_TABLE)
                .select("id, first_name, last_name, email, mobile_no")
                .in("id", userIds);

            if (usersError) {
                console.error("Error fetching user details:", usersError);
            } else {
                users = userData || [];
            }
        }

        // Format team members data
        const teamMembers: TeamMember[] = (memberships || []).map((member: any) => {
            const userInfo = (users || []).find(u => u.id === member.users_id);
            return {
                id: member.users_id, // Use users_id as the id since TEAMS_USERS_TABLE might not have an id field
                users_id: member.users_id,
                team_id: member.team_id,
                joined_at: member.created_at || new Date().toISOString(), // Fallback if created_at doesn't exist
                role: member.users_id === team.leader_id ? "leader" : "member",
                user: {
                    id: userInfo?.id || member.users_id,
                    name: userInfo ? `${userInfo.first_name} ${userInfo.last_name}`.trim() : "Unknown User",
                    email: userInfo?.email || "",
                    mobile_no: userInfo?.mobile_no || ""
                }
            };
        });

        // Fetch registered events for the team
        const { data: registeredEvents, error: eventsError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select(`
                event_id,
                isParticipating,
                created_at,
                events:event_id (
                    id,
                    title,
                    team_category,
                    cost,
                    team_size,
                    date,
                    time
                )
            `)
            .eq("team_id", team_id)
            .eq("isParticipating", true);

        if (eventsError) {
            console.error("Error fetching team events:", eventsError);
        }

        // Format registered events
        const events_registered = (registeredEvents || []).map((registration: any) => ({
            id: registration.event_id,
            team_id: team_id,
            event_id: registration.event_id,
            registered_at: registration.created_at,
            payment_status: "pending", // You might want to fetch this from another table
            event: registration.events
        }));

        // Create team with details
        const teamWithDetails: TeamWithDetails = {
            ...team,
            is_leader: user_id ? team.leader_id.toString() === user_id : false,
            is_full: team.total_members >= team.maximum_members,
            members: teamMembers,
            events_registered: events_registered
        };

        return NextResponse.json({
            success: true,
            data: {
                team: teamWithDetails,
                members: teamMembers
            }
        });

    } catch (error) {
        console.error("Get team details API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
