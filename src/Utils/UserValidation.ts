import { env } from "@/constatnts/env";
import { Gender, PaymentType, User } from "@/types/UserTypes";

interface RawUserData {
	id: string;
	username?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	mobile_no?: string | null;
	department?: string | null;
	yearOfStudy?: number | null;
	year_of_passing?: number | null;
	college?: string | null;
	package_type?: "full" | "notJGEC" | null;
	payment_type?: PaymentType;
	paid: boolean;
	amount_to_be_paid: number;
	gender: Gender;
	token: string;
}

export const validateUserData = (data: unknown): data is RawUserData => {
	return (
		typeof data === "object" &&
		data !== null &&
		"id" in data &&
		typeof (data as RawUserData).id === "string"
	);
};

export const safeUserData = (data: unknown): User | null => {
	if (!validateUserData(data)) {
		env.ENV_STATE==="dev"&& console.log("Error at User Validation returning null");
		return null;
	}

	return {
		username: data.username ?? "",
		first_name: data.first_name ?? "",
		last_name: data.last_name ?? "",
		email: data.email ?? "",
		mobile_no: data.mobile_no ?? "",
		department: data.department ?? "",
		yearOfStudy: data.yearOfStudy ?? 0,
		year_of_passing: data.year_of_passing ?? 0,
		college: data.college ?? "",
		package_type: data.package_type ?? "notJGEC",
		payment_type: data.payment_type,
		paid: data.paid,
		amount_to_be_paid: data.amount_to_be_paid,
		token: data.token,
		gender: data.gender,
	};
};
