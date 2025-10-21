type typeOfCall = "Check" | "Update" | "Insert";

import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import useCheckLocation from "@/hooks/useCheckLocation";
import { supabase } from "@/lib/supabase/client";

export const useEventUtilities = () => {
	const { user: AutheicatedUser } = useSession();
	const { user: SafeUser } = useSafeUser();

	function isJalpaiguriCollege(input: string) {
		const text = input.toLowerCase().replace(/[^a-z]/g, "");

		if (text.includes("jalpaigurigovernmentengineeringcollege")) return true;

		const patterns = [
			"jgec",
			"jolu",
			"jolites",
			"jolite",
			"jalpaigurigovtengineeringcollege",
			"jalpaigurigovtenggcollege",
			"jalpaigurigovtengcollege",
			"jalpaigurigovernmentenggcollege",
			"jalpaigurigovernmentengcollege",
			"jalpaigurigovengineeringcollege",
			"jalpaigurigovtclg",
			"jalpaigurigovtenggclg",
		];

		return patterns.some((p) => text.includes(p));
	}

	function isCollegeE_Mail(input: string) {
		const text = input.toLowerCase().replace(/[^a-z]/g, "");
		return text.includes("jgec");
	}

	async function eventCall(event_id: string, callType: typeOfCall) {
		if (!event_id || !callType) throw new Error("Provide valid details");

		const currentToken = SafeUser?.token ? SafeUser.token.split("-") : [];

		switch (callType) {
			case "Check":
				return currentToken.includes(event_id);

			case "Insert":
			case "Update": {
				if (!currentToken.includes(event_id)) currentToken.push(event_id);
				const newToken = currentToken.join("-");

				const { data, error } = await supabase
					.from(db.tables.SAVED_USER_TABLE)
					.update({ token: newToken })
					.eq("id", AutheicatedUser?.id)
					.select()
					.single();

				if (error) throw error;
				return data;
			}

			default:
				return null;
		}
	}

	// * This will be used for conditional reendering for payment btn in events page and checking their bg
	function validateThatTheUserisNotJolite() {
		if (!SafeUser?.college || !AutheicatedUser?.email) {
			throw new Error("User information missing");
		}

		// const distanceKm = Number(distance) / 1000;
		// const isNearby = !isNaN(distanceKm) && distanceKm <= 3;

		if (
			isJalpaiguriCollege(SafeUser.college) ||
			isCollegeE_Mail(AutheicatedUser.email)
			// Locationerror ||
			// isNearby
		) {
			return false;
		}
		return true;
	}

	function userMadeFullPayment() {
		return SafeUser?.paid;
	}

	// after user sees the register and click on pays
	const eventsPrice = [
		{
			e1: 200,
			e2: 200,
		},
	];

	// function alreadyRegistered(eventUID: string) {
	// 	if (!(eventUID.length === 2 || eventUID.length === 3)) {
	// 		throw new Error("Invaild UID provided");
	// 	}
	// 	return eventCall(eventUID, "Check");
	// }

	// async function forIndividualPayments(eventUID: string) {
	// 	if (!(eventUID.length === 2 || eventUID.length === 3)) {
	// 		return false;
	// 	}
	// 	// checkIfAlredyexist
	// 	const isregisteredToEvent = await alreadyRegistered(eventUID);
	// 	if (isregisteredToEvent) {
	// 		return true;
	// 	}
	// 	/**
	// 	 * Payment process will come here
	// 	 */

	// 	//? If payment succeds
	// 	if (!SafeUser?.token) {
	// 		const insertionData = await eventCall(eventUID, "Insert");
	// 		if (!insertionData) throw new Error("Can't Insert Data to DB");
	// 	} else {
	// 		const updateData = await eventCall(eventUID, "Update");
	// 		if (!updateData) throw new Error("Can't Update the Token");
	// 	}
	// }

	async function alreadyRegistered(eventId: string) {
		try {
			if (!AutheicatedUser?.id) {
				env.ENV_STATE==="dev"&& console.warn("User not authenticated");
				return false;
			}

			const { data, error } = await supabase
				.from(db.tables.USER_EVENT_PAIRS)
				.select("*")
				.eq("user_id", AutheicatedUser.id)
				.eq("event_id", eventId);

			if (error) {
				env.ENV_STATE==="dev"&& console.error("Supabase error:", error.message);
				return false;
			}

			if (data.length > 0) {
				return true;
			} else {
				return false;
			}
		} catch (err) {
			env.ENV_STATE==="dev"&& console.error("Unexpected error:", err);
			return false;
		}
	}

	return {
		eventCall,
		validateThatTheUserisNotJolite,
		alreadyRegistered,
		userMadeFullPayment,
		// forIndividualPayments,
	};
};
