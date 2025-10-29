"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { useToast } from "@/components/ui/toast-1";

function AuthCallbackPage() {
	const router = useRouter();
	const showToast = useToast().showToast;
	const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		const handleAuthCallback = async () => {
			try {
				// Check if we have auth parameters in the URL
				const urlParams = new URLSearchParams(window.location.search);
				console.log("URL params:", Object.fromEntries(urlParams));

				// Try to get the current session first
				try {
					const sessionResponse: any = await apiClient.getSession();

					if (sessionResponse.success && sessionResponse.data) {
						console.log("Existing session found");
						setStatus("success");

						// Redirect to register page
						setTimeout(() => {
							router.push("/users/register");
						}, 1500);
						return;
					}
				} catch (sessionError) {
					console.log("No active session, checking auth callback");
				}

				// If no session, check for auth code/tokens in URL
				if (urlParams.has("code") || window.location.hash) {
					console.log("Processing auth callback...");

					try {
						const userResponse: any = await apiClient.getAuthUser();

						if (userResponse.success && userResponse.data) {
							console.log("Authentication successful");
							setStatus("success");

							// Redirect to register page after a short delay
							setTimeout(() => {
								router.push("/users/register");
							}, 1500);
						} else {
							throw new Error("Authentication verification failed");
						}
					} catch (error: any) {
						console.error("Auth callback error:", error);
						setErrorMessage(error.message || "Authentication failed");
						setStatus("error");

						setTimeout(() => {
							router.push("/");
						}, 3000);
						return;
					}
				} else {
					// No auth parameters, redirect to home
					console.log("No auth parameters found, redirecting to home");
					setTimeout(() => {
						router.push("/");
					}, 1000);
				}
			} catch (err) {
				console.error("Callback handling error:", err);
				setErrorMessage("An unexpected error occurred.");
				setStatus("error");

				// Redirect back to home after error
				setTimeout(() => {
					router.push("/");
				}, 3000);
			}
		};

		handleAuthCallback();
	}, [router]);

	if (status === "loading") {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="rounded-lg border border-blue-500/30 bg-blue-900/20 p-8 text-center backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-400 border-t-transparent"></div>
					</div>
					<h1 className="mb-4 text-2xl font-bold text-blue-400">Authenticating...</h1>
					<p className="mb-2 text-blue-300">Please wait while we set up your session.</p>
					<p className="text-sm text-blue-300/70">You will be redirected shortly.</p>
				</div>
			</div>
		);
	}

	if (status === "success") {
		// showToast("Authentication completed successfully.", "success", "top-right");
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="rounded-lg border border-green-500/30 bg-green-900/20 p-8 text-center backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400">
							<svg
								className="h-6 w-6 text-green-900"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fillRule="evenodd"
									d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
									clipRule="evenodd"
								/>
							</svg>
						</div>
					</div>
					<h1 className="mb-4 text-2xl font-bold text-green-400">Success!</h1>
					<p className="mb-2 text-green-300">Authentication completed successfully.</p>
					<p className="text-sm text-green-300/70">Redirecting to registration...</p>
				</div>
			</div>
		);
	}

	if (status === "error") {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="rounded-lg border border-red-500/30 bg-red-900/20 p-8 text-center backdrop-blur-sm">
					<div className="mb-6 flex items-center justify-center">
						<div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-400">
							<svg
								className="h-6 w-6 text-red-900"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fillRule="evenodd"
									d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
									clipRule="evenodd"
								/>
							</svg>
						</div>
					</div>
					<h1 className="mb-4 text-2xl font-bold text-red-400">Authentication Failed</h1>
					<p className="mb-2 text-red-300">
						{errorMessage || "Something went wrong during authentication."}
					</p>
					<p className="text-sm text-red-300/70">Redirecting back to home...</p>
				</div>
			</div>
		);
	}

	return null;
}

export default AuthCallbackPage;
