import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "../supabase/admin";

const validateTeamId = async ({ team_id }: { team_id: string }) => {
    const { data, error } = await supabaseAdmin
        .from(db.tables.TEAMS_TABLE)
        .select('team_id')
        .eq('team_id', team_id)
        .single();

    if (error || !data) {
        return false;
    }

    return true;
}

export { validateTeamId };
