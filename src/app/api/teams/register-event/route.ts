import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { db } from '@/constatnts/db-details';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { team_id, event_id, user_id } = body;

        console.log('Team registration request:', { team_id, event_id, user_id });

        if (!team_id || !event_id || !user_id) {
            return NextResponse.json({
                success: false,
                error: "Missing required fields: team_id, event_id, user_id"
            }, { status: 400 });
        }


        // Verify user is team leader
        const { data: teamData, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('is_leader')
            .eq('team_id', team_id)
            .eq('user_id', user_id)
            .single();

        if (teamError || !teamData) {
            return NextResponse.json({
                success: false,
                error: `User is not a member of this team: ${teamError?.message || 'No team data found'}`
            }, { status: 403 });
        }

        if (!teamData.is_leader) {
            return NextResponse.json({
                success: false,
                error: "Only team leaders can register for events"
            }, { status: 403 });
        }

        // Check if team is already registered for this event
        const { data: existingRegistration, error: checkError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('*')
            .eq('team_id', team_id)
            .eq('event_id', event_id)
            .single();

        if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "not found"
            return NextResponse.json({
                success: false,
                error: `Database error checking existing registration: ${checkError.message}`
            }, { status: 500 });
        }

        // Fetch team members for duplicate checks and member participation updates
        const { data: teamMembers, error: membersError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('users_id')
            .eq('team_id', team_id);

        if (membersError) {
            console.error('Error fetching team members:', membersError);
        }

        if (existingRegistration) {
            // Toggle registration status
            const newStatus = !existingRegistration.isParticipating;

            const { error: updateError } = await supabaseAdmin
                .from(db.tables.TEAMS_EVENTS_PAIR)
                .update({ isParticipating: newStatus })
                .eq('team_id', team_id)
                .eq('event_id', event_id);

            if (updateError) {
                return NextResponse.json({
                    success: false,
                    error: `Failed to update registration status: ${updateError.message}`
                }, { status: 500 });
            }

            // Also update all team members' participation status to match team
            if (teamMembers && teamMembers.length > 0) {
                const memberIds = teamMembers.map((m: any) => m.users_id);

                if (newStatus) {
                    // Before adding, check if any member is already registered for this event (conflict)
                    const { data: existingUserRegs, error: userRegsError } = await supabaseAdmin
                        .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                        .select('user_id, isParticipating')
                        .eq('event_id', event_id)
                        .eq('isParticipating', true)
                        .in('user_id', memberIds);

                    if (userRegsError) {
                        console.error('Error checking existing user registrations:', userRegsError);
                    }

                    const conflicting = existingUserRegs || [];
                    if (conflicting.length > 0) {
                        // Prevent registration if any member already has a registration (through another team)
                        const conflictingUserIds = [...new Set(conflicting.map((c: any) => c.user_id))];
                        const { data: conflictingUsers } = await supabaseAdmin
                            .from(db.tables.SAVED_USER_TABLE)
                            .select('id, first_name, last_name')
                            .in('id', conflictingUserIds);

                        const names = conflictingUsers?.map((u: any) => `${u.first_name} ${u.last_name}`).join(', ') || 'Some members';

                        return NextResponse.json({
                            success: false,
                            error: `Cannot register team: ${names} are already registered for this event through another registration. Each user may only register once for an event.`
                        }, { status: 400 });
                    }

                    // Upsert member participation
                    const memberParticipationData = memberIds.map((id: string) => ({ user_id: id, event_id, isParticipating: true }));
                    const { error: participationError } = await supabaseAdmin
                        .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                        .upsert(memberParticipationData, { onConflict: 'user_id,event_id', ignoreDuplicates: false });

                    if (participationError) console.error('Failed to update member participation:', participationError);
                } else {
                    // Unregister members from event
                    const { error: removeError } = await supabaseAdmin
                        .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                        .delete()
                        .eq('event_id', event_id)
                        .in('user_id', memberIds);

                    if (removeError) console.error('Failed to remove member participation:', removeError);
                }
            }

            return NextResponse.json({
                success: true,
                message: newStatus ? "Team successfully registered for event" : "Team successfully unregistered from event",
                isRegistered: newStatus
            });
        } else {
            // Create new registration
            const { error: insertError } = await supabaseAdmin
                .from(db.tables.TEAMS_EVENTS_PAIR)
                .insert({ team_id, event_id, isParticipating: true });

            if (insertError) {
                return NextResponse.json({
                    success: false,
                    error: `Failed to register team for event: ${insertError.message}`
                }, { status: 500 });
            }
            // Add all team members as participating (after conflict check)
            if (teamMembers && teamMembers.length > 0) {
                const memberIds = teamMembers.map((m: any) => m.users_id);

                // Check for conflicts: any member already registered individually?
                const { data: existingUserRegs, error: userRegsError } = await supabaseAdmin
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .select('user_id, isParticipating')
                    .eq('event_id', event_id)
                    .eq('isParticipating', true)
                    .in('user_id', memberIds);

                if (userRegsError) console.error('Error checking existing user registrations:', userRegsError);

                const conflicting = existingUserRegs || [];
                if (conflicting.length > 0) {
                    const conflictingUserIds = [...new Set(conflicting.map((c: any) => c.user_id))];
                    const { data: conflictingUsers } = await supabaseAdmin
                        .from(db.tables.SAVED_USER_TABLE)
                        .select('id, first_name, last_name')
                        .in('id', conflictingUserIds);

                    const names = conflictingUsers?.map((u: any) => `${u.first_name} ${u.last_name}`).join(', ') || 'Some members';

                    // Rollback team registration
                    await supabaseAdmin.from(db.tables.TEAMS_EVENTS_PAIR).delete().eq('team_id', team_id).eq('event_id', event_id);

                    return NextResponse.json({
                        success: false,
                        error: `Cannot register team: ${names} are already registered for this event through another registration. Each user may only register once for an event.`
                    }, { status: 400 });
                }

                const memberParticipationData = memberIds.map((id: string) => ({ user_id: id, event_id, isParticipating: true }));
                const { error: participationError } = await supabaseAdmin
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .upsert(memberParticipationData, { onConflict: 'user_id,event_id', ignoreDuplicates: false });

                if (participationError) console.error('Failed to add member participation:', participationError);
            }

            return NextResponse.json({ success: true, message: 'Team successfully registered for event', isRegistered: true });
        }

    } catch (error) {
        console.error('Team registration error:', error);
        return NextResponse.json({
            success: false,
            error: `Registration error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}
