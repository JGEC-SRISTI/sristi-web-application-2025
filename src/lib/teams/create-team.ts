import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "../supabase/admin";
import { uuidv7 } from "uuidv7";
import { generateTeamJoiningCode } from "./team-joining-code";

const createTeam = async (data: {
    name: string,
    maximum_members?: number,
    leader_id: string
}) => {
    const { data: team, error } = await supabaseAdmin.from(db.tables.TEAMS_TABLE).insert([{
        team_id: uuidv7(),
        team_name: data.name,
        total_members: 1,
        maximum_members: data.maximum_members,
        access_code: generateTeamJoiningCode(),
        leader_id: data.leader_id
    }]).select().single();

    if (error || !team) {
        console.error("Error creating team:", error);
        throw new Error("Team creation failed due to a server error");
    }

    return team;
}

export { createTeam };
