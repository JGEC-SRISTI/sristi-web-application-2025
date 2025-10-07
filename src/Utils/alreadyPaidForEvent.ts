import { db } from "@/constatnts/db-details";
import { supabase } from "@/lib/supabase/client";

export async function alreadyPaidForEvent(eventId: string, userId: string) {
	const { data, error } = await supabase
		.from(db.tables.USER_EVENT_PAIRS)
		.select("*")
		.eq("user_id", userId)
		.eq("event_id", eventId);
	if (error) {
		return false;
	}
	return data && data.length > 0;
}
