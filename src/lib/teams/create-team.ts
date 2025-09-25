import { db } from "@/constatnts/db-details";
import { supabase } from "../supabase/client";
import { uuidv7 } from "uuidv7";
import { generateTeamJoiningCode } from "./team-joining-code";

const createTeam = async (data: {
    name: string,
    maximum_members?: number,
    leader_id: string
}) => {
    const { data: team, error } = await supabase.from(db.tables.TEAMS_TABLE).insert([{
        team_id: uuidv7(),
        team_name: data.name,
        total_members: 1,
        maximum_members: data.maximum_members,
        joining_code: generateTeamJoiningCode(),
        leader_id: data.leader_id
    }]).select().single();

    console.log(team);
    if (error || !team) {
        console.error("Error creating team:", error);
        throw new Error(error?.message || "Failed to create team");
    }

    return team;
}

export { createTeam };
