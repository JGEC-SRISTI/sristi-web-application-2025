"use client";
import React from "react";

import RegisterPage from "@/components/User/RegisterPage";
import { useUserCheck } from "@/hooks/useUserCheck";

const UserRegisterPage = () => {
	const { user, loading, checking } = useUserCheck();
	if (loading || checking) {
		return <div className="text-white">Loading...</div>;
	}
	// !Check if user is logged in
	if (!user) {
		return <div className="text-white">Please log in to register</div>;
	}

	return (
		<div className="relative w-full overflow-x-hidden">
			<RegisterPage user={user} />
		</div>
	);
};

export default UserRegisterPage;
