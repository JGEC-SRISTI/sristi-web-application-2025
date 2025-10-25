import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;
        console.log('=== TEAM MEMBERSHIP DEBUG ===');
        console.log('Team ID:', teamId);

        // Get team info
        const { data: team, error: teamError } = await supabase
            .from(db.tables.TEAMS_TABLE)
            .select('team_id, team_name, total_members, leader_id')
            .eq('team_id', teamId)
            .single();

        if (teamError) {
            return NextResponse.json({
                success: false,
                error: `Team error: ${teamError.message}`
            });
        }

        console.log('Team info:', team);

        // Get team members
        const { data: members, error: membersError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('users_id, team_role, created_at')
            .eq('team_id', teamId);

        if (membersError) {
            console.error('Members error:', membersError);
        }

        console.log('Team members:', members);

        // Get user info for each member
        const memberDetails = [];
        if (members) {
            for (const member of members) {
                const { data: userData, error: userError } = await supabase
                    .from(db.tables.SAVED_USER_TABLE)
                    .select('id, email, name')
                    .eq('id', member.users_id)
                    .single();

                memberDetails.push({
                    ...member,
                    userData: userData,
                    userError: userError?.message
                });
            }
        }

        console.log('Member details:', memberDetails);

        return NextResponse.json({
            success: true,
            team: team,
            members: members,
            memberDetails: memberDetails,
            summary: {
                teamName: team?.team_name,
                totalMembers: team?.total_members,
                leaderId: team?.leader_id,
                membersInTable: members?.length || 0,
                leaders: members?.filter(m => m.team_role === 'leader').length || 0
            }
        });

    } catch (error) {
        console.error('Debug error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
