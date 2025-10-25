import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        console.log('Team registration request:', body);
        
        const { team_id, event_id, user_id } = body;

        if (!team_id || !event_id || !user_id) {
            console.error('Missing required fields:', { team_id, event_id, user_id });
            return NextResponse.json({
                success: false,
                error: "Missing required fields"
            }, { status: 400 });
        }

        // 1. Verify user is team leader
        const { data: team, error: teamError } = await supabase
            .from(db.tables.TEAMS_TABLE)
            .select('leader_id, team_name')
            .eq('team_id', team_id)
            .single();

        if (teamError || !team) {
            console.error('Team fetch error:', teamError);
            return NextResponse.json({
                success: false,
                error: "Team not found"
            }, { status: 404 });
        }

        if (team.leader_id !== user_id) {
            return NextResponse.json({
                success: false,
                error: "Only team leaders can register for events"
            }, { status: 403 });
        }

        // 2. Get all team members
        const { data: allTeamMembers, error: allMembersError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('users_id')
            .eq('team_id', team_id);

        if (allMembersError) {
            console.error('Team members fetch error:', allMembersError);
            return NextResponse.json({
                success: false,
                error: "Failed to fetch team members"
            }, { status: 500 });
        }

        if (!allTeamMembers || allTeamMembers.length === 0) {
            console.error('No team members found for team:', team_id);
            return NextResponse.json({
                success: false,
                error: "Team has no members"
            }, { status: 400 });
        }

        console.log('Found team members:', allTeamMembers.length);

        // 3. Check if team is already registered for this event
        const { data: existingTeamReg, error: teamRegError } = await supabase
            .from('teams_events_pair')
            .select('isParticipating')
            .eq('team_id', team_id)
            .eq('event_id', event_id)
            .single();

        if (teamRegError && teamRegError.code !== 'PGRST116') {
            console.error('Team registration check error:', teamRegError);
            return NextResponse.json({
                success: false,
                error: "Failed to check registration status"
            }, { status: 500 });
        }

        // 4. If already registered, handle toggle
        if (existingTeamReg) {
            if (existingTeamReg.isParticipating) {
                // Unregister team
                const { error: unregisterError } = await supabase
                    .from('teams_events_pair')
                    .update({ isParticipating: false })
                    .eq('team_id', team_id)
                    .eq('event_id', event_id);

                if (unregisterError) {
                    return NextResponse.json({
                        success: false,
                        error: "Failed to unregister team"
                    }, { status: 500 });
                }

                // Update all team members to not participating
                const memberIds = allTeamMembers.map(member => member.users_id);
                const { error: updateMembersError } = await supabase
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .update({ isParticipating: false })
                    .eq('event_id', event_id)
                    .in('user_id', memberIds);

                if (updateMembersError) {
                    console.error('Error updating member participation:', updateMembersError);
                }

                return NextResponse.json({
                    success: true,
                    message: "Team unregistered successfully",
                    action: "unregistered"
                });
            } else {
                // Re-register team
                const { error: reregisterError } = await supabase
                    .from('teams_events_pair')
                    .update({ isParticipating: true })
                    .eq('team_id', team_id)
                    .eq('event_id', event_id);

                if (reregisterError) {
                    return NextResponse.json({
                        success: false,
                        error: "Failed to re-register team"
                    }, { status: 500 });
                }
            }
        } else {
            // 5. Check for conflicts - any member already registered with another team for this event
            const memberIds = allTeamMembers.map(member => member.users_id);
            console.log('Checking conflicts for team members:', memberIds, 'event:', event_id);
            
            const { data: conflictingRegistrations, error: conflictError } = await supabase
                .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                .select('user_id')
                .eq('event_id', event_id)
                .eq('isParticipating', true)
                .in('user_id', memberIds);

            if (conflictError) {
                console.error('Conflict check error details:', {
                    error: conflictError,
                    table: db.tables.POSSIBLE_EVENTS_USERS_PAIR,
                    memberIds,
                    event_id
                });
                return NextResponse.json({
                    success: false,
                    error: "Failed to check for registration conflicts",
                    debug: conflictError.message
                }, { status: 500 });
            }

            if (conflictingRegistrations && conflictingRegistrations.length > 0) {
                const conflictingUserIds = conflictingRegistrations.map(reg => reg.user_id);
                
                return NextResponse.json({
                    success: false,
                    error: `Registration conflict: ${conflictingUserIds.length} team member(s) already registered for this event with another team`
                }, { status: 409 });
            }

            // 6. Register team for event
            const { error: insertError } = await supabase
                .from('teams_events_pair')
                .insert({
                    team_id,
                    event_id,
                    isParticipating: true
                });

            if (insertError) {
                return NextResponse.json({
                    success: false,
                    error: "Failed to register team for event"
                }, { status: 500 });
            }
        }

        // 7. Mark all team members as participating (upsert)
        const memberIds = allTeamMembers.map(member => member.users_id);
        const memberRegistrations = memberIds.map(memberId => ({
            user_id: memberId,
            event_id,
            isParticipating: true
        }));

        const { error: memberRegError } = await supabase
            .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
            .upsert(memberRegistrations, {
                onConflict: 'user_id,event_id'
            });

        if (memberRegError) {
            console.error('Error updating member registrations:', memberRegError);
            return NextResponse.json({
                success: false,
                error: "Team registered but failed to update member statuses"
            }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            message: "Team registered successfully for event",
            action: "registered"
        });

    } catch (error) {
        console.error('Team event registration error:', error);
        
        // Provide more specific error information in development
        const errorMessage = error instanceof Error ? error.message : "Internal server error";
        const isProduction = process.env.NODE_ENV === 'production';
        
        return NextResponse.json({
            success: false,
            error: isProduction ? "Internal server error" : `Debug: ${errorMessage}`,
            details: isProduction ? undefined : error
        }, { status: 500 });
    }
}