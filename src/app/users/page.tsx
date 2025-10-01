"use client";
import { useSession } from "@/contexts/SessionContext";
import React from "react";

function Page() {
	const { user, loading } = useSession();
	console.log(user);
	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="rounded-lg border border-blue-500/30 bg-blue-900/20 p-8 text-center backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-400 border-t-transparent"></div>
					</div>
					<h1 className="mb-4 text-2xl font-bold text-blue-400">Loading...</h1>
					<p className="text-sm text-blue-300/70">
						Please wait while we fetch your data.
					</p>
				</div>
			</div>
		);
	}
	if (!user) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="rounded-lg border border-red-500/30 bg-red-900/20 p-8 text-center backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="h-12 w-12 animate-spin rounded-full border-4 border-red-400 border-t-transparent"></div>
					</div>
					<h1 className="mb-4 text-2xl font-bold text-red-400">Access Denied</h1>
					<p className="mb-2 text-red-300">You must be logged in to access this page.</p>
					<p className="text-sm text-red-300/70">Please log in and try again.</p>
				</div>
			</div>
		);
	}
	return <div className="text-white">All Users</div>;
}

export default Page;
