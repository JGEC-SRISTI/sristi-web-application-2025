import { UUID } from "uuidv7";
import { supabaseAdmin } from "../supabase/admin";
import { db } from "@/constatnts/db-details";

export interface MyTeam {
    team_id: UUID;
    team_name: string;
    total_members: number;
    maximum_members: number;
    access_code: string;
    created_at: string;
    leader_id: UUID;
    is_leader: boolean;
}

const fetchMyTeams = async ({ user_id }: { user_id: UUID }): Promise<MyTeam[]> => {
    const { data: teamMemberships, error } = await supabaseAdmin
        .from(db.tables.TEAMS_USERS_TABLE)
        .select(`
            team_id,
            teams:${db.tables.TEAMS_TABLE}(
                team_id,
                team_name,
                total_members,
                maximum_members,
                access_code,
                created_at,
                leader_id
            )
        `)
        .eq("users_id", user_id);

    if (error) {
        console.error("Error fetching teams:", error);
        throw new Error(error.message || "Failed to fetch teams");
    }

    if (!teamMemberships) {
        return [];
    }

    return teamMemberships.map((membership: any) => ({
        team_id: membership.teams.team_id,
        team_name: membership.teams.team_name,
        total_members: membership.teams.total_members,
        maximum_members: membership.teams.maximum_members,
        access_code: membership.teams.access_code,
        created_at: membership.teams.created_at,
        leader_id: membership.teams.leader_id,
        is_leader: membership.teams.leader_id === user_id
    }));
};

export { fetchMyTeams };
