"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase/client";
import { Timeline } from "@/Components/ui/timeline";
import { Button } from "@/Components/ui/button";
import { sup } from "framer-motion/client";
import { useSession } from "@/contexts/SessionContext";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/Components/ui/select";
import { title } from "process";
import { redirect } from "next/navigation";

const page = () => {
	// !Check if user is logged in
	const { user, loading } = useSession();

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
	const [packageType, setPackageType] = useState("");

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
	if (loading) return <div className="text-white">Loading...</div>;
	if (!user) return <div className="text-white">Please login to register</div>;
	console.log(user);
	const handleRegister = async () => {
		console.log(formData);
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
				package_type: formData.package,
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
		redirect("/payments");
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
			title: "Package Selection",
			content: (
				<form>
					<div className="grid grid-cols-1 gap-8">
						<Select
							onValueChange={(val) => {
								setPackageType(val);
								setFormData({
									...formData,
									package: val,
								});
							}}
						>
							<SelectTrigger className="w-[180px]">
								<SelectValue placeholder="Select Package" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="half">Half Package</SelectItem>
								<SelectItem value="full">Full Package</SelectItem>
							</SelectContent>
						</Select>
						{packageType === "half" && (
							<div className="text-md text-white">
								<Input
									type="text"
									disabled
									value="₹500"
									// className="bg-gray-800 text-white"
								/>
								<span className="text-md mr-1 rounded px-1 text-black">
									Half Package: Access to workshops and seminars.
								</span>
							</div>
						)}
						{packageType === "full" && (
							<div className="text-md text-white">
								<Input
									type="text"
									disabled
									value="₹1000"
									// className="bg-gray-800 text-white"
								/>
								<span className="text-md mr-1 rounded px-1 text-black">
									Full Package: Access to all events, workshops, seminars, and
									networking sessions.
								</span>
							</div>
						)}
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
