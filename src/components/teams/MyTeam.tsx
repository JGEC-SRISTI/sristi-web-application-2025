// src/components/teams/MyTeam.tsx
"use client";

import React, { useEffect, useState } from "react";
import { getTeamDetails, TeamMembership } from "@/services/teamService";
import Loading from "@/app/loading";
import { Button } from "../ui/button";
import { Check, Copy, User, Shield, Terminal, Cpu } from "lucide-react";

export default function MyTeam({ userId }: { userId: string | null }) {
	const [teamMemberships, setTeamMemberships] = useState<TeamMembership[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [copiedField, setCopiedField] = useState<string | null>(null);

	const handleCopy = (text: string, field: string) => {
		navigator.clipboard.writeText(text);
		setCopiedField(field);
		setTimeout(() => setCopiedField(null), 2000);
	};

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
			<div className="relative mt-20 min-h-screen overflow-hidden font-mono text-green-400">
				{/* Matrix background */}
				<div className="pointer-events-none absolute inset-0 opacity-5">
					<div className="matrix-bg"></div>
				</div>
				<main className="relative z-10 mx-auto max-w-4xl p-8 text-center">
					<div className="relative mb-8">
						<h1
							className="glitch mb-4 text-4xl font-bold text-green-400 md:text-5xl"
							data-text="SYSTEM_SCAN"
						>
							SYSTEM_SCAN
						</h1>
						<div className="mx-auto h-px w-64 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
					</div>
					<div className="rounded-lg border border-green-500/30 bg-black/50 p-8 backdrop-blur-sm">
						<Terminal className="mx-auto mb-4 h-16 w-16 text-green-400" />
						<p className="text-xl text-green-300">NO ACTIVE CONNECTIONS FOUND</p>
						<p className="mt-2 text-green-400/70">
							You are not currently a member of any teams.
						</p>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="relative mt-20 min-h-screen overflow-hidden font-mono text-green-400">
			{/* Enhanced Matrix background */}
			<div className="pointer-events-none absolute inset-0 opacity-10">
				<div className="matrix-rain"></div>
				{/* Grid lines */}
				<div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

				{/* Pulsing nodes */}
				<div className="absolute top-1/4 left-1/4 h-2 w-2 animate-ping rounded-full bg-green-500"></div>
				<div
					className="absolute top-3/4 left-3/4 h-1 w-1 animate-pulse rounded-full bg-green-500"
					style={{ animationDelay: "1s" }}
				></div>
				<div
					className="absolute top-2/3 left-1/6 h-1 w-1 animate-pulse rounded-full bg-green-500"
					style={{ animationDelay: "2s" }}
				></div>
			</div>

			<main className="relative z-10 mx-auto max-w-6xl p-8">
				{/* Enhanced glitch effect heading */}
				<div className="relative mb-12">
					<h1
						className="matrix-glitch mb-4 text-center text-4xl font-bold text-green-400 md:text-6xl"
						data-text="SYSTEM_CONNECTIONS"
					>
						SYSTEM_CONNECTIONS
					</h1>
					<div className="mx-auto h-px w-64 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
					<div className="mt-2 text-center text-sm text-green-400/60">
						ACTIVE_TEAM_NETWORKS: {teamMemberships.length}
					</div>
				</div>

				<div className="grid gap-6 md:grid-cols-2">
					{teamMemberships.map((membership) => {
						const team = membership.teams;
						const isError = !team;
						const isLeader = membership.team_role === "leader";

						return (
							<div
								key={membership.team_id}
								className={`relative overflow-hidden rounded-lg border-2 p-6 transition-all duration-500 ${
									isError
										? "border-red-500/50 bg-red-900/10 hover:border-red-400"
										: "border-green-500/30 bg-black/50 hover:border-green-400 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)]"
								} group backdrop-blur-sm`}
							>
								{/* Digital scan effect */}
								<div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-green-500/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></div>

								{/* Terminal header with status indicators */}
								<div className="relative mb-6 flex items-center justify-between border-b border-green-500/30 pb-3">
									<div className="flex items-center gap-3">
										<div className="flex gap-1.5">
											<div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
											<div className="h-2.5 w-2.5 rounded-full bg-yellow-500"></div>
											<div className="h-2.5 w-2.5 rounded-full bg-green-500"></div>
										</div>
										<span className="text-sm text-green-400/80">
											NETWORK_NODE
										</span>
									</div>
									<div className="flex items-center gap-2">
										{isLeader ? (
											<Shield className="h-4 w-4 text-green-400" />
										) : (
											<User className="h-4 w-4 text-blue-400" />
										)}
										<span className="text-xs text-green-400/60">
											{isLeader ? "ADMIN" : "USER"}
										</span>
									</div>
								</div>

								{team ? (
									<>
										{/* Team Name with Icon */}
										<div className="mb-4 flex items-center gap-3">
											<Cpu className="h-5 w-5 text-green-400" />
											<h2
												className={`text-2xl font-bold ${isError ? "text-red-400" : "text-green-400"}`}
											>
												{team.team_name}
											</h2>
										</div>

										{/* Role Badge */}
										<div className="mb-6">
											<span
												className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
													isLeader
														? "border-green-500/50 bg-green-500/10 text-green-400"
														: "border-blue-500/50 bg-blue-500/10 text-blue-400"
												}`}
											>
												{isLeader ? (
													<Shield className="h-3 w-3" />
												) : (
													<User className="h-3 w-3" />
												)}
												ROLE: {membership.team_role.toUpperCase()}
											</span>
										</div>

										{/* Team Data Grid */}
										<div className="space-y-4">
											{/* Access Code */}
											<div className="flex items-center justify-between rounded border border-green-500/20 bg-green-900/10 p-3">
												<div>
													<div className="text-xs text-green-400/60">
														ACCESS_CODE
													</div>
													<code className="font-mono text-green-300">
														{team.access_code}
													</code>
												</div>
												<Button
													variant="ghost"
													size="icon"
													className="h-8 w-8 min-w-8 border border-green-500/30 hover:bg-green-500/20 hover:text-green-400"
													onClick={() =>
														handleCopy(
															team.access_code || "",
															`accessCode${membership.team_id}`
														)
													}
												>
													{copiedField ===
													`accessCode${membership.team_id}` ? (
														<Check className="h-4 w-4 text-green-400" />
													) : (
														<Copy className="h-4 w-4" />
													)}
												</Button>
											</div>

											{/* Members Count */}
											<div className="flex items-center justify-between rounded border border-green-500/20 bg-green-900/10 p-3">
												<div>
													<div className="text-xs text-green-400/60">
														ACTIVE_AGENTS
													</div>
													<div className="font-mono text-green-300">
														{team.total_members}
													</div>
												</div>
												<User className="h-4 w-4 text-green-400" />
											</div>

											{/* Leader Info for members */}
											{!isLeader && team.user && (
												<div className="rounded border border-blue-500/20 bg-blue-900/10 p-3">
													<div className="text-xs text-blue-400/60">
														SYSTEM_ADMIN
													</div>
													<div className="font-mono text-blue-300">
														{team.user.first_name} {team.user.last_name}
													</div>
												</div>
											)}
										</div>

										{/* Status Footer */}
										<div className="mt-6 border-t border-green-500/20 pt-3">
											<div className="flex items-center justify-between text-xs text-green-400/60">
												<span>STATUS: ONLINE</span>
												<span>SYNC: {new Date().toLocaleTimeString()}</span>
											</div>
										</div>
									</>
								) : (
									<>
										{/* Error State */}
										<div className="text-center">
											<div className="mb-3 text-red-400">
												<Terminal className="mx-auto h-8 w-8" />
											</div>
											<h2 className="mb-2 text-xl font-bold text-red-400">
												DATA_STREAM_CORRUPTED
											</h2>
											<p className="text-red-300">
												Node ID: {membership.team_id}
											</p>
											<p className="mt-2 text-sm text-red-400/70">
												Team data stream interrupted. Please reconnect.
											</p>
										</div>
									</>
								)}
							</div>
						);
					})}
				</div>
			</main>

			<style jsx>{`
				.matrix-glitch {
					position: relative;
					text-shadow:
						2px 2px 0px #00ff00,
						-2px -2px 0px #ff0000;
					animation: glitch-animation 3s infinite;
				}

				.matrix-glitch::before {
					content: attr(data-text);
					position: absolute;
					left: -2px;
					text-shadow: -2px 0 #ff00ff;
					background: black;
					overflow: hidden;
					clip: rect(0, 900px, 0, 0);
					animation: noise-animation 3s infinite linear alternate-reverse;
				}

				.matrix-rain::before {
					content: "";
					position: absolute;
					top: -100%;
					left: 0;
					width: 100%;
					height: 100%;
					background: linear-gradient(transparent, rgba(0, 255, 0, 0.1), transparent);
					animation: matrix-rain 3s linear infinite;
				}

				@keyframes matrix-rain {
					0% {
						transform: translateY(-100%);
					}
					100% {
						transform: translateY(100%);
					}
				}

				@keyframes glitch-animation {
					0% {
						transform: translate(0);
					}
					20% {
						transform: translate(-2px, 2px);
					}
					40% {
						transform: translate(-2px, -2px);
					}
					60% {
						transform: translate(2px, 2px);
					}
					80% {
						transform: translate(2px, -2px);
					}
					100% {
						transform: translate(0);
					}
				}
			`}</style>
		</div>
	);
}
