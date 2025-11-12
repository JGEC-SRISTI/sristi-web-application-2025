"use client";
import React from "react";
// import { motion } from "framer-motion";
import RegisterPage from "@/components/users/RegisterPage";
import { useUserCheck } from "@/hooks/useUserCheck";
import Loading from "@/app/loading";
import RegisterButton from "@/components/auth/register-button";
import { GlitchText } from "@/components/common/glitch-text";

const UserRegisterPage = () => {
	const { user, loading, checking } = useUserCheck();

	if (loading || checking) {
		return (
			<div className="relative min-h-screen overflow-hidden bg-black">
				<Loading />
			</div>
		);
	}

	// !Check if user is logged in
	if (!user) {
		return (
			<div className="relative min-h-screen overflow-hidden bg-transparent">
				<div className="relative z-10 flex min-h-screen items-center justify-center px-4">
					<div className="glass-card w-[85%] max-w-md p-6 text-center sm:w-full sm:p-8">
						<GlitchText>
							<div className="font-mono text-lg font-bold text-green-400 sm:text-xl">
								&gt; ACCESS_DENIED
							</div>
						</GlitchText>
						<div className="mt-4 font-mono text-sm text-green-300 sm:text-base">
							<span className="text-green-500">&gt;&gt;</span> PLEASE LOG IN TO ACCESS
							REGISTRATION PROTOCOL
						</div>
						<div className="mt-4"></div>
						<RegisterButton />
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="relative min-h-screen w-full overflow-hidden">
			<div className="relative z-10">
				<div className="container mx-auto px-2 py-8 sm:px-4">
					<RegisterPage user={user} />
				</div>
			</div>
		</div>
	);
};

export default UserRegisterPage;
