import { supabase } from "@/lib/supabase/client";
import { userForm } from "../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import axios from "axios";

export async function checkForAlreadyRegisteredUser(id: string) {
	 try {
    const { data } = await axios.get("/api/users/get", { params: { userId: id } });
    if (!data.success) {
      if (data.message !== "User not found") throw new Error(data.message);
      return false;
    }
    return data?.data?.length > 0;
  } catch (err) {
    console.error("Error checking user:", err);
    throw new Error("Unable to check user registration");
  }
}
export async function verifyParticipationKey(key: string) {
	const verifyResponse=await axios.get("/api/participating/verifyParticipatingkey",{
		params:{participationKey:key}
	})
	
	if (verifyResponse.data.success===false) {
		env.ENV_STATE==="dev"&&console.log(`Participation key verification failed: ${key}|`, "\nError :", verifyResponse.data.message);
		throw new Error("Invalid or already used participation key");
	}

	env.ENV_STATE==="dev"&&console.log("Successfully find the key : ", verifyResponse.data.data);

	return verifyResponse.data.data;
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
	// const { error } = await supabase.from(db.tables.SAVED_USER_TABLE).insert([
	const userData =await axios.post("/api/users/register",


	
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
		}
	
	)
	// ]);
	
	if (userData.status!==200) {
		throw new Error("Error Occurred in Register Service: " + userData.data.message);
	}
	// If key was valid, mark it as used
	if (isKeyValid && participationKey) {
		try {
			const updateRes=await axios.put("/api/participating/updateParticipation",{
				id:participationKey,
				user_id:user.id
			})
			if (updateRes.data.success===false) {
				throw new Error(updateRes.data.message);
			}
			env.ENV_STATE==="dev"&&console.log("Participation key marked as used:", participationKey);
		} catch (error ) {
			env.ENV_STATE === "dev" && console.log("Participation key verification failed:", error);
  throw new Error( "Invalid participation key");
		}
	}
	return true;
}
