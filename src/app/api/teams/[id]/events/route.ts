import { NextRequest, NextResponse } from "next/server";
import { db } from "@/constatnts/db-details";

import { supabaseAdmin } from "@/lib/supabase/admin";

// Enhanced UUID validation for all UUID versions
function isValidUUID(uuid: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
}

/**
 * GET /api/teams/[id]/events
 * Retrieves all events with team eligibility information
 *
 * BUSINESS LOGIC:
 * - Team leader can see ALL events where event.team_size == team.maximum_members
 * - Registration is only allowed when:
 *   1. team.total_members == team.maximum_members (team is full)
 *   2. team.total_members == event.team_size (size matches)
 *   3. team.maximum_members == event.team_size (capacity matches)
 *
 * Database Schema Used:
 * - teams: team_id (PK), team_name, total_members, maximum_members, leader_id
 * - events: id (PK), title, description, team_category, team_size, date, time, cost
 * - teams_events_pair: team_id, event_id, isParticipating, created_at
 */
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;

        console.log('=== TEAM EVENTS API REQUEST ===');
        console.log('Team ID:', teamId);

        // Validation
        if (!teamId || !isValidUUID(teamId)) {
            return NextResponse.json({
                success: false,
                error: "Valid team ID required"
            }, { status: 400 });
        }

        // Database client is imported and configured

        // STEP 1: Get team information
        console.log('Step 1: Fetching team info...');
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select(`
                team_id,
                team_name,
                total_members,
                maximum_members,
                leader_id,
                created_at
            `)
            .eq('team_id', teamId)
            .single();

        if (teamError) {
            console.error('Team fetch error:', teamError);
            return NextResponse.json({
                success: false,
                error: teamError.code === 'PGRST116' ? "Team not found" : teamError.message
            }, { status: teamError.code === 'PGRST116' ? 404 : 500 });
        }

        console.log('Team found:', {
            name: team.team_name,
            members: team.total_members,
            maxMembers: team.maximum_members
        });

        // STEP 2: Get all team events that match the team's maximum capacity
        console.log('Step 2: Fetching team events...');
        const { data: events, error: eventsError } = await supabaseAdmin
            .from(db.tables.EVENT_TABLE)
            .select('*')
            .eq("team_category", "team")
            .eq("team_size", team.maximum_members)
            .order('created_at', { ascending: false });

        if (eventsError) {
            console.error('Events fetch error:', eventsError);
            console.error('Error details:', JSON.stringify(eventsError, null, 2));
            return NextResponse.json({
                success: false,
                error: `Failed to fetch events: ${eventsError.message}`,
                errorDetails: eventsError
            }, { status: 500 });
        }

        console.log(`Events fetched: ${events?.length || 0} total events`);
        if (events && events.length > 0) {
            console.log('First event sample:', JSON.stringify(events[0], null, 2));
        }

        // STEP 3: Get team registrations
        console.log('Step 3: Fetching team registrations...');
        const { data: registrations, error: regError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select(`
                event_id,
                isParticipating,
                created_at
            `)
            .eq('team_id', teamId);

        if (regError) {
            console.warn('Registration fetch error (continuing):', regError);
        }

        const teamRegistrations = registrations || [];
        console.log(`Team registrations: ${teamRegistrations.length} found`);

        // STEP 4: Process events with eligibility
        console.log('Step 4: Processing events with eligibility...');
        const processedEvents = (events || []).map(event => {
            const registration = teamRegistrations.find(reg => reg.event_id === event.id);

            // Eligibility calculations
            const requiredMembers = event.team_size || 1;
            const currentMembers = team.total_members || 0;
            const maxMembers = team.maximum_members || 0;

            // CRITICAL CHECKS:
            // 1. Team must be completely filled (total_members == maximum_members)
            // 2. Team size must match event requirement exactly
            const isTeamFull = currentMembers === maxMembers;
            const matchesEventSize = currentMembers === requiredMembers && maxMembers === requiredMembers;
            const supportsTeams = event.team_category === 'team';
            const canRegister = isTeamFull && matchesEventSize && supportsTeams;

            let eligibilityReason = '';
            if (!supportsTeams) {
                eligibilityReason = `Event type '${event.team_category}' - teams not supported`;
            } else if (!isTeamFull) {
                eligibilityReason = `Team not full: ${currentMembers}/${maxMembers} members. Add ${maxMembers - currentMembers} more member(s)`;
            } else if (!matchesEventSize) {
                if (currentMembers !== requiredMembers) {
                    eligibilityReason = `Team size (${currentMembers}) doesn't match event requirement (${requiredMembers})`;
                } else if (maxMembers !== requiredMembers) {
                    eligibilityReason = `Team capacity (${maxMembers}) doesn't match event requirement (${requiredMembers})`;
                }
            } else {
                eligibilityReason = 'Team meets all requirements';
            }

            return {
                // Event data
                id: event.id,
                title: event.title,
                description: event.description,
                date: event.date,
                time: event.time,
                team_size: event.team_size,
                team_category: event.team_category,
                event_lead: event.event_lead,
                event_lead_contact: event.event_lead_contact,
                cost: event.cost,
                event_category: event.event_category,

                // Registration status
                is_registered: registration ? Boolean(registration.isParticipating) : false,
                registeredAt: registration?.created_at || null,

                // Team eligibility
                team_eligibility: {
                    current_members: currentMembers,
                    maximum_members: maxMembers,
                    required_members: requiredMembers,
                    is_team_full: isTeamFull,
                    matches_event_size: matchesEventSize,
                    supports_teams: supportsTeams,
                    can_register: canRegister,
                    eligibility_reason: eligibilityReason,
                    team_name: team.team_name
                }
            };
        });

        // STEP 5: Filter and return results - ONLY team events
        const teamEvents = processedEvents.filter(event => event.team_category === 'team');

        console.log('Results:', {
            totalEvents: processedEvents.length,
            teamEvents: teamEvents.length,
            eligibleEvents: teamEvents.filter(e => e.team_eligibility.can_register).length,
            registeredEvents: teamEvents.filter(e => e.is_registered).length
        });

        console.log('=== API REQUEST COMPLETE ===');

        return NextResponse.json({
            success: true,
            data: teamEvents, // Return only team events
            meta: {
                team: {
                    id: team.team_id,
                    name: team.team_name,
                    members: team.total_members,
                    maxMembers: team.maximum_members
                },
                stats: {
                    totalEvents: processedEvents.length,
                    teamEvents: teamEvents.length,
                    eligibleEvents: processedEvents.filter(e => e.team_eligibility.can_register).length,
                    registeredEvents: processedEvents.filter(e => e.is_registered).length
                }
            }
        });

    } catch (error) {
        console.error('=== API ERROR ===', error);
        return NextResponse.json({
            success: false,
            error: `Server error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}

/**
 * POST /api/teams/[id]/events
 * Registers/unregisters a team for an event
 *
 * VALIDATION CHECKS:
 * 1. User must be team leader
 * 2. Event must support team registration
 * 3. Team must be full (total_members == maximum_members)
 * 4. Team size must match event requirement exactly
 * 5. No team member can already be registered for this event through another team
 */
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;
        const body = await request.json();
        const { event_id, user_id, action = 'toggle' } = body;

        console.log('=== TEAM REGISTRATION REQUEST ===');
        console.log('Team ID:', teamId);
        console.log('Event ID:', event_id);
        console.log('User ID:', user_id);
        console.log('Action:', action);

        // Validation
        if (!teamId || !event_id || !user_id) {
            return NextResponse.json({
                success: false,
                error: "Missing required fields: team_id, event_id, user_id"
            }, { status: 400 });
        }

        if (!isValidUUID(teamId) || !isValidUUID(event_id) || !isValidUUID(user_id)) {
            return NextResponse.json({
                success: false,
                error: "Invalid UUID format"
            }, { status: 400 });
        }

        // STEP 1: Verify team exists and get info
        const { data: team, error: teamError } = await supabaseAdmin
            .from(db.tables.TEAMS_TABLE)
            .select('team_id, team_name, total_members, maximum_members, leader_id')
            .eq('team_id', teamId)
            .single();

        if (teamError || !team) {
            return NextResponse.json({
                success: false,
                error: "Team not found"
            }, { status: 404 });
        }

        // STEP 2: Verify user is team member and check leadership
        // Check if user is in teams_users_pair table
        const { data: membership, error: membershipError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('team_role, users_id')
            .eq('team_id', teamId)
            .eq('users_id', user_id)
            .single();

        // Check if user is the team leader (either in teams_users_pair or teams.leader_id)
        const isTeamLeaderById = team.leader_id === user_id;
        const isTeamLeaderByMembership = membership && membership.team_role === 'leader';
        const isTeamLeader = isTeamLeaderById || isTeamLeaderByMembership;

        // User must be either in the membership table or be the designated leader
        if (!membership && !isTeamLeaderById) {
            return NextResponse.json({
                success: false,
                error: "User is not a member of this team"
            }, { status: 403 });
        }

        if (!isTeamLeader) {
            return NextResponse.json({
                success: false,
                error: "Only team leaders can register teams for events"
            }, { status: 403 });
        }

        console.log('Leadership verification:', {
            userId: user_id,
            teamLeaderId: team.leader_id,
            isLeaderById: isTeamLeaderById,
            isLeaderByMembership: isTeamLeaderByMembership,
            finalIsLeader: isTeamLeader
        });

        // STEP 3: Verify event exists and get requirements
        const { data: event, error: eventError } = await supabaseAdmin
            .from(db.tables.EVENT_TABLE)
            .select('id, title, team_category, team_size, cost')
            .eq('id', event_id)
            .single();

        if (eventError || !event) {
            return NextResponse.json({
                success: false,
                error: "Event not found"
            }, { status: 404 });
        }

        // STEP 4: Check eligibility
        if (event.team_category !== 'team') {
            return NextResponse.json({
                success: false,
                error: `Event "${event.title}" does not support team registration`
            }, { status: 400 });
        }

        const requiredMembers = event.team_size || 1;

        // CRITICAL: Team must be completely filled and match event requirements
        // 1. Team must have maximum_members == total_members (team is full)
        // 2. Team size must match event.team_size exactly
        if (team.total_members !== team.maximum_members) {
            return NextResponse.json({
                success: false,
                error: `Team must be full to register. Current members: ${team.total_members}, Maximum: ${team.maximum_members}. Please add ${team.maximum_members - team.total_members} more member(s).`
            }, { status: 400 });
        }

        if (team.total_members !== requiredMembers) {
            return NextResponse.json({
                success: false,
                error: `Team size must be exactly ${requiredMembers} members for "${event.title}". Your team has ${team.total_members} members. Maximum allowed: ${team.maximum_members}.`
            }, { status: 400 });
        }

        if (team.maximum_members !== requiredMembers) {
            return NextResponse.json({
                success: false,
                error: `Team's maximum capacity (${team.maximum_members}) doesn't match event requirement (${requiredMembers} members). Please create a new team with maximum ${requiredMembers} members.`
            }, { status: 400 });
        }

        // Get all team members first for duplicate check
        const { data: teamMembers, error: membersError } = await supabaseAdmin
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('users_id')
            .eq('team_id', teamId);

        if (membersError) {
            console.error('Error fetching team members:', membersError);
            return NextResponse.json({
                success: false,
                error: `Failed to fetch team members: ${membersError.message}`
            }, { status: 500 });
        }

        // STEP 4.5: Check if any team member is already registered for this event through another team
        try {
            if (teamMembers && teamMembers.length > 0) {
                const memberIds = teamMembers.map(m => m.users_id);

                // Check if any member already has a registration for this event
                const { data: existingUserRegs, error: userRegsError } = await supabaseAdmin
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .select('user_id, isParticipating')
                    .eq('event_id', event_id)
                    .eq('isParticipating', true)
                    .in('user_id', memberIds);

                if (userRegsError) {
                    console.error('Error checking user registrations:', userRegsError);
                    // Continue - don't block registration on this check
                } else if (existingUserRegs && existingUserRegs.length > 0) {
                    // Check if these users are registered through a DIFFERENT team
                    const registeredUserIds = existingUserRegs.map(reg => reg.user_id);

                    // Get team registrations for this event
                    const { data: otherTeamRegs, error: otherTeamError } = await supabaseAdmin
                        .from(db.tables.TEAMS_EVENTS_PAIR)
                        .select('team_id, isParticipating')
                        .eq('event_id', event_id)
                        .eq('isParticipating', true)
                        .neq('team_id', teamId); // Exclude current team

                    if (otherTeamError) {
                        console.error('Error checking other team registrations:', otherTeamError);
                        // Continue - don't block registration on this check
                    } else if (otherTeamRegs && otherTeamRegs.length > 0) {
                        const otherTeamIds = otherTeamRegs.map(reg => reg.team_id);

                        // Check if any of our team members are in those other teams
                        const { data: conflictingMembers, error: conflictError } = await supabaseAdmin
                            .from(db.tables.TEAMS_USERS_TABLE)
                            .select('users_id, team_id')
                            .in('team_id', otherTeamIds)
                            .in('users_id', registeredUserIds);

                        if (conflictError) {
                            console.error('Error checking conflicting members:', conflictError);
                            // Continue - don't block registration on this check
                        } else if (conflictingMembers && conflictingMembers.length > 0) {
                            // Get user details for better error message
                            const conflictingUserIds = [...new Set(conflictingMembers.map(m => m.users_id))];
                            const { data: conflictingUsers, error: usersError } = await supabaseAdmin
                                .from(db.tables.SAVED_USER_TABLE)
                                .select('id, first_name, last_name')
                                .in('id', conflictingUserIds);

                            if (usersError) {
                                console.error('Error fetching conflicting user details:', usersError);
                                // Use generic message if we can't get user names
                                return NextResponse.json({
                                    success: false,
                                    error: `Cannot register: Some team members are already registered for "${event.title}" through another team. Each member can only register for an event once.`
                                }, { status: 400 });
                            }

                            const userNames = conflictingUsers?.map(u => `${u.first_name} ${u.last_name}`).join(', ') || 'Some team members';

                            return NextResponse.json({
                                success: false,
                                error: `Cannot register: ${userNames} ${conflictingUsers && conflictingUsers.length === 1 ? 'is' : 'are'} already registered for "${event.title}" through another team. Each member can only register for an event once.`
                            }, { status: 400 });
                        }
                    }
                }
            }
        } catch (duplicateCheckError) {
            console.error('Error in duplicate registration check:', duplicateCheckError);
            // Log but don't block registration - this is a safety check
            // The database constraints should also prevent duplicates
        }

        // STEP 5: Handle registration
        const { data: existingReg, error: checkError } = await supabaseAdmin
            .from(db.tables.TEAMS_EVENTS_PAIR)
            .select('isParticipating')
            .eq('team_id', teamId)
            .eq('event_id', event_id)
            .single();

        let isRegistered = false;
        let message = '';

        if (checkError && checkError.code !== 'PGRST116') {
            return NextResponse.json({
                success: false,
                error: `Registration check failed: ${checkError.message}`
            }, { status: 500 });
        }

        if (existingReg) {
            // Update existing registration
            const newStatus = action === 'register' ? true :
                action === 'unregister' ? false :
                    !existingReg.isParticipating;

            const { error: updateError } = await supabaseAdmin
                .from(db.tables.TEAMS_EVENTS_PAIR)
                .update({
                    isParticipating: newStatus
                })
                .eq('team_id', teamId)
                .eq('event_id', event_id);

            if (updateError) {
                return NextResponse.json({
                    success: false,
                    error: `Update failed: ${updateError.message}`
                }, { status: 500 });
            }

            // Update all team members' participation status
            if (teamMembers && teamMembers.length > 0) {
                if (newStatus) {
                    // Add/update all team members as participating
                    const memberParticipationData = teamMembers.map(member => ({
                        user_id: member.users_id,
                        event_id: event_id,
                        isParticipating: true
                    }));

                    const { error: participationError } = await supabaseAdmin
                        .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                        .upsert(memberParticipationData, {
                            onConflict: 'user_id,event_id',
                            ignoreDuplicates: false
                        });

                    if (participationError) {
                        console.error('Failed to update member participation:', participationError);
                    }
                } else {
                    // Remove all team members from participation
                    const memberIds = teamMembers.map(member => member.users_id);
                    const { error: removeError } = await supabaseAdmin
                        .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                        .delete()
                        .eq('event_id', event_id)
                        .in('user_id', memberIds);

                    if (removeError) {
                        console.error('Failed to remove member participation:', removeError);
                    }
                }
            }

            isRegistered = newStatus;
            message = `Team "${team.team_name}" ${newStatus ? 'registered for' : 'unregistered from'} "${event.title}"`;
        } else {
            // Create new registration
            const { error: insertError } = await supabaseAdmin
                .from(db.tables.TEAMS_EVENTS_PAIR)
                .insert({
                    team_id: teamId,
                    event_id: event_id,
                    isParticipating: true
                });

            if (insertError) {
                return NextResponse.json({
                    success: false,
                    error: `Registration failed: ${insertError.message}`
                }, { status: 500 });
            }

            // Add all team members as participating
            if (teamMembers && teamMembers.length > 0) {
                const memberParticipationData = teamMembers.map(member => ({
                    user_id: member.users_id,
                    event_id: event_id,
                    isParticipating: true
                }));

                const { error: participationError } = await supabaseAdmin
                    .from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
                    .upsert(memberParticipationData, {
                        onConflict: 'user_id,event_id',
                        ignoreDuplicates: false
                    });

                if (participationError) {
                    console.error('Failed to add member participation:', participationError);
                }
            }

            isRegistered = true;
            message = `Team "${team.team_name}" successfully registered for "${event.title}"`;
        }

        console.log('Registration result:', { isRegistered, message });
        console.log('=== REGISTRATION COMPLETE ===');

        return NextResponse.json({
            success: true,
            message,
            data: {
                teamId,
                eventId: event_id,
                isRegistered,
                eventTitle: event.title,
                teamName: team.team_name
            }
        });

    } catch (error) {
        console.error('=== REGISTRATION ERROR ===', error);
        return NextResponse.json({
            success: false,
            error: `Registration error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}
