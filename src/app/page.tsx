"use client";

import RegisterButton from "@/components/auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import React from "react";
import Loading from "./loading";

function Homepage() {
	const { user, loading } = useSession();
	if (loading) {
		return <Loading />;
	}
	console.log(user);
	return (
		<>
			<div className="grid h-full w-full place-content-center text-center text-white">
				This is the Home page
				{!user && <RegisterButton />}
			</div>
		</>
	);
}

export default Homepage;
