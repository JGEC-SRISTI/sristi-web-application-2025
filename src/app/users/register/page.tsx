"use client";
import React from "react";
import { motion } from "framer-motion";
import RegisterPage from "@/components/users/RegisterPage";
import { useUserCheck } from "@/hooks/useUserCheck";
import Loading from "@/app/loading";

const GlitchText = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="relative inline-block">
			{/* Main text */}
			<span className="glitch-main relative z-10 text-green-400">{children}</span>

			{/* Glitch layers */}
			<span className="glitch-red absolute top-0 left-0 text-red-400 opacity-0">
				{children}
			</span>

			<span className="glitch-blue absolute top-0 left-0 text-blue-400 opacity-0">
				{children}
			</span>

			<style jsx>{`
				@keyframes glitch-animation {
					0% {
						transform: translate(0);
						text-shadow:
							2px 0 green,
							-2px 0 green;
					}
					10% {
						transform: translate(-2px, 1px);
						text-shadow:
							4px 0 red,
							-4px 0 blue;
					}
					20% {
						transform: translate(2px, -1px);
						text-shadow:
							-3px 0 blue,
							3px 0 red;
					}
					30% {
						transform: translate(-1px, 2px);
						text-shadow:
							2px 0 green,
							-2px 0 green;
					}
					40% {
						transform: translate(1px, -2px);
						text-shadow:
							3px 0 red,
							-3px 0 blue;
					}
					50% {
						transform: translate(-2px, -1px);
						text-shadow:
							-4px 0 blue,
							4px 0 red;
					}
					60% {
						transform: translate(2px, 1px);
						text-shadow:
							2px 0 green,
							-2px 0 green;
					}
					70% {
						transform: translate(-1px, -2px);
						text-shadow:
							3px 0 red,
							-3px 0 blue;
					}
					80% {
						transform: translate(1px, 2px);
						text-shadow:
							-3px 0 blue,
							3px 0 red;
					}
					90% {
						transform: translate(-2px, 1px);
						text-shadow:
							4px 0 red,
							-4px 0 blue;
					}
					100% {
						transform: translate(0);
						text-shadow:
							2px 0 green,
							-2px 0 green;
					}
				}

				@keyframes glitch-opacity {
					0% {
						opacity: 0;
						transform: translate(0);
					}
					2% {
						opacity: 0.8;
						transform: translate(-3px, 2px);
					}
					4% {
						opacity: 0;
						transform: translate(0);
					}
					8% {
						opacity: 0;
						transform: translate(0);
					}
					10% {
						opacity: 0.7;
						transform: translate(3px, -2px);
					}
					12% {
						opacity: 0;
						transform: translate(0);
					}
					18% {
						opacity: 0;
						transform: translate(0);
					}
					20% {
						opacity: 0.9;
						transform: translate(-2px, 3px);
					}
					22% {
						opacity: 0;
						transform: translate(0);
					}
					28% {
						opacity: 0;
						transform: translate(0);
					}
					30% {
						opacity: 0.6;
						transform: translate(2px, -3px);
					}
					32% {
						opacity: 0;
						transform: translate(0);
					}
					38% {
						opacity: 0;
						transform: translate(0);
					}
					40% {
						opacity: 0.8;
						transform: translate(-3px, -2px);
					}
					42% {
						opacity: 0;
						transform: translate(0);
					}
					48% {
						opacity: 0;
						transform: translate(0);
					}
					50% {
						opacity: 0.7;
						transform: translate(3px, 2px);
					}
					52% {
						opacity: 0;
						transform: translate(0);
					}
					58% {
						opacity: 0;
						transform: translate(0);
					}
					60% {
						opacity: 0.9;
						transform: translate(-2px, -3px);
					}
					62% {
						opacity: 0;
						transform: translate(0);
					}
					68% {
						opacity: 0;
						transform: translate(0);
					}
					70% {
						opacity: 0.6;
						transform: translate(2px, 3px);
					}
					72% {
						opacity: 0;
						transform: translate(0);
					}
					78% {
						opacity: 0;
						transform: translate(0);
					}
					80% {
						opacity: 0.8;
						transform: translate(-3px, 2px);
					}
					82% {
						opacity: 0;
						transform: translate(0);
					}
					88% {
						opacity: 0;
						transform: translate(0);
					}
					90% {
						opacity: 0.7;
						transform: translate(3px, -2px);
					}
					92% {
						opacity: 0;
						transform: translate(0);
					}
					98% {
						opacity: 0;
						transform: translate(0);
					}
					100% {
						opacity: 0;
						transform: translate(0);
					}
				}

				.glitch-main {
					animation: glitch-animation 2s ease-in-out infinite;
					display: inline-block;
				}

				.glitch-red {
					animation: glitch-opacity 3s ease-in-out infinite;
					animation-delay: 0.1s;
				}

				.glitch-blue {
					animation: glitch-opacity 3.5s ease-in-out infinite;
					animation-delay: 0.3s;
				}

				/* Optional: Add a subtle filter for more digital distortion */
				.glitch-main {
					filter: contrast(1.2);
				}
			`}</style>
		</div>
	);
};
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
				<div className="relative z-10 flex min-h-screen items-center justify-center">
					<div className="glass-card mx-4 max-w-md p-8 text-center">
						<GlitchText>
							<div className="font-mono text-xl font-bold text-green-400">
								&gt; ACCESS_DENIED
							</div>
						</GlitchText>
						<div className="mt-4 font-mono text-green-300">
							<span className="text-green-500">&gt;&gt;</span> PLEASE LOG IN TO ACCESS
							REGISTRATION PROTOCOL
						</div>
						<div className="mt-6 animate-pulse text-green-400">
							<span className="text-green-500">&gt;</span> AWAITING_CREDENTIALS
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="relative min-h-screen w-full overflow-hidden">
			{/* Main content */}
			<div className="relative z-10">
				{/* Matrix-style header */}

				{/* Registration form */}
				<div className="container mx-auto px-4 py-8">
					<RegisterPage user={user} />
				</div>
			</div>

			<style jsx>{`
				.glass-card {
					background: rgba(0, 20, 0, 0.3);
					backdrop-filter: blur(12px);
					border: 1px solid rgba(0, 255, 0, 0.3);
					border-radius: 8px;
					box-shadow:
						0 8px 32px rgba(0, 255, 0, 0.1),
						inset 0 1px 0 rgba(255, 255, 255, 0.1);
				}
			`}</style>
		</div>
	);
};

export default UserRegisterPage;
