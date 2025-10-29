import { supabaseAdmin } from "../supabase/admin";
import { db } from "@/constatnts/db-details";

const isInTeam = async ({ users_id, team_id }: { users_id: string, team_id: string }) => {
    const { data, error } = await supabaseAdmin.from(db.tables.TEAMS_USERS_TABLE).select("*").eq("users_id", users_id).eq("team_id", team_id).single();

    if (error) {
        if (error.code === 'PGRST116') { // No rows found
            return false;
        }
        console.error("Error checking team membership:", error);
        throw new Error(error.message || "Failed to check team membership");
    }

    return !!data;

}

export { isInTeam }
