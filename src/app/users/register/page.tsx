"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase/client";
import { Timeline } from "@/Components/ui/timeline";
import { Button } from "@/Components/ui/button";
import { sup } from "framer-motion/client";
import { useSession } from "@/contexts/SessionContext";

const page = () => {
	// !Check if user is logged in

	// const conflictCheck = async () => {
	// 	const { data: UserData, error } = await supabase.auth.getSession();

	// 	if (!UserData?.session) {
	// 		console.log("User not logged in");
	// 		return false;
	// 	}

	// 	if (error) {
	// 		console.error("Error fetching user session:", error.message);
	// 		return false;
	// 	}
	// };

	const [formData, setFormData] = useState({
		username: "",
		firstName: "",
		lastName: "",
		mobileNumber: "",
		department: "",
		yearOfStudy: "",
		collegeName: "",
		package: "",
	});
	const { user } = useSession();
	if (!user) return <div className="text-white">Please login to register</div>;
	console.log(user);
	const handleRegister = async () => {
		// console.log(formData);
		// return new Promise((resolve) => {
		// 	// alert("Registered Successfully!");
		// 	setTimeout(resolve, 4000);
		// });
		if (formData.mobileNumber.length != 10) {
			alert("Please enter a valid 10-digit mobile number");
			return;
		}

		const { data, error } = await supabase.from("saved_user_data").insert([
			{
				username: formData.username,
				first_name: formData.firstName,
				last_name: formData.lastName,
				email: user?.email,
				mobile_no: formData.mobileNumber,
				department: formData.department,
				year: formData.yearOfStudy,
				college: formData.collegeName,
				package: formData.package,
			},
		]);

		if (error) {
			console.error("Error inserting data:", error);
			// alert("Error registering user. Please try again.");
			return;
		}
		console.log("Data inserted successfully:", data);
		// alert("Registered Successfully!");
		setFormData({
			username: "",
			firstName: "",
			lastName: "",
			mobileNumber: "",
			department: "",
			yearOfStudy: "",
			collegeName: "",
			package: "",
		});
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
		{
			title: "Package Details",
			content: (
				<form>
					<div className="grid grid-cols-1 gap-8">
						<Input
							type="text"
							placeholder="Package"
							name="package"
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
	return (
		<div className="relative w-full overflow-x-hidden">
			<Timeline data={data} />
		</div>
	);
};

export default page;
