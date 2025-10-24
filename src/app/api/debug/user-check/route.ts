import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("user_id");

        if (!userId) {
            return NextResponse.json(
                { success: false, error: "user_id parameter is required" },
                { status: 400 }
            );
        }

        console.log("Debug: Looking for user with ID:", userId);

        // Try to find user by id
        const { data: userById, error: byIdError } = await supabase
            .from(db.tables.SAVED_USER_TABLE)
            .select("*")
            .eq("id", userId)
            .single();

        console.log("User lookup by ID result:", { userById, byIdError });

        // Also try to get all users to see what's in the table
        const { data: allUsers, error: allUsersError } = await supabase
            .from(db.tables.SAVED_USER_TABLE)
            .select("id, email, first_name, last_name")
            .limit(5);

        console.log("Sample users in table:", { allUsers, allUsersError });

        return NextResponse.json({
            success: true,
            data: {
                userId,
                userById,
                byIdError: byIdError?.message,
                sampleUsers: allUsers,
                allUsersError: allUsersError?.message
            }
        });

    } catch (error) {
        console.error("Debug API error:", error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : "Internal server error" },
            { status: 500 }
        );
    }
}
