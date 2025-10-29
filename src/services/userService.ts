import { supabase } from "@/lib/supabase/client";
import { userForm } from "../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";

export async function checkForAlreadyRegisteredUser(id: string) {
	const { data, error } = await supabase
		.from(db.tables.SAVED_USER_TABLE)
		.select("*")
		.eq("id", id);
	if (error) {
		throw error;
	}
	if (data && data.length > 0) {
		return true;
	}
	return false;
}
export async function verifyParticipationKey(key: string) {
	const { data, error } = await supabase
		.from("participation_keys")
		.select(" id, is_used")
		// .eq("is_used", false)
		.eq("id", key).single();
		// console.log(data)
	if (error || !data) {
		env.ENV_STATE==="dev"&&console.log(`Participation key verification failed: ${key}|`, "\nError :", error);
		throw new Error("Invalid or already used participation key");
	}

	env.ENV_STATE==="dev"&&console.log("Successfully find the key : ", data);

	return data;
}
export async function registerUser(user: User, formData: userForm, participationKey?: string) {
	// If participation key is provided, verify and mark as used
	let isKeyValid = false;
	if (participationKey) {
		try {
			await verifyParticipationKey(participationKey);
			isKeyValid = true;
		} catch (error) {
			env.ENV_STATE==="dev"&&console.log("Participation key verification failed:", error);
			throw new Error("Invalid or already used participation key");
		}
	}
	const { error } = await supabase.from(db.tables.SAVED_USER_TABLE).insert([
		{
			id: user.id, // Store the Supabase User ID
			username: formData.username,
			first_name: formData.firstName,
			last_name: formData.lastName,
			email: user.email,
			mobile_no: formData.mobileNumber,
			department: formData.department,
			yearOfStudy: formData.yearOfStudy,
			year_of_passing: formData.yearOfPassing,
			college: formData.collegeName,
			gender: formData.gender,
			package_type: isKeyValid ? "full" : formData.package,
			paid: isKeyValid,
			amount_to_be_paid: isKeyValid ? 0 : 1000,
			participation_key: participationKey || null,
		},
	]);

	if (error) {
		throw new Error("Error Occurred in Register Service: " + error.message);
	}
	// If key was valid, mark it as used
	if (isKeyValid && participationKey) {
		const { error: updateError } = await supabase
			.from("participation_keys")
			.update({ is_used: true, used_by: user.id })
			.eq("id", participationKey);

		if (updateError) {
			console.error("Error updating participation key:", updateError);
		}
	}
	return true;
}
