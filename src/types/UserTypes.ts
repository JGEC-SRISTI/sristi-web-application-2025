export type PackageType = "full" | "notJGEC";
type PaymentType =
	| "online-conmplete"
	| "offline-complete"
	| "online-incomplete"
	| "offline-incomplete";

export interface User {
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	mobile_no: string;
	department: string;
	year: string;
	college: string;
	package_type: PackageType;
	payment_type?: PaymentType;
}
export interface userForm {
	username: string;
	firstName: string;
	lastName: string;
	// email: string;
	mobileNumber: string;
	department: string;
	yearOfStudy: string;
	collegeName: string;
	package: PackageType;
	// payment_type?: PaymentType;
}
