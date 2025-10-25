import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;

        console.log('=== FIX TEAM MEMBERSHIP DATA ===');
        console.log('Team ID:', teamId);

        // Get team info
        const { data: team, error: teamError } = await supabase
            .from(db.tables.TEAMS_TABLE)
            .select('team_id, team_name, total_members, leader_id')
            .eq('team_id', teamId)
            .single();

        if (teamError || !team) {
            return NextResponse.json({
                success: false,
                error: "Team not found"
            }, { status: 404 });
        }

        console.log('Team:', team);

        // Check existing membership records
        const { data: existingMembers, error: membersError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('user_id, is_leader')
            .eq('team_id', teamId);

        if (membersError) {
            console.error('Error checking members:', membersError);
        }

        console.log('Existing members in table:', existingMembers?.length || 0);

        // If team has no membership records but has a leader_id, create the leader record
        if ((!existingMembers || existingMembers.length === 0) && team.leader_id) {
            console.log('Creating leader membership record...');

            const { error: insertError } = await supabase
                .from(db.tables.TEAMS_USERS_TABLE)
                .insert({
                    team_id: teamId,
                    user_id: team.leader_id,
                    is_leader: true
                });

            if (insertError) {
                console.error('Error inserting leader:', insertError);
                return NextResponse.json({
                    success: false,
                    error: `Failed to create leader membership: ${insertError.message}`
                }, { status: 500 });
            }

            console.log('✅ Leader membership record created');

            // Update team member count to 1 (at least the leader)
            if (team.total_members !== 1) {
                const { error: updateError } = await supabase
                    .from(db.tables.TEAMS_TABLE)
                    .update({ total_members: 1 })
                    .eq('team_id', teamId);

                if (updateError) {
                    console.warn('Failed to update member count:', updateError);
                }
            }

            return NextResponse.json({
                success: true,
                message: "Team membership data fixed - leader record created",
                data: {
                    teamName: team.team_name,
                    leaderId: team.leader_id,
                    previousMemberCount: team.total_members,
                    newMemberCount: 1,
                    action: "created_leader_record"
                }
            });
        }

        // If there are existing members, just return the current state
        return NextResponse.json({
            success: true,
            message: "Team membership data is already consistent",
            data: {
                teamName: team.team_name,
                memberCount: existingMembers?.length || 0,
                members: existingMembers
            }
        });

    } catch (error) {
        console.error('Fix membership error:', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : "Internal server error"
        }, { status: 500 });
    }
}
