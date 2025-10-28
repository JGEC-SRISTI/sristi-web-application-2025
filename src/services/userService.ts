import { supabase } from "@/lib/supabase/client";
import { userForm } from "../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { db } from "@/constatnts/db-details";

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

export async function registerUser(user: User, formData: userForm) {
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
			package_type: "full",
			participation_key:"trewyrew-erututyewrui-ewurewty"
		},
	]);

	if (error) {
		throw new Error("Error Occurred in Register Service: " + error.message);
	}
	return true;
}
