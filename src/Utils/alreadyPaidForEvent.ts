import { env } from "@/constatnts/env";
import { apiClient } from "@/lib/api-client";

async function alreadyPaidForEvent(userId: string, eventId: string): Promise<boolean> {
	try {
		const response: any = await apiClient.checkEventRegistration(userId, eventId);
		env.ENV_STATE === "dev" && console.log("✅ checkEventRegistration response:", response);
		if (response.success === false) {
			env.ENV_STATE === "dev" && console.log(`❌ User ${userId} has not paid for event ${eventId}:`, response.message);
			return false;
		}
		if(!response.data){
			env.ENV_STATE === "dev" && console.log(`❌ No registration data found for User ${userId} and Event ${eventId}`);
			return false;
		}
		return response.data.isParticipating || false;
	} catch (error) {
		console.error("Error checking payment status:", error);
		return false;
	}
}

export default alreadyPaidForEvent;
