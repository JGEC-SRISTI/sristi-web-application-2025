import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';
import { db } from "@/constatnts/db-details";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// UUID validation helper - supports all UUID versions including v7
function isValidUUID(uuid: string): boolean {
    // Basic UUID pattern: 8-4-4-4-12 hexadecimal characters
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;

        if (!teamId) {
            return NextResponse.json({
                success: false,
                error: "Team ID is required"
            }, { status: 400 });
        }

        // Validate UUID format
        if (!isValidUUID(teamId)) {
            console.log("Team uuid : ", teamId);
            return NextResponse.json({
                success: false,
                error: "Invalid team ID format. Team ID must be a valid UUID."
            }, { status: 400 });
        }

        // Check if Supabase is configured
        if (!supabaseUrl || !supabaseKey) {
            console.error('Missing Supabase configuration');
            return NextResponse.json({
                success: false,
                error: "Database configuration error"
            }, { status: 500 });
        }
        // Get team information first
        const { data: teamInfo, error: teamInfoError } = await supabase
            .from(db.tables.TEAMS_TABLE)
            .select('team_id, team_name, total_members, maximum_members')
            .eq('team_id', teamId)
            .single();

        if (teamInfoError || !teamInfo) {
            console.error('Error fetching team info:', teamInfoError);
            return NextResponse.json({
                success: false,
                error: teamInfoError?.code === 'PGRST116' 
                    ? "Team not found"
                    : `Database error: ${teamInfoError?.message}`
            }, { status: teamInfoError?.code === 'PGRST116' ? 404 : 500 });
        }

        // Get all events (will filter eligibility later)
        const { data: allEvents, error: eventsError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select(`
                id,
                title,
                description,
                date,
                time,
                team_size,
                team_category,
                event_lead,
                event_lead_contact,
                cost
            `)
            .order('date', { ascending: true });

        if (eventsError) {
            console.error('Error fetching events:', eventsError);
            return NextResponse.json({
                success: false,
                error: `Failed to fetch events: ${eventsError.message}`
            }, { status: 500 });
        }

        // Get team's registered events
        const { data: teamRegistrations, error: regError } = await supabase
            .from('teams_events_pair')
            .select(`
                event_id,
                isParticipating,
                created_at
            `)
            .eq('team_id', teamId);

        if (regError) {
            console.error('Error fetching team registrations:', regError);
            // For UUID-related errors, return specific error message
            if (regError.code === '22P02') {
                return NextResponse.json({
                    success: false,
                    error: "Invalid team ID format"
                }, { status: 400 });
            }
            // For other errors, continue without registration data
            console.warn('Continuing without registration data');
        }

        // Combine events with registration status and eligibility
        const eventsWithStatus = (allEvents || []).map(event => {
            const registration = teamRegistrations?.find(reg => reg.event_id === event.id);
            
            // Check if team meets the member criteria for this event
            const requiredMembers = event.team_size || 1;
            const hasEnoughMembers = teamInfo.total_members >= requiredMembers;
            const supportsTeams = event.team_category === 'team';
            const canRegister = hasEnoughMembers && supportsTeams;
            
            // Determine eligibility reason
            let eligibilityReason = '';
            if (!supportsTeams) {
                eligibilityReason = 'This event does not support team registration';
            } else if (!hasEnoughMembers) {
                eligibilityReason = `Team needs ${requiredMembers} members, currently has ${teamInfo.total_members}`;
            } else {
                eligibilityReason = 'Team meets all requirements';
            }
            
            return {
                ...event,
                venue: null, // Add venue as null since it doesn't exist in the table
                is_registered: registration ? registration.isParticipating : false,
                registeredAt: registration ? registration.created_at : null,
                // Add eligibility information
                team_eligibility: {
                    current_members: teamInfo.total_members,
                    required_members: requiredMembers,
                    has_enough_members: hasEnoughMembers,
                    supports_teams: supportsTeams,
                    can_register: canRegister,
                    eligibility_reason: eligibilityReason,
                    team_name: teamInfo.team_name
                }
            };
        });

        return NextResponse.json({
            success: true,
            data: eventsWithStatus
        });

    } catch (error) {
        console.error('Get team events error:', error);
        return NextResponse.json({
            success: false,
            error: `Internal server error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: teamId } = await params;
        const body = await request.json();
        const { event_id, user_id, action = 'toggle' } = body;

        console.log('Team event registration request:', { teamId, event_id, user_id, action });

        // Validate required fields
        if (!teamId || !event_id || !user_id) {
            return NextResponse.json({
                success: false,
                error: "Missing required fields: team_id, event_id, user_id"
            }, { status: 400 });
        }

        // Validate UUID formats
        if (!isValidUUID(teamId) || !isValidUUID(event_id) || !isValidUUID(user_id)) {
            return NextResponse.json({
                success: false,
                error: "Invalid UUID format for one or more IDs"
            }, { status: 400 });
        }

        // Check if Supabase is configured
        if (!supabaseUrl || !supabaseKey) {
            console.error('Missing Supabase configuration');
            return NextResponse.json({
                success: false,
                error: "Database configuration error"
            }, { status: 500 });
        }

        // Verify user is team member and get leadership status
        const { data: teamMembership, error: membershipError } = await supabase
            .from(db.tables.TEAMS_USERS_TABLE)
            .select('is_leader')
            .eq('team_id', teamId)
            .eq('user_id', user_id)
            .single();

        if (membershipError || !teamMembership) {
            console.error('Team membership error:', membershipError);
            return NextResponse.json({
                success: false,
                error: membershipError?.code === 'PGRST116'
                    ? "User is not a member of this team"
                    : `Database error: ${membershipError?.message}`
            }, { status: membershipError?.code === 'PGRST116' ? 403 : 500 });
        }

        if (!teamMembership.is_leader) {
            return NextResponse.json({
                success: false,
                error: "Only team leaders can register for events"
            }, { status: 403 });
        }

        // Get team information
        const { data: teamData, error: teamDataError } = await supabase
            .from(db.tables.TEAMS_TABLE)
            .select('team_id, team_name, total_members')
            .eq('team_id', teamId)
            .single();

        if (teamDataError || !teamData) {
            console.error('Team data error:', teamDataError);
            return NextResponse.json({
                success: false,
                error: "Team not found"
            }, { status: 404 });
        }

        // Verify event exists and supports teams
        const { data: eventData, error: eventError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select(`
                id,
                title,
                team_category,
                team_size,
                cost
            `)
            .eq('id', event_id)
            .single();

        if (eventError || !eventData) {
            console.error('Event verification error:', eventError);
            return NextResponse.json({
                success: false,
                error: eventError?.code === 'PGRST116'
                    ? "Event not found"
                    : `Database error: ${eventError?.message}`
            }, { status: eventError?.code === 'PGRST116' ? 404 : 500 });
        }

        if (eventData.team_category !== 'team') {
            return NextResponse.json({
                success: false,
                error: "This event does not support team registration"
            }, { status: 400 });
        }

        // Check if team meets member requirements for this event
        const requiredMembers = eventData.team_size || 1;
        if (teamData.total_members < requiredMembers) {
            return NextResponse.json({
                success: false,
                error: `Team requires at least ${requiredMembers} members to register for "${eventData.title}". Current team size: ${teamData.total_members}`
            }, { status: 400 });
        }

        // Check existing registration
        const { data: existingRegistration, error: checkError } = await supabase
            .from('teams_events_pair')
            .select('isParticipating')
            .eq('team_id', teamId)
            .eq('event_id', event_id)
            .single();

        if (checkError && checkError.code !== 'PGRST116') {
            console.error('Registration check error:', checkError);
            return NextResponse.json({
                success: false,
                error: `Database error: ${checkError.message}`
            }, { status: 500 });
        }

        let isRegistered = false;
        let message = '';

        if (existingRegistration) {
            // Toggle registration status
            const newStatus = action === 'register' ? true :
                action === 'unregister' ? false :
                    !existingRegistration.isParticipating;

            const { error: updateError } = await supabase
                .from('teams_events_pair')
                .update({
                    isParticipating: newStatus,
                    updated_at: new Date().toISOString()
                })
                .eq('team_id', teamId)
                .eq('event_id', event_id);

            if (updateError) {
                console.error('Registration update error:', updateError);
                return NextResponse.json({
                    success: false,
                    error: `Failed to update registration: ${updateError.message}`
                }, { status: 500 });
            }

            isRegistered = newStatus;
            message = newStatus
                ? `Team "${teamData.team_name}" successfully registered for "${eventData.title}"`
                : `Team "${teamData.team_name}" successfully unregistered from "${eventData.title}"`;
        } else {
            // Create new registration
            const { error: insertError } = await supabase
                .from('teams_events_pair')
                .insert({
                    team_id: teamId,
                    event_id: event_id,
                    isParticipating: true,
                    created_at: new Date().toISOString()
                });

            if (insertError) {
                console.error('Registration creation error:', insertError);
                return NextResponse.json({
                    success: false,
                    error: `Failed to register team: ${insertError.message}`
                }, { status: 500 });
            }

            isRegistered = true;
            message = `Team "${teamData.team_name}" successfully registered for "${eventData.title}"`;
        }

        return NextResponse.json({
            success: true,
            message,
            data: {
                teamId,
                eventId: event_id,
                isRegistered,
                eventTitle: eventData.title,
                teamName: teamData.team_name
            }
        });

    } catch (error) {
        console.error('Team event registration error:', error);
        return NextResponse.json({
            success: false,
            error: `Registration error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }, { status: 500 });
    }
}
