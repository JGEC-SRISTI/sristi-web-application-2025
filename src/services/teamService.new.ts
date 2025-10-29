import { apiClient } from "@/lib/api-client";

export type TeamMembership = {
    team_id: string;
    team_role: string;
    teams: {
        team_name: string;
        access_code: string;
        total_members: number;
        leader_id: string;
        user: {
            first_name: string;
            last_name: string;
        } | null;
    } | null;
}

function isTeamMembershipData(data: unknown): data is TeamMembership[] {
    if (!Array.isArray(data)) {
        return false;
    }

    if (data.length === 0) {
        return true;
    }

    const firstItem = data[0];
    return (
        typeof firstItem === 'object' &&
        firstItem !== null &&
        'team_id' in firstItem &&
        'team_role' in firstItem &&
        'teams' in firstItem
    );
}

export async function fetchMyTeams(userId: string) {
    try {
        const response: any = await apiClient.getMyTeams(userId);

        if (!response.success) {
            throw new Error("Failed to fetch teams");
        }

        const data = response.data;

        if (!isTeamMembershipData(data)) {
            throw new Error("Invalid data format received from server");
        }

        return data;
    } catch (error) {
        console.error("Error fetching teams:", error);
        throw error;
    }
}

export async function fetchTeamDetails(teamId: string) {
    try {
        const response: any = await apiClient.getTeam(teamId);

        if (!response.success) {
            throw new Error("Failed to fetch team details");
        }

        return response.data;
    } catch (error) {
        console.error("Error fetching team details:", error);
        throw error;
    }
}

export async function createNewTeam(teamData: any) {
    try {
        const response: any = await apiClient.createTeam(teamData);

        if (!response.success) {
            throw new Error("Failed to create team");
        }

        return response.data;
    } catch (error) {
        console.error("Error creating team:", error);
        throw error;
    }
}

export async function joinTeamWithCode(joiningCode: string, userId: string) {
    try {
        const response: any = await apiClient.joinTeam(joiningCode, userId);

        if (!response.success) {
            throw new Error("Failed to join team");
        }

        return response.data;
    } catch (error) {
        console.error("Error joining team:", error);
        throw error;
    }
}

export async function leaveTeamById(teamId: string, userId: string) {
    try {
        const response: any = await apiClient.leaveTeam(teamId, userId);

        if (!response.success) {
            throw new Error("Failed to leave team");
        }

        return response.data;
    } catch (error) {
        console.error("Error leaving team:", error);
        throw error;
    }
}
