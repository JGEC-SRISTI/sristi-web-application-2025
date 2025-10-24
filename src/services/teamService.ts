import { supabase } from "@/lib/supabase/client"
import { db } from "@/constatnts/db-details"

const getTeamQuery = supabase
  .from(db.tables.TEAMS_USERS_TABLE)
  .select(`
    team_id,
    team_role,
    teams(
      team_name,
      access_code,
      total_members,
      leader_id,
      user:saved_user_data!leader_id(
      first_name,
      last_name
      )
    )
    `)
    

export type TeamMembership = {
  team_id: string;
  team_role: string;
  teams: {
    team_name: string;
    access_code: string;
    total_members: number; 
    leader_id: string;
    user:{
      first_name: string;
      last_name: string;
    }|null;
  } | null;
}

function isTeamMembershipData(data: unknown): data is TeamMembership[] {
  // First, check if it's even an array
  if (!Array.isArray(data)) {
    return false;
  }
  
  // An empty array is valid
  if (data.length === 0) {
    return true;
  }

  // Check the first item in the array to see if it has the right shape
  const firstItem = data[0];
  return (
    firstItem &&
    typeof firstItem.team_id === 'string' &&
    typeof firstItem.team_role === 'string' &&
    // Check that 'teams' is an object (or null) and NOT an array
    (firstItem.teams === null || 
      (typeof firstItem.teams === 'object' && !Array.isArray(firstItem.teams)))
      &&(
        firstItem.teams.user ===null ||(
          typeof firstItem.teams.user==="object" && !Array.isArray(firstItem.teams.user) &&
          typeof firstItem.teams.user.first_name === 'string' &&
          typeof firstItem.teams.user.last_name === 'string'
        )
      )
  );
}

export async function getTeamDetails(userId: string): Promise<TeamMembership[]> {
  
  const { data, error } = await getTeamQuery.eq("users_id", userId);
  
  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error(`Failed to fetch team details: ${error.message}`);
  }

  if (isTeamMembershipData(data)) {
    
    return data;
  }

 
  console.error("Critical: Supabase data shape mismatch.", data);
  throw new Error("Failed to parse team data. Please check the 'teamService'.");
} 