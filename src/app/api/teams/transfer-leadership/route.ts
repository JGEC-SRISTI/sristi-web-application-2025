import { NextRequest, NextResponse } from "next/server";
import { supabaseAdminAdmin } from "@/lib/supabase/admin";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, current_leader_id, new_leader_id }: {
            team_id: string;
            current_leader_id: string;
            new_leader_id: string;
        } = body;

        // Validate input
        if (!team_id || !current_leader_id || !new_leader_id) {
            return NextResponse.json(
                { success: false, error: "Team ID, current leader ID, and new leader ID are required" },
                { status: 400 }
            );
        }

        if (current_leader_id === new_leader_id) {
            return NextResponse.json(
                { success: false, error: "Cannot transfer leadership to the same user" },
                { status: 400 }
            );
        }

        // Verify the requester is the current team leader
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("leader_id")
            .eq("team_id", team_id)
            .single();

        if (teamError || !team) {
            return NextResponse.json(
                { success: false, error: "Team not found" },
                { status: 404 }
            );
        }

        if (team.leader_id !== current_leader_id) {
            return NextResponse.json(
                { success: false, error: "Only the current team leader can transfer leadership" },
                { status: 403 }
            );
        }

        // Verify new leader is a member of the team
        console.log("Checking membership for:", { team_id, new_leader_id }); // Debug log

        const { data: membership, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select("*")
            .eq("team_id", team_id)
            .eq("users_id", new_leader_id)
            .single();

        console.log("Membership lookup result:", { membership, membershipError }); // Debug log

        if (membershipError || !membership) {
            return NextResponse.json(
                { success: false, error: "New leader must be a member of the team" },
                { status: 400 }
            );
        }

        // Transfer leadership
        const { error: updateError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .update({ leader_id: new_leader_id })
            .eq("team_id", team_id);

        if (updateError) {
            throw new Error("Failed to transfer team leadership");
        }

        return NextResponse.json({
            success: true,
            data: {
                message: "Leadership transferred successfully",
                new_leader_id
            }
        });

    } catch (error) {
        console.error("Transfer leadership API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
