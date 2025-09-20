import Input from "@/Components/Input";
import React from "react";

const page = () => {
	return (
		<form className="mx-auto mt-10 flex max-w-md flex-col gap-4">
			<h1>Register Page</h1>
			<Input type="text" placeholder="Username" />
			<Input type="text" placeholder="First Name" />
			<Input type="text" placeholder="Last Name" />
			<Input type="text" placeholder="College" />
			<Input type="number" placeholder="Year" />
			<Input type="text" placeholder="Dept" />
			<Input type="tel" placeholder="Phone NUmber" />

			<button
				type="submit"
				className="rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
			>
				Register
			</button>
		</form>
	);
};

export default page;
