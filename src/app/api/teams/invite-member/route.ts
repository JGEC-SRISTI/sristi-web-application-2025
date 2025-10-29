import { NextRequest, NextResponse } from "next/server";
import { supabaseAdminAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, user_email, inviter_id }: {
            team_id: string;
            user_email: string;
            inviter_id: string;
        } = body;

        // Validate input
        if (!team_id || !user_email || !inviter_id) {
            return NextResponse.json(
                { success: false, error: "Team ID, user email, and inviter ID are required" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(user_email)) {
            return NextResponse.json(
                { success: false, error: "Invalid email format" },
                { status: 400 }
            );
        }

        // Verify the inviter is a member of the team
        const { data: inviterMembership, error: inviterError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("id")
            .eq("team_id", team_id)
            .eq("users_id", inviter_id)
            .single();

        if (inviterError || !inviterMembership) {
            return NextResponse.json(
                { success: false, error: "Only team members can invite others" },
                { status: 403 }
            );
        }

        // Get team details
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("team_id, team_name, access_code, maximum_members, total_members")
            .eq("team_id", team_id)
            .single();

        if (teamError || !team) {
            return NextResponse.json(
                { success: false, error: "Team not found" },
                { status: 404 }
            );
        }

        // Check if team is full
        if (team.total_members >= team.maximum_members) {
            return NextResponse.json(
                { success: false, error: "Team is full" },
                { status: 400 }
            );
        }

        // Check if user exists
        const { data: user, error: userError } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select("id, first_name, last_name")
            .eq("email", user_email)
            .single();

        if (userError || !user) {
            return NextResponse.json(
                { success: false, error: "User not found. They need to register first." },
                { status: 404 }
            );
        }

        // Check if user is already in this team
        const { data: existingMembership, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("team_id")
            .eq("team_id", team.team_id)
            .eq("users_id", user.id)
            .single();

        if (!membershipError && existingMembership) {
            return NextResponse.json(
                { success: false, error: "User is already a member of this team" },
                { status: 400 }
            );
        }

        // Get inviter details
        const { data: inviter, error: inviterDetailsError } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select("first_name, last_name")
            .eq("id", inviter_id)
            .single();

        if (inviterDetailsError || !inviter) {
            return NextResponse.json(
                { success: false, error: "Inviter not found" },
                { status: 404 }
            );
        }

        // Here you would typically send an email invitation
        // For now, we'll just return the invitation details
        const invitationData = {
            team_name: team.team_name,
            team_id: team_id,
            access_code: team.access_code,
            inviter_name: `${inviter.first_name} ${inviter.last_name}`.trim(),
            invited_user_name: `${user.first_name} ${user.last_name}`.trim(),
            invited_email: user_email
        };

        return NextResponse.json({
            success: true,
            data: {
                message: "Invitation prepared successfully",
                invitation: invitationData
            }
        });

    } catch (error) {
        console.error("Invite member API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
