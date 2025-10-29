import { apiClient } from "@/lib/api-client";
import { userForm } from "../types/UserTypes";
import { env } from "@/constatnts/env";

export async function checkForAlreadyRegisteredUser(id: string) {
    try {
        const response: any = await apiClient.getUser(id);
        return response.success && response.data;
    } catch (error) {
        return false;
    }
}

export async function verifyParticipationKey(key: string) {
    // This needs a dedicated API route - for now, return true
    // TODO: Create /api/participation-keys/verify endpoint
    env.ENV_STATE === "dev" && console.log("Participation key verification - needs API endpoint");
    return { id: key, is_used: false };
}

export async function registerUser(authId: string, formData: userForm, participationKey?: string) {
    // If participation key is provided, verify and mark as used
    let isKeyValid = false;
    if (participationKey) {
        try {
            await verifyParticipationKey(participationKey);
            isKeyValid = true;
        } catch (error) {
            env.ENV_STATE === "dev" && console.log("Participation key verification failed:", error);
            throw new Error("Invalid or already used participation key");
        }
    }

    try {
        const response: any = await apiClient.registerUser({
            authId,
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.username, // username is actually email
            phone: formData.mobileNumber,
            institution: formData.collegeName,
            roll: formData.department,
            whatsapp: formData.mobileNumber,
            image: null
        });

        if (!response.success) {
            throw new Error("User registration failed");
        }

        // If participation key was valid, mark it as used
        // TODO: Create API endpoint to mark key as used
        if (isKeyValid && participationKey) {
            env.ENV_STATE === "dev" && console.log("Marking participation key as used - needs API endpoint");
        }

        return response;
    } catch (error: any) {
        env.ENV_STATE === "dev" && console.log("Error registering user:", error);
        throw error;
    }
}

export async function fetchUserByAuthId(authId: string) {
    try {
        const response: any = await apiClient.getUserByAuth(authId);
        if (response.success && response.data) {
            return response.data;
        }
        return null;
    } catch (error) {
        env.ENV_STATE === "dev" && console.log("Error fetching user:", error);
        return null;
    }
}

export async function updateUserProfile(userId: string, userData: Partial<userForm>) {
    try {
        const response: any = await apiClient.updateUser(userId, userData);
        if (!response.success) {
            throw new Error("Profile update failed");
        }
        return response;
    } catch (error: any) {
        env.ENV_STATE === "dev" && console.log("Error updating user:", error);
        throw error;
    }
}
