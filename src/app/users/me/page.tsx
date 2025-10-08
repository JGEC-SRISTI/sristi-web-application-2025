"use client";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

function MePage() {
	const { user, loading, isRegistered, error, refetchUser } = useSafeUser();
	const { loading: AuthLoading } = useSession();
	const router = useRouter();

	if (loading || AuthLoading || !user) {
		return (
			<div className="flex min-h-64 items-center justify-center">
				<div className="text-lg">Loading your profile...</div>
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
		<div className="mx-auto mt-8 max-w-2xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
			<h2 className="mb-6 text-2xl font-bold text-gray-800">Your Profile</h2>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-600">Full Name</label>
						<p className="mt-1 text-lg text-gray-900">
							{user.first_name} {user.last_name}
						</p>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-600">Email</label>
						<p className="mt-1 text-lg text-gray-900">{user.email}</p>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-600">Mobile</label>
						<p className="mt-1 text-lg text-gray-900">{user.mobile_no}</p>
					</div>
				</div>

				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-600">
							Department
						</label>
						<p className="mt-1 text-lg text-gray-900">{user.department}</p>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-600">Year</label>
						<p className="mt-1 text-lg text-gray-900">{user.year}</p>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-600">College</label>
						<p className="mt-1 text-lg text-gray-900">{user.college}</p>
					</div>
				</div>
			</div>

			<div className="mt-6 border-t border-gray-200 pt-6">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{user.amount_to_be_paid > 0 && (
						<div>
							<label className="block text-sm font-medium text-gray-600">
								Paybale Amount
							</label>
							<p className="mt-1 text-lg font-semibold text-green-600 capitalize">
								{user.amount_to_be_paid}
							</p>
						</div>
					)}

					<div>
						<label className="block text-sm font-medium text-gray-600">
							Payment Status
						</label>
						<p
							className={`mt-1 text-lg font-semibold capitalize ${
								user.payment_type?.includes("complete")
									? "text-green-600"
									: "text-yellow-600"
							}`}
						>
							{user.payment_type || "Not specified"}
						</p>
					</div>
				</div>
			</div>

			<div className="mt-6 flex gap-4">
				<Link
					href="/users/edit"
					className="rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
				>
					Edit Profile
				</Link>
				{user.amount_to_be_paid > 0 ? (
					<button
						onClick={() => router.push("/payments/online")}
						className="rounded bg-gray-600 px-4 py-2 text-white transition-colors hover:bg-gray-700"
					>
						Pay Now
					</button>
				) : user.paid ? (
					<span className="rounded bg-green-600 px-4 py-2 text-white transition-colors hover:bg-gray-700">
						Verified
					</span>
				) : (
					<span className="rounded bg-gray-600 px-4 py-2 text-white transition-colors hover:bg-gray-700">
						Verification in Progress
					</span>
				)}
				<button
					onClick={() => refetchUser()}
					className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
				>
					Reload
				</button>
			</div>
		</div>
	);
}

export default MePage;
