// src/components/teams/MyTeam.tsx
"use client";

import React, { useEffect, useState } from "react";
import { getTeamDetails, TeamMembership } from "@/services/teamService";
import Loading from "@/app/loading";

export default function MyTeam({ userId }: { userId: string | null }) {
	const [teamMemberships, setTeamMemberships] = useState<TeamMembership[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!userId) return;

		async function fetchTeams() {
			try {
				const teams = await getTeamDetails(userId!);
				setTeamMemberships(teams);
			} catch (err) {
				setError(
					err instanceof Error
						? err.message
						: "An unknown error occurred while fetching team data."
				);
			} finally {
				setLoading(false);
			}
		}

		fetchTeams();
	}, [userId]);

	if (loading) return <Loading />;

	if (error) {
		return (
			<main style={{ padding: "2rem", color: "red" }}>
				<h1>Error</h1>
				<p>{error}</p>
			</main>
		);
	}

	if (teamMemberships.length === 0) {
		return (
			<main style={{ padding: "2rem" }}>
				<h1>My Team</h1>
				<p>You are not currently a member of any teams.</p>
			</main>
		);
	}

	return (
		<div className="relative mt-20 min-h-screen overflow-hidden font-mono text-green-400">
			{/* Matrix background elements */}
			<div className="pointer-events-none absolute inset-0 opacity-10">
				<div className="absolute left-1/5 h-full w-px bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
				<div className="absolute left-2/5 h-full w-px bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
				<div className="absolute left-3/5 h-full w-px bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
				<div className="absolute left-4/5 h-full w-px bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>

				{/* Pulsing dots */}
				<div className="absolute top-1/5 left-1/6 h-1 w-1 animate-pulse rounded-full bg-green-500"></div>
				<div
					className="absolute top-3/5 left-3/4 h-1 w-1 animate-pulse rounded-full bg-green-500"
					style={{ animationDelay: "1s" }}
				></div>
				<div
					className="absolute top-4/5 left-1/3 h-1 w-1 animate-pulse rounded-full bg-green-500"
					style={{ animationDelay: "2s" }}
				></div>
			</div>

			<main className="relative z-10 mx-auto max-w-6xl p-8">
				{/* Glitch effect heading */}
				<div className="relative mb-8">
					<h1
						className="glitch mb-4 text-center text-4xl font-bold text-green-400 md:text-5xl"
						data-text="My Teams"
					>
						My Teams
					</h1>
					<div className="mx-auto h-px w-48 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
				</div>

				<div className="flex flex-col gap-6 p-6">
					{teamMemberships.map((membership) => {
						const team = membership.teams;
						const isError = !team;

						return (
							<div
								key={membership.team_id}
								className={`relative overflow-hidden rounded-lg border p-6 transition-all duration-300 ${
									isError
										? "border-red-500 bg-red-900/10 hover:border-red-400"
										: "border-green-500 bg-black/70 hover:border-green-400"
								} group hover:-translate-y-1 hover:shadow-lg`}
							>
								{/* Scanning light effect on hover */}
								<div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-green-500/10 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>

								{/* Terminal header */}
								<div className="mb-4 flex items-center">
									<div className="flex gap-2">
										<div className="h-3 w-3 rounded-full bg-red-500"></div>
										<div className="h-3 w-3 rounded-full bg-yellow-500"></div>
										<div className="h-3 w-3 rounded-full bg-green-500"></div>
									</div>
									<span className="ml-4 text-sm text-gray-400">TEAM_SYSTEM</span>
								</div>

								{team ? (
									<>
										<h2
											className={`mb-2 text-2xl font-bold ${isError ? "text-red-400" : "text-green-400"}`}
										>
											{team.team_name}
										</h2>
										<p className="mb-2">
											<strong
												className={
													isError ? "text-red-400" : "text-green-400"
												}
											>
												My Role:
											</strong>{" "}
											{membership.team_role}
										</p>
										<div className="my-4 h-px w-full bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
										<div className="space-y-2">
											<p>
												<strong
													className={
														isError ? "text-red-400" : "text-green-400"
													}
												>
													Access Code:
												</strong>{" "}
												<code className="rounded bg-green-900/30 px-2 py-1 text-green-300">
													{team.access_code}
												</code>
											</p>
											<p>
												<strong
													className={
														isError ? "text-red-400" : "text-green-400"
													}
												>
													Members:
												</strong>{" "}
												{team.total_members}
											</p>
											{membership.team_role === "member" && (
												<p>
													<strong
														className={
															isError
																? "text-red-400"
																: "text-green-400"
														}
													>
														Leader:
													</strong>{" "}
													{team.user?.first_name} {team.user?.last_name}
												</p>
											)}
										</div>
									</>
								) : (
									<>
										<h2 className="mb-2 text-2xl font-bold text-red-400">
											Team Data Missing
										</h2>
										<p className="text-red-300">
											Your membership record (ID: {membership.team_id})
											exists, but the associated team details could not be
											found.
										</p>
									</>
								)}
							</div>
						);
					})}
				</div>
			</main>
		</div>
	);
}
