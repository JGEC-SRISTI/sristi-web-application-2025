"use client";

import React from "react";
import classNames from "classnames";
import Link from "next/link";
// import UniqueForm from "@/components/ui/creat-account-form";
import { useSession } from "@/contexts/SessionContext";
import { joinTeam } from "@/lib/teams/join-team";

function JoinTeamPage() {
	const { user } = useSession();

	if (!user) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="p-8 text-center">
					<p className="text-green-300">Please sign in to join a team.</p>
				</div>
			</div>
		);
	}

	return (
		<div
			className={classNames(
				"scrollbar-hide w-full overflow-x-hidden overflow-y-scroll scroll-smooth",
				"flex items-center justify-center p-4"
			)}
		>
			{/* Background decoration */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-3xl"></div>
				<div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl"></div>
				<div className="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-400/10 to-blue-400/10 blur-2xl"></div>
			</div>

			{/* Glass card */}
			<form
				className={classNames(
					"relative z-10 w-full max-w-md rounded-xl p-8",
					"bg-white/10 backdrop-blur-2xl",
					"border border-white/20 shadow-2xl",
					"before:absolute before:inset-0 before:rounded-xl",
					"before:bg-gradient-to-br before:from-white/20 before:to-transparent before:p-[1px]",
					"before:-z-10"
				)}
				onSubmit={async (e) => {
					e.preventDefault();
					// Handle form submission logic here
					try {
						await joinTeam({
							joining_code: "1Z7H-LOAU-XQSA-HKH7",
							users_id: user.id,
						});
					} catch (error) {
						console.error("Error joining team:", error);
					}
				}}
			>
				{/* Header */}
				<div className="mb-8 text-center">
					<h1 className="mb-2 text-3xl font-bold text-white">Join a Team</h1>
					<p className="text-white/70">Enter team details to join an existing team</p>
				</div>

				{/* Join form content */}
				<div className="space-y-6">
					<div>
						<label className="mb-2 block text-sm font-medium text-white/90">
							Team Code
						</label>
						<input
							type="text"
							placeholder="Enter team invitation code"
							className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm focus:border-transparent focus:ring-2 focus:ring-blue-400/50 focus:outline-none"
						/>
					</div>

					<div>
						<label className="mb-2 block text-sm font-medium text-white/90">
							Team Name (Optional)
						</label>
						<input
							type="text"
							placeholder="Verify team name"
							className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm focus:border-transparent focus:ring-2 focus:ring-blue-400/50 focus:outline-none"
						/>
					</div>

					<button
						type="submit"
						className="w-full transform rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:from-blue-600 hover:to-purple-700 focus:ring-2 focus:ring-blue-400/50 focus:outline-none"
					>
						Join Team
					</button>

					<div className="text-center">
						<p className="text-sm text-white/60">
							Don&apos;t have a team code?{" "}
							<Link
								href="/teams/create"
								className="text-blue-300 underline hover:text-blue-200"
							>
								Create a new team
							</Link>
						</p>
					</div>
				</div>
			</form>
		</div>
	);
}

export default JoinTeamPage;
