import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";
import { createTeam } from "@/lib/teams/create-team";
import { CreateTeamForm, TeamResponse } from "@/types/TeamTypes";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_name, maximum_members, leader_id }: CreateTeamForm & { leader_id: string } = body;

        // Validate input
        if (!team_name || !leader_id) {
            return NextResponse.json(
                { success: false, error: "Team name and leader ID are required" },
                { status: 400 }
            );
        }

        if (!maximum_members || maximum_members < 2 || maximum_members > 20) {
            return NextResponse.json(
                { success: false, error: "Maximum members must be between 2 and 20" },
                { status: 400 }
            );
        }

        // Check if user exists
        const { data: user, error: userError } = await supabaseAdmin
            .from(db.tables.SAVED_USER_TABLE)
            .select("id, first_name, last_name")
            .eq("id", leader_id)
            .single();

        if (userError || !user) {
            return NextResponse.json(
                { success: false, error: "Unable to verify user credentials" },
                { status: 400 }
            );
        }

        // Users can create multiple teams - no restriction needed

        // Create the team
        const team = await createTeam({
            name: team_name,
            maximum_members,
            leader_id
        });

        // Add leader to team members table
        const { error: memberError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .insert([{
                team_id: team.team_id,
                users_id: leader_id
            }]);

        if (memberError) {
            // If adding leader fails, clean up the team
            await supabaseAdmin
                .from(db.tables.TEAMS_TABLE)
                .delete()
                .eq("team_id", team.team_id);

            throw new Error("Failed to complete team setup");
        }

        return NextResponse.json<TeamResponse>({
            success: true,
            data: team
        });

    } catch (error) {
        console.error("Create team API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
