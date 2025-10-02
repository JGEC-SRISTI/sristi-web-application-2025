"use client";
import React, { useState } from "react";
// import { Button } from "/ui/button";
// import { Input } from "../ui/input";
import { registerUser } from "@/services/userService";
// import { Timeline } from "../ui/timeline";
import { userForm } from "../../types/UserTypes";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Timeline } from "../ui/timeline";

const RegisterPage = ({ user }: { user: User | null }) => {
	const router = useRouter();
	const [formData, setFormData] = useState<userForm>({
		username: "",
		firstName: "",
		lastName: "",
		mobileNumber: "",
		department: "",
		yearOfStudy: "",
		collegeName: "",
		package: "full",
	});
	if (!user) {
		return <div className="text-white">Please log in to register</div>;
	}

	const handleRegister = async () => {
		if (formData.collegeName === "notJGEC") {
			formData.package = "notJGEC";
		}
		if (formData.mobileNumber.length != 10) {
			alert("Please enter a valid 10-digit mobile number");
			return;
		}
		try {
			console.log("Register calleeds");
			await registerUser(user, formData);
			router.push("/payments");
		} catch (error) {
			console.log(error);
		}
	};

	const data = [
		{
			title: "Personal Information",
			content: (
				<form>
					<div className="grid grid-cols-1 gap-8">
						<Input
							type="text"
							placeholder="Username"
							name="username"
							value={formData.username}
							onChange={(e) => setFormData({ ...formData, username: e.target.value })}
						/>
						<Input
							type="text"
							placeholder="First Name"
							name="firstName"
							value={formData.firstName}
							onChange={(e) =>
								setFormData({ ...formData, firstName: e.target.value })
							}
						/>
						<Input
							type="text"
							placeholder="Last Name"
							name="lastName"
							value={formData.lastName}
							onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
						/>
						<Input
							type="tel"
							placeholder="Mobile Number"
							name="mobileNumber"
							value={formData.mobileNumber}
							onChange={(e) =>
								setFormData({ ...formData, mobileNumber: e.target.value })
							}
						/>
					</div>
				</form>
			),
		},

		{
			title: "Department Details",
			content: (
				<form>
					<div className="grid grid-cols-1 gap-8">
						<Input
							type="text"
							placeholder="Department"
							name="department"
							value={formData.department}
							onChange={(e) =>
								setFormData({ ...formData, department: e.target.value })
							}
						/>
						<Input
							type="text"
							placeholder="Year of Study"
							name="yearOfStudy"
							value={formData.yearOfStudy}
							onChange={(e) =>
								setFormData({ ...formData, yearOfStudy: e.target.value })
							}
						/>
						<Input
							type="text"
							placeholder="College Name"
							name="collegeName"
							value={formData.collegeName}
							onChange={(e) =>
								setFormData({ ...formData, collegeName: e.target.value })
							}
						/>
					</div>
				</form>
			),
		},
		// {
		// 	title: "Package Selection",
		// 	content: (
		// 		<form>
		// 			<div className="grid grid-cols-1 gap-8">
		// 				<Select
		// 					onValueChange={(val) => {
		// 						setPackageType(val);
		// 						setFormData({
		// 							...formData,
		// 							package: val,
		// 						});
		// 					}}
		// 				>
		// 					<SelectTrigger className="w-[180px]">
		// 						<SelectValue placeholder="Select Package" />
		// 					</SelectTrigger>
		// 					<SelectContent>
		// 						<SelectItem value="half">Half Package</SelectItem>
		// 						<SelectItem value="full">Full Package</SelectItem>
		// 					</SelectContent>
		// 				</Select>
		// 			</div>
		// 		</form>
		// 	),
		// },
		{
			title: "Register",
			content: (
				<div className="justify-left flex h-40 w-full items-center">
					<Button onClick={handleRegister}>
						<span className="text-lg font-semibold">Register Now</span>
					</Button>
				</div>
			),
		},
	];
	return <Timeline data={data} />;
};

export default RegisterPage;
