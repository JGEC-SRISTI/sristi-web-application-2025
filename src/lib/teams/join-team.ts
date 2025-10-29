import { UUID } from "uuidv7"
import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "../supabase/admin";

const joinTeam = async ({ users_id, joining_code }: {
    users_id: string,
    joining_code: string
}) => {

    const { data: team, error } = await
        supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select("team_id, total_members, maximum_members")
            .eq("access_code", joining_code)
            .single();

    if (error) {
        throw new Error("Invalid joining code");
    }

    const { data: teamUser, error: userError } = await supabaseAdmin.from(db.tables.TEAMS_USERS_TABLE).insert([{
        team_id: team.team_id as UUID,
        users_id: users_id,
    }]).select().single();

    if (userError || !teamUser) {
        console.error("Error joining team:", userError);
        throw new Error(userError?.message || "Failed to join team");
    }

    return teamUser;
}

export { joinTeam };
