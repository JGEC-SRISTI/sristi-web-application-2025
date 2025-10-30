// API Client for making secure API calls
// This replaces direct Supabase client usage

export class APIClient {
    private baseUrl: string;

    constructor() {
        this.baseUrl = '/api';
    }

    private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;

        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options?.headers,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    }

    // User API methods
    async getUser(userId: string) {
        return this.request(`/users/get?userId=${userId}`);
    }

    async getUserByAuth(authId: string) {
        return this.request(`/users/by-auth?authId=${authId}`);
    }

    async registerUser(userData: any) {
        return this.request('/users/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }

    async updateUser(userId: string, userData: any) {
        return this.request('/users/update', {
            method: 'POST',
            body: JSON.stringify({ userId, userData }),
        });
    }

    // Event API methods
    async getEvents() {
        return this.request('/events/list');
    }

    async getEventCategories() {
        return this.request('/events/categories');
    }

    async getEventsByCategory(category: string) {
        return this.request(`/events/by-category?category=${encodeURIComponent(category)}`);
    }

    async getEvent(eventId: string) {
        return this.request(`/events/get?eventId=${eventId}`);
    }

    async registerForEvent(userId: string, eventId: string) {
        return this.request('/events/register', {
            method: 'POST',
            body: JSON.stringify({ userId, eventId }),
        });
    }

    async registerForMultipleEvents(userId: string, eventIds: string[]) {
        return this.request('/events/register-bulk', {
            method: 'POST',
            body: JSON.stringify({ userId, eventIds }),
        });
    }

    async checkEventRegistration(userId: string, eventId: string) {
        return this.request(`/events/check-registration?userId=${userId}&eventId=${eventId}`);
    }

    async getUserEvents(userId: string) {
        return this.request(`/events/user-events?userId=${userId}`);
    }
    async getEventsArray(eventIds:string[]){
        return this.request(`/events/getEventsArr?eventArr=${JSON.stringify(eventIds)}`);
    }

    // Auth API methods
    async getSession() {
        return this.request('/auth/session');
    }

    async getAuthUser() {
        return this.request('/auth/user');
    }

    async logout() {
        return this.request('/auth/logout', {
            method: 'POST',
        });
    }

    async signIn(provider: string) {
        return this.request('/auth/signin', {
            method: 'POST',
            body: JSON.stringify({ provider }),
        });
    }

    // Team API methods
    async createTeam(teamData: any) {
        return this.request('/teams/create', {
            method: 'POST',
            body: JSON.stringify(teamData),
        });
    }

    async joinTeam(joining_code: string, users_id: string) {
        return this.request('/teams/join', {
            method: 'POST',
            body: JSON.stringify({ joining_code, users_id }),
        });
    }

    async leaveTeam(teamId: string, userId: string) {
        return this.request('/teams/leave', {
            method: 'POST',
            body: JSON.stringify({ teamId, userId }),
        });
    }

    async getTeam(teamId: string) {
        return this.request(`/teams/${teamId}`);
    }

    async inviteTeamMember(teamId: string, inviterId: string, userEmail: string) {
        return this.request('/teams/invite-member', {
            method: 'POST',
            body: JSON.stringify({ teamId, inviterId, userEmail }),
        });
    }

    async removeTeamMember(teamId: string, userId: string, removerId: string) {
        return this.request('/teams/remove-member', {
            method: 'POST',
            body: JSON.stringify({ teamId, userId, removerId }),
        });
    }

    async transferLeadership(teamId: string, newLeaderId: string, currentLeaderId: string) {
        return this.request('/teams/transfer-leadership', {
            method: 'POST',
            body: JSON.stringify({ teamId, newLeaderId, currentLeaderId }),
        });
    }

    async registerTeamForEvent(teamId: string, eventId: string, userId: string) {
        return this.request('/teams/register-event', {
            method: 'POST',
            body: JSON.stringify({ teamId, eventId, userId }),
        });
    }

    async getMyTeams(userId: string) {
        return this.request(`/teams/my-teams?userId=${userId}`);
    }
}

// Export singleton instance
export const apiClient = new APIClient();
