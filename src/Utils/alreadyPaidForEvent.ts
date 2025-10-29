import { apiClient } from "@/lib/api-client";

async function alreadyPaidForEvent(userId: string, eventId: string): Promise<boolean> {
	try {
		const response: any = await apiClient.checkEventRegistration(userId, eventId);
		return response.paid || false;
	} catch (error) {
		console.error("Error checking payment status:", error);
		return false;
	}
}

export default alreadyPaidForEvent;
