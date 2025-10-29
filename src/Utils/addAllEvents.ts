import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import { apiClient } from "@/lib/api-client";

export async function addAllEvent(id: string) {
	if (!id) {
		env.ENV_STATE === "dev" && console.log("No ID provided");
		return { status: false, msg: "User ID not provided" };
	}

	try {
		const response: any = await apiClient.getEvents();

		if (!response.success || !response.data || response.data.length === 0) {
			env.ENV_STATE === "dev" && console.log("No events available");
			return { status: false, msg: "No events available" };
		}

		const eventIds = response.data.map((event: any) => event.id);
		await apiClient.registerForMultipleEvents(id, eventIds);

		return { status: true, msg: "Successfully registered for all events" };
	} catch (error: any) {
		env.ENV_STATE === "dev" && console.log("Error registering for events:", error);
		return { status: false, msg: error.message || "Failed to register for events" };
	}
}
