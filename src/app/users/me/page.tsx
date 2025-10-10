"use client";
import Loading from "@/app/loading";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

function MePage() {
	const { user, loading, isRegistered, error, refetchUser } = useSafeUser();
	const { loading: AuthLoading } = useSession();
	const router = useRouter();
	console.log(user);
	if (loading || AuthLoading || !user) {
		return (
			<div className="flex min-h-64 items-center justify-center">
				<Loading />
			</div>
		);
	}
	if (error) {
		return (
			<div className="mx-auto mt-8 max-w-md rounded-lg border border-red-200 bg-red-50 p-6">
				<h2 className="mb-2 text-xl font-semibold text-red-800">Error</h2>
				<p className="mb-4 text-red-600">Failed to load user data: {error}</p>
				<button
					onClick={() => window.location.reload()}
					className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
				>
					Try Again
				</button>
			</div>
		);
	}
	if (loading || AuthLoading || !isRegistered || !user) {
		return (
			<div className="mx-auto mt-8 max-w-md rounded-lg border border-blue-200 bg-blue-50 p-6 text-center">
				<h2 className="mb-2 text-xl font-semibold text-blue-800">Profile Not Found</h2>
				<p className="mb-4 text-blue-600">
					It looks like you have not completed your registration yet.
				</p>
				<div className="space-y-3">
					<Link
						href="/users/register"
						className="block w-full rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
					>
						Complete Registration
					</Link>
					<Link
						href="/"
						className="block w-full rounded bg-gray-600 px-4 py-2 text-white transition-colors hover:bg-gray-700"
					>
						Return to Home
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="mx-auto mt-8 max-w-2xl rounded-lg border border-green-400 bg-black p-6 shadow-lg shadow-green-500/20 backdrop-blur-sm">
			<div className="relative mb-6 overflow-hidden rounded-lg border border-green-400 bg-black p-4">
				<h2 className="matrix-text animate-pulse text-2xl font-bold text-green-400">
					<span className="matrix-fall">P</span>
					<span className="matrix-fall" style={{ animationDelay: "0.1s" }}>
						R
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.2s" }}>
						O
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.3s" }}>
						F
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.4s" }}>
						I
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.5s" }}>
						L
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.6s" }}>
						E
					</span>
				</h2>
				<div className="matrix-scan absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="space-y-4">
					<div className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm">
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							FULL_NAME
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg text-green-400"
							style={{ animationDelay: "0.7s" }}
						>
							{user.first_name} {user.last_name}
						</p>
					</div>

					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.2s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							EMAIL
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg break-all text-green-400"
							style={{ animationDelay: "0.9s" }}
						>
							{user.email}
						</p>
					</div>

					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.4s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							MOBILE
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg text-green-400"
							style={{ animationDelay: "1.1s" }}
						>
							{user.mobile_no}
						</p>
					</div>
				</div>

				<div className="space-y-4">
					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.1s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							DEPARTMENT
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg text-green-400"
							style={{ animationDelay: "0.8s" }}
						>
							{user.department}
						</p>
					</div>

					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.3s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							YEAR
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg text-green-400"
							style={{ animationDelay: "1.0s" }}
						>
							{user.yearOfStudy}
						</p>
					</div>

					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.5s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							COLLEGE
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-lg text-green-400"
							style={{ animationDelay: "1.2s" }}
						>
							{user.college}
						</p>
					</div>
				</div>
			</div>

			<div className="mt-6 border-t border-green-400/30 pt-6">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{user.amount_to_be_paid > 0 && (
						<div
							className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
							style={{ animationDelay: "0.6s" }}
						>
							<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
								PAYABLE_AMOUNT
							</label>
							<p
								className="text-glow matrix-type mt-1 font-mono text-lg font-semibold text-green-400 capitalize"
								style={{ animationDelay: "1.3s" }}
							>
								{user.amount_to_be_paid}
							</p>
						</div>
					)}

					<div
						className="matrix-reveal rounded border border-green-600/50 bg-black/50 p-3 backdrop-blur-sm"
						style={{ animationDelay: "0.7s" }}
					>
						<label className="matrix-glitch block font-mono text-sm font-medium text-green-300">
							PAYMENT_STATUS
						</label>
						<p
							className={`text-glow matrix-type mt-1 font-mono text-lg font-semibold capitalize ${
								user.payment_type?.includes("complete")
									? "text-green-400"
									: "text-yellow-400"
							}`}
							style={{ animationDelay: "1.4s" }}
						>
							{user.payment_type || "NOT_SPECIFIED"}
						</p>
					</div>
				</div>
			</div>

			<div className="mt-6 flex flex-wrap gap-3">
				<Link
					href="/users/edit"
					className="matrix-button rounded border border-green-400 bg-black px-4 py-2 font-mono text-green-400 transition-all hover:bg-green-400 hover:text-black hover:shadow-lg hover:shadow-green-400/30"
					style={{ animationDelay: "1.5s" }}
				>
					EDIT_PROFILE
				</Link>
				{user.amount_to_be_paid > 0 ? (
					<button
						onClick={() => router.push("/payments/online")}
						className="matrix-button rounded border border-yellow-400 bg-black px-4 py-2 font-mono text-yellow-400 transition-all hover:bg-yellow-400 hover:text-black hover:shadow-lg hover:shadow-yellow-400/30"
						style={{ animationDelay: "1.6s" }}
					>
						PAY_NOW
					</button>
				) : user.paid ? (
					<span
						className="matrix-button rounded border border-green-400 bg-green-400/10 px-4 py-2 font-mono text-green-400"
						style={{ animationDelay: "1.6s" }}
					>
						VERIFIED
					</span>
				) : (
					<span
						className="matrix-button rounded border border-gray-400 bg-gray-400/10 px-4 py-2 font-mono text-gray-400"
						style={{ animationDelay: "1.6s" }}
					>
						VERIFICATION_IN_PROGRESS
					</span>
				)}
				<button
					onClick={() => refetchUser()}
					className="matrix-button rounded border border-red-400 bg-black px-4 py-2 font-mono text-red-400 transition-all hover:bg-red-400 hover:text-black hover:shadow-lg hover:shadow-red-400/30"
					style={{ animationDelay: "1.7s" }}
				>
					RELOAD
				</button>
			</div>
		</div>
	);
}

export default MePage;
