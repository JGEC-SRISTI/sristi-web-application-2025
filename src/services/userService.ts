import { supabase } from "@/lib/supabase/client";
import { userForm } from "../types/UserTypes";
import { User } from "@supabase/supabase-js";

export async function checkForAlreadyRegisteredUser(id: string) {
	const { data, error } = await supabase.from("saved_user_data").select("*").eq("id", id);
	if (error) {
		throw error;
	}
	if (data && data.length > 0) {
		return true;
	}
	return false;
}

export async function registerUser(user: User, formData: userForm) {
	const { error } = await supabase.from("saved_user_data").insert([
		{
			username: formData.username,
			first_name: formData.firstName,
			last_name: formData.lastName,
			email: user.email,
			mobile_no: formData.mobileNumber,
			department: formData.department,
			year: formData.yearOfStudy,
			college: formData.collegeName,
			package_type: "full",
		},
	]);

	if (error) {
		throw new Error("Error Occured in Register Service", error);
	}
}
