"use client";

import { useSession } from "@/contexts/SessionContext";
import React, { useState, useEffect } from "react";

function MySessionPage() {
	const { session, user, loading, error, isAuthenticated } = useSession();
	const [isClient, setIsClient] = useState(false);

	// Ensure we're on the client side
	useEffect(() => {
		setIsClient(true);
	}, []);

	if (loading) {
		return (
			<div className="grid h-full w-full grid-cols-1 grid-rows-1 place-items-center text-white">
				<div className="text-center">
					<div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-400 border-t-transparent"></div>
					<p className="text-green-300">Loading session data...</p>
				</div>
			</div>
		);
	}

	if (!isClient) {
		return (
			<div className="grid h-full w-full grid-cols-1 grid-rows-1 place-items-center text-white">
				<div className="text-center">
					<p className="text-green-300">Initializing client...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 p-8">
			<div className="mx-auto max-w-6xl">
				<h1 className="mb-8 text-center text-3xl font-bold text-green-400">
					Session Debug Information
				</h1>

				{error && (
					<div className="mb-6 rounded-lg border border-red-500/30 bg-red-900/20 p-4">
						<h2 className="mb-2 font-semibold text-red-400">Session Error:</h2>
						<p className="text-red-300">{error}</p>
					</div>
				)}

				{/* Session Status Summary */}
				<div className="mt-8 rounded-lg border border-gray-700 bg-gray-800/50 p-6 backdrop-blur-sm">
					<h2 className="mb-4 flex items-center text-xl font-semibold text-white">
						<span className="mr-3 h-3 w-3 rounded-full bg-purple-400"></span>
						Session Status Summary
					</h2>
					<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
						<div className="rounded-lg bg-gray-700/30 p-4">
							<div className="mb-1 text-sm text-gray-400">Authentication Status</div>
							<div
								className={`text-lg font-semibold ${isAuthenticated ? "text-green-400" : "text-red-400"}`}
							>
								{isAuthenticated ? "✓ Authenticated" : "✗ Not Authenticated"}
							</div>
						</div>
						<div className="rounded-lg bg-gray-700/30 p-4">
							<div className="mb-1 text-sm text-gray-400">User Email</div>
							<div className="text-lg font-semibold text-white">
								{user?.email || "N/A"}
							</div>
						</div>
						<div className="rounded-lg bg-gray-700/30 p-4">
							<div className="mb-1 text-sm text-gray-400">Session Expires</div>
							<div className="text-lg font-semibold text-white">
								{session?.expires_at
									? new Date(session.expires_at * 1000).toLocaleString()
									: "N/A"}
							</div>
						</div>
					</div>
				</div>

				{/* Raw Data (Fallback) */}
				<div className="mt-8 rounded-lg border border-gray-700 bg-gray-800/50 p-6 backdrop-blur-sm">
					<h2 className="mb-4 flex items-center text-xl font-semibold text-white">
						<span className="mr-3 h-3 w-3 rounded-full bg-yellow-400"></span>
						Raw Data (Fallback)
					</h2>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
						<div>
							<h3 className="mb-2 font-medium text-white">Session (JSON)</h3>
							<pre className="scrollbar-hide max-h-80 overflow-auto rounded bg-gray-900/50 p-4 text-sm text-gray-300">
								{JSON.stringify(session, null, 2)}
							</pre>
						</div>
						<div>
							<h3 className="mb-2 font-medium text-white">User (JSON)</h3>
							<pre className="scrollbar-hide max-h-80 overflow-auto rounded bg-gray-900/50 p-4 text-sm text-gray-300">
								{JSON.stringify(user, null, 2)}
							</pre>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default MySessionPage;
