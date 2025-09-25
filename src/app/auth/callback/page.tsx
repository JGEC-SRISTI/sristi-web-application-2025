"use client";

import React from "react";

function AuthCallbackPage() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
			<div className="rounded-lg border border-green-500/30 bg-green-900/20 p-8 text-center backdrop-blur-sm">
				<div className="mb-6 flex items-center justify-center">
					<div className="h-12 w-12 animate-spin rounded-full border-4 border-green-400 border-t-transparent"></div>
				</div>
				<h1 className="mb-4 text-2xl font-bold text-green-400">Authenticating...</h1>
				<p className="mb-2 text-green-300">Please wait while we set up your session.</p>
				<p className="text-sm text-green-300/70">You will be redirected shortly.</p>
			</div>
		</div>
	);
}

export default AuthCallbackPage;
