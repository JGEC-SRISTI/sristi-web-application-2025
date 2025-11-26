import { supabaseAdmin } from "@/lib/supabase/admin";
import { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ eventId: string }> }
) {
  const { eventId } = await context.params;

  try {
    const { data: event, error: eventError } = await supabaseAdmin
      .from("events")
      .select("team_category")
      .eq("id", eventId)
      .single();

    if (eventError) throw eventError;

    const isTeamEvent = event.team_category === "team";

    // SOLO EVENT
    if (!isTeamEvent) {
      const { data, error } = await supabaseAdmin
        .from("possible_events_users_pair")
        .select(`
          earned_points,
          isParticipating,
          saved_user_data (
            username,
            first_name,
            last_name,
            college
          )
        `)
        .eq("event_id", eventId)
        .eq("isParticipating", true)
        .order("raw_field_points", { ascending: false });

      if (error) throw error;

      const leaderboard = (data || []).map((row: any, i: number) => {
        const user =
          Array.isArray(row.saved_user_data)
            ? row.saved_user_data[0]
            : row.saved_user_data;

        return {
          rank: i + 1,
          name: `${user.first_name} ${user.last_name}`,
          username: user.username,
          college: user.college,
          score: Number(row.earned_points || 0),
        };
      });

      return Response.json({ leaderboard });
    }

    // TEAM EVENT
    const { data: teamData, error: teamError } = await supabaseAdmin
      .from("teams_events_pair")
      .select(`
        earned_points,
        isParticipating,
        team_id,
        teams (
          team_name,
          leader_id,
          saved_user_data:leader_id (
            first_name,
            last_name,
            username,
            college
          )
        )
      `)
      .eq("event_id", eventId)
      .eq("isParticipating", true)
      .order("raw_field_points", { ascending: false });

    if (teamError) throw teamError;

    const leaderboard = (teamData || []).map((row: any, i: number) => {
      const team = Array.isArray(row.teams) ? row.teams[0] : row.teams;

      const leader =
        team?.saved_user_data ||
        (Array.isArray(team?.saved_user_data) ? team.saved_user_data[0] : {});

      return {
        rank: i + 1,
        name: team?.team_name || "Unknown Team",
        username: leader?.username || "N/A",
        college: leader?.college || "N/A",
        score: Number(row.earned_points || 0),
        team_id: row.team_id,
      };
    });

    return Response.json({ leaderboard });

  } catch (error: any) {
    console.error("Leaderboard fetch error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
