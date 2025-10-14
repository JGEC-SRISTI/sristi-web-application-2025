export type PackageType = "full" | "notJGEC";
export type Gender = "male" | "female";
export type PaymentType =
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
	yearOfStudy: number;
	year_of_passing: number;
	college: string;
	package_type: PackageType;
	payment_type?: PaymentType;
	paid: boolean;
	amount_to_be_paid: number;
	gender: Gender;
	token: string;
}
export interface userForm {
	username: string;
	firstName: string;
	lastName: string;
	// email: string;
	mobileNumber: string;
	department: string;
	yearOfStudy: number;
	yearOfPassing: number;
	collegeName: string;
	gender: Gender;
	package: PackageType;
	// payment_type?: PaymentType;
}

export interface UserState {
	user: User | null;
	loading: boolean;
	error: string | null;
	paymentType: PaymentType | null;
	// paid: false;
	isRegistered: boolean;
	packageType: PackageType | null;
	refetchUser: () => Promise<void>;
}

export type UserAction =
	| {
			type: "SET_USER";
			payload: User | null;
	  }
	| {
			type: "SET_LOADING";
			payload: boolean;
	  }
	| {
			type: "SET_ERROR";
			payload: string | null;
	  }
	| {
			type: "SET_PAYMENT_TYPE";
			payload: PaymentType | null;
	  }
	| {
			type: "SET_PACKAGE_TYPE";
			payload: PackageType | null;
	  }
	| {
			type: "SET_IS_REGISTERED";
			payload: boolean;
	  }
	| {
			type: "RESET_USER_STATE";
	  };

export interface UserContextType {
	state: UserState;
	dispatch: React.Dispatch<UserAction>;
}
