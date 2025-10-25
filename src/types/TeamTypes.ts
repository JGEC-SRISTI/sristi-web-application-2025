import { UUID } from "uuidv7";

// Core team interface
export interface Team {
    team_id: UUID;
    team_name: string;
    total_members: number;
    maximum_members: number;
    access_code: string;
    created_at: string;
    updated_at?: string;
    leader_id: UUID;
}

// Extended team interface with additional computed properties
export interface TeamWithDetails extends Team {
    is_leader: boolean;
    is_full: boolean;
    members?: TeamMember[];
    events_registered?: TeamEvent[];
}

// Team member interface
export interface TeamMember {
    id: UUID;
    users_id: UUID;
    team_id: UUID;
    joined_at: string;
    role: TeamRole;
    user: UserProfile;
}

// User profile for team members
export interface UserProfile {
    id: UUID;
    name: string;
    email: string;
    mobile_no?: string;
    avatar_url?: string;
    institution?: string;
}

// Team roles
export type TeamRole = "leader" | "member";

// Team creation form data
export interface CreateTeamForm {
    team_name: string;
    maximum_members: number;
}

// Team join form data
export interface JoinTeamForm {
    joining_code: string;
}

// Team update form data
export interface UpdateTeamForm {
    team_name?: string;
    maximum_members?: number;
}

// Team event registration
export interface TeamEvent {
    id: UUID;
    team_id: UUID;
    event_id: UUID;
    registered_at: string;
    payment_status: PaymentStatus;
    event: EventDetails;
}

// Event details for team registration
export interface EventDetails {
    id: UUID;
    title: string;
    team_category: "solo" | "team";
    cost: number;
    team_size?: number;
    date: string;
    time: string;
}

// Payment status for team event registrations
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

// Team invitation
export interface TeamInvitation {
    id: UUID;
    team_id: UUID;
    invited_by: UUID;
    invited_user_email: string;
    invitation_code: string;
    status: InvitationStatus;
    created_at: string;
    expires_at: string;
}

export type InvitationStatus = "pending" | "accepted" | "declined" | "expired";

// API response types
export interface TeamResponse {
    success: boolean;
    data?: Team | TeamWithDetails;
    error?: string;
}

export interface TeamsResponse {
    success: boolean;
    data?: Team[] | TeamWithDetails[];
    error?: string;
}

export interface TeamMembersResponse {
    success: boolean;
    data?: TeamMember[];
    error?: string;
}

// Team statistics
export interface TeamStats {
    total_teams: number;
    teams_as_leader: number;
    teams_as_member: number;
    total_events_registered: number;
}

// Team filters and sorting
export interface TeamFilters {
    search?: string;
    role?: TeamRole;
    has_events?: boolean;
    status?: "active" | "full" | "available";
}

export type TeamSortBy = "created_at" | "team_name" | "total_members" | "updated_at";
export type SortOrder = "asc" | "desc";

export interface TeamQuery {
    filters?: TeamFilters;
    sort_by?: TeamSortBy;
    sort_order?: SortOrder;
    limit?: number;
    offset?: number;
}

// Team actions
export type TeamAction =
    | "join"
    | "leave"
    | "remove_member"
    | "promote_to_leader"
    | "update_details"
    | "delete"
    | "register_event"
    | "unregister_event";

// Team permissions
export interface TeamPermissions {
    can_edit: boolean;
    can_delete: boolean;
    can_add_members: boolean;
    can_remove_members: boolean;
    can_register_events: boolean;
    can_manage_payments: boolean;
}

// Team activity log
export interface TeamActivity {
    id: UUID;
    team_id: UUID;
    user_id: UUID;
    action: TeamAction;
    details: Record<string, any>;
    created_at: string;
}
