// // Session persistence utilities
// import { Session } from "@supabase/supabase-js";

// export interface StoredSessionData {
//     userId: string;
//     email: string;
//     lastLogin: string;
//     sessionExpiry: string;
//     refreshToken?: string;
// }

// export interface UserPreferences {
//     theme: 'dark' | 'light';
//     notifications: boolean;
//     language: string;
//     timezone: string;
// }

// export class SessionStorage {
//     private static STORAGE_KEYS = {
//         SESSION: 'supabase-session',
//         USER_PREFERENCES: 'user-preferences',
//         SESSION_DATA: 'session-data',
//         LAST_ACTIVITY: 'last-activity',
//     } as const;

//     // Session management
//     static storeSession(session: Session): void {
//         if (typeof window === 'undefined') return;

//         try {
//             localStorage.setItem(this.STORAGE_KEYS.SESSION, JSON.stringify(session));
//             this.updateLastActivity();

//             // Store session metadata
//             const sessionData: StoredSessionData = {
//                 userId: session.user?.id || '',
//                 email: session.user?.email || '',
//                 lastLogin: new Date().toISOString(),
//                 sessionExpiry: session.expires_at ? new Date(session.expires_at * 1000).toISOString() : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
//                 refreshToken: session.refresh_token,
//             };

//             localStorage.setItem(this.STORAGE_KEYS.SESSION_DATA, JSON.stringify(sessionData));

//             console.log('Session stored successfully');
//         } catch (error) {
//             console.error('Failed to store session:', error);
//         }
//     }

//     static getStoredSession(): Session | null {
//         if (typeof window === 'undefined') return null;

//         try {
//             const sessionStr = localStorage.getItem(this.STORAGE_KEYS.SESSION);
//             if (!sessionStr) return null;

//             const session = JSON.parse(sessionStr);

//             // Check if session is expired
//             if (this.isSessionExpired(session)) {
//                 this.clearSession();
//                 return null;
//             }

//             this.updateLastActivity();
//             return session;
//         } catch (error) {
//             console.error('Failed to retrieve session:', error);
//             this.clearSession();
//             return null;
//         }
//     }

//     static getSessionData(): StoredSessionData | null {
//         if (typeof window === 'undefined') return null;

//         try {
//             const dataStr = localStorage.getItem(this.STORAGE_KEYS.SESSION_DATA);
//             return dataStr ? JSON.parse(dataStr) : null;
//         } catch (error) {
//             console.error('Failed to retrieve session data:', error);
//             return null;
//         }
//     }

//     static clearSession(): void {
//         if (typeof window === 'undefined') return;

//         try {
//             localStorage.removeItem(this.STORAGE_KEYS.SESSION);
//             localStorage.removeItem(this.STORAGE_KEYS.SESSION_DATA);
//             localStorage.removeItem(this.STORAGE_KEYS.LAST_ACTIVITY);
//             console.log('Session cleared successfully');
//         } catch (error) {
//             console.error('Failed to clear session:', error);
//         }
//     }

//     static isSessionExpired(session: Session): boolean {
//         if (!session?.expires_at) return true;

//         const expiryTime = new Date(session.expires_at * 1000);
//         const now = new Date();

//         return now >= expiryTime;
//     }

//     // Activity tracking
//     static updateLastActivity(): void {
//         if (typeof window === 'undefined') return;

//         try {
//             localStorage.setItem(
//                 this.STORAGE_KEYS.LAST_ACTIVITY,
//                 new Date().toISOString()
//             );
//         } catch (error) {
//             console.error('Failed to update last activity:', error);
//         }
//     }

//     static getLastActivity(): Date | null {
//         if (typeof window === 'undefined') return null;

//         try {
//             const activityStr = localStorage.getItem(this.STORAGE_KEYS.LAST_ACTIVITY);
//             return activityStr ? new Date(activityStr) : null;
//         } catch (error) {
//             console.error('Failed to get last activity:', error);
//             return null;
//         }
//     }

//     static isInactivityTimeout(timeoutMinutes: number = 30): boolean {
//         const lastActivity = this.getLastActivity();
//         if (!lastActivity) return false;

//         const now = new Date();
//         const timeDiff = now.getTime() - lastActivity.getTime();
//         const minutesDiff = timeDiff / (1000 * 60);

//         return minutesDiff > timeoutMinutes;
//     }

//     // User preferences
//     static storeUserPreferences(preferences: Partial<UserPreferences>): void {
//         if (typeof window === 'undefined') return;

//         try {
//             const existing = this.getUserPreferences();
//             const updated = { ...existing, ...preferences };

//             localStorage.setItem(
//                 this.STORAGE_KEYS.USER_PREFERENCES,
//                 JSON.stringify(updated)
//             );

//             console.log('User preferences stored successfully');
//         } catch (error) {
//             console.error('Failed to store user preferences:', error);
//         }
//     }

//     static getUserPreferences(): UserPreferences {
//         if (typeof window === 'undefined') {
//             return this.getDefaultPreferences();
//         }

//         try {
//             const prefsStr = localStorage.getItem(this.STORAGE_KEYS.USER_PREFERENCES);
//             if (!prefsStr) return this.getDefaultPreferences();

//             const stored = JSON.parse(prefsStr);
//             return { ...this.getDefaultPreferences(), ...stored };
//         } catch (error) {
//             console.error('Failed to retrieve user preferences:', error);
//             return this.getDefaultPreferences();
//         }
//     }

//     static clearUserPreferences(): void {
//         if (typeof window === 'undefined') return;

//         try {
//             localStorage.removeItem(this.STORAGE_KEYS.USER_PREFERENCES);
//             console.log('User preferences cleared successfully');
//         } catch (error) {
//             console.error('Failed to clear user preferences:', error);
//         }
//     }

//     private static getDefaultPreferences(): UserPreferences {
//         return {
//             theme: 'dark',
//             notifications: true,
//             language: 'en',
//             timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
//         };
//     }

//     // Utility methods
//     static clearAllData(): void {
//         this.clearSession();
//         this.clearUserPreferences();
//     }

//     static getStorageInfo(): {
//         hasSession: boolean;
//         sessionExpiry: string | null;
//         lastActivity: string | null;
//         userEmail: string | null;
//     } {
//         const sessionData = this.getSessionData();
//         const lastActivity = this.getLastActivity();

//         return {
//             hasSession: !!sessionData,
//             sessionExpiry: sessionData?.sessionExpiry || null,
//             lastActivity: lastActivity?.toISOString() || null,
//             userEmail: sessionData?.email || null,
//         };
//     }

//     // Cookie-based fallback for SSR compatibility
//     static setSessionCookie(session: Session): void {
//         if (typeof document === 'undefined') return;

//         try {
//             const expires = session.expires_at ? new Date(session.expires_at * 1000) : new Date(Date.now() + 24 * 60 * 60 * 1000);
//             const cookieValue = encodeURIComponent(JSON.stringify({
//                 userId: session.user?.id,
//                 email: session.user?.email,
//                 expires: expires.toISOString(),
//             }));

//             document.cookie = `session-info=${cookieValue}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
//         } catch (error) {
//             console.error('Failed to set session cookie:', error);
//         }
//     }

//     static clearSessionCookie(): void {
//         if (typeof document === 'undefined') return;

//         document.cookie = 'session-info=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
//     }
// }

// export default SessionStorage;
