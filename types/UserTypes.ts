type PackageType = "half" | "full" | "notJGEC";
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
