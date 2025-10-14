import { db } from "@/constatnts/db-details";
import { supabase } from "@/lib/supabase/client";

export async function addAllEvent(id: string) {
	if (!id) {
		console.log("No ID provided");
		return { status: false, msg: "ID not ptovided" };
	}
	const { data, error } = await supabase.from(db.tables.EVENT_TABLE).select("id");
	if (error) {
		console.log("error fetching Events", error);
		return { status: false, msg: error };
	}
	if (!data || data.length < 0) {
		console.log("No data fetched");
		return { status: false, msg: "No data fetxched" };
	}
	for (let i = 0; i < data?.length; i++) {
		const { error } = await supabase.from(db.tables.USER_EVENT_PAIRS).insert([
			{
				user_id: id,
				event_id: data[i].id,
			},
		]);
		if (error) {
			console.log("Error ocurred ");
			return { status: false, msg: error };
		}
	}
	return { status: true, msg: "SUCCESS" };
}
