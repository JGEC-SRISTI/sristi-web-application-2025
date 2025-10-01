"use client";
import React, { useEffect, useState } from "react";

import { userUserCheck } from "@/hooks/userUserCheck";
import RegisterPage from "@/Components/User/RegisterPage";

const UserRegisterPage = () => {
	const { user, loading, checking } = userUserCheck();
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
