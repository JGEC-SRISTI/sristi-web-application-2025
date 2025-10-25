import { NextRequest, NextResponse } from "next/server";
import { fetchMyTeams } from "@/lib/teams/my-teams";
import { TeamsResponse } from "@/types/TeamTypes";

export async function GET(request: NextRequest) {
    try {
        // Try to get user_id from query params (for backward compatibility)
        const { searchParams } = new URL(request.url);
        const users_id = searchParams.get("users_id");

        if (!users_id) {
            return NextResponse.json(
                { success: false, error: "User ID is required" },
                { status: 400 }
            );
        }

        const teams = await fetchMyTeams({ user_id: users_id as any });

        return NextResponse.json({
            success: true,
            data: teams
        });

    } catch (error) {
        console.error("Get teams API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
