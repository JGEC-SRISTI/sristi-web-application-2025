"use client";

import RegisterButton from "@/components/auth/register-button";
import React from "react";

function Homepage() {
	return (
		<>
			<div className="grid h-full w-full place-content-center text-center text-white">
				This is the Home page
				<RegisterButton />
			</div>
		</>
	);
}

export default Homepage;
