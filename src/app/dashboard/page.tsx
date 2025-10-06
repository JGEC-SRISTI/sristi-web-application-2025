"use client";

import React from "react";
import { useSession } from "@/contexts/SessionContext";

function Dashboard() {
	const { user, signOut, error } = useSession();

	const handleSignOut = () => {
		signOut().then(() => {
			window.location.href = "/";
		});
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 p-8">
			<div className="mx-auto max-w-4xl">
				<div className="mb-8 rounded-lg border border-gray-700 bg-gray-800/50 p-8 backdrop-blur-sm">
					<h1 className="mb-6 text-3xl font-bold text-green-400">Dashboard</h1>

					{error && (
						<div className="mb-6 rounded-lg border border-red-500/30 bg-red-900/20 p-4">
							<p className="text-red-300">Error: {error}</p>
						</div>
					)}

					<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
						{/* User Info Card */}
						<div className="rounded-lg border border-gray-600 bg-gray-700/30 p-6">
							<h2 className="mb-4 text-xl font-semibold text-white">
								User Information
							</h2>
							<div className="space-y-3">
								<div>
									<label className="text-sm text-gray-400">Email:</label>
									<p className="text-white">{user?.email || "N/A"}</p>
								</div>
								<div>
									<label className="text-sm text-gray-400">User ID:</label>
									<p className="font-mono text-sm text-white">
										{user?.id || "N/A"}
									</p>
								</div>
								<div>
									<label className="text-sm text-gray-400">Last Sign In:</label>
									<p className="text-white">
										{user?.last_sign_in_at
											? new Date(user.last_sign_in_at).toLocaleDateString()
											: "N/A"}
									</p>
								</div>
							</div>
						</div>

						{/* Session Info Card */}
						<div className="rounded-lg border border-gray-600 bg-gray-700/30 p-6">
							<h2 className="mb-4 text-xl font-semibold text-white">
								Session Status
							</h2>
							<div className="space-y-3">
								<div className="flex items-center space-x-2">
									<div className="h-3 w-3 rounded-full bg-green-400"></div>
									<span className="text-green-300">Active Session</span>
								</div>
								<div>
									<label className="text-sm text-gray-400">Provider:</label>
									<p className="text-white">Google OAuth</p>
								</div>
								<div>
									<label className="text-sm text-gray-400">Created At:</label>
									<p className="text-white">
										{user?.created_at
											? new Date(user.created_at).toLocaleDateString()
											: "N/A"}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className="mt-8 flex flex-wrap gap-4">
						<button
							onClick={handleSignOut}
							className="rounded-lg bg-red-600 px-6 py-2 text-white transition-colors hover:bg-red-700"
						>
							Sign Out
						</button>
						<button
							onClick={() => window.location.reload()}
							className="rounded-lg bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700"
						>
							Refresh Session
						</button>
					</div>
				</div>

				{/* Feature Cards */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					<div className="rounded-lg border border-gray-700 bg-gray-800/30 p-6 text-center">
						<h3 className="mb-2 text-lg font-semibold text-white">Events</h3>
						<p className="mb-4 text-gray-400">Manage and view tech events</p>
						<button className="w-full rounded bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700">
							View Events
						</button>
					</div>

					<div className="rounded-lg border border-gray-700 bg-gray-800/30 p-6 text-center">
						<h3 className="mb-2 text-lg font-semibold text-white">Profile</h3>
						<p className="mb-4 text-gray-400">Update your profile settings</p>
						<button
							onClick={() => {
								window.location.href = "/users/me";
							}}
							className="w-full rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
						>
							View Profile
						</button>
					</div>

					<div className="rounded-lg border border-gray-700 bg-gray-800/30 p-6 text-center">
						<h3 className="mb-2 text-lg font-semibold text-white">Registrations</h3>
						<p className="mb-4 text-gray-400">View your event registrations</p>
						<button className="w-full rounded bg-purple-600 px-4 py-2 text-white transition-colors hover:bg-purple-700">
							My Registrations
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Dashboard;
