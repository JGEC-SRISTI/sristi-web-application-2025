"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/contexts/SessionContext";
import { MyTeam } from "@/lib/teams/my-teams";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import {
	Users,
	Crown,
	Plus,
	Search,
	UserPlus,
	Calendar,
	Settings,
	Loader2,
	Trophy,
	ArrowRight,
	Binary,
	Shield,
} from "lucide-react";
import RegisterButton from "@/components/auth/register-button";
import { GlitchText } from "@/components/common/glitch-text";

gsap.registerPlugin(TextPlugin);

export default function MyTeamsPage() {
	const router = useRouter();
	const { session, user, loading: sessionLoading } = useSession();
	const titleRef = useRef<HTMLHeadingElement>(null);
	const [teams, setTeams] = useState<MyTeam[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>("");
	const [searchQuery, setSearchQuery] = useState<string>("");

	useEffect(() => {
		if (!sessionLoading) {
			if (session?.user?.id && user) {
				fetchMyTeams();
			} else {
				// No session, stop loading immediately
				setLoading(false);
			}
		}
	}, [session, user, sessionLoading]);

	useEffect(() => {
		// Matrix-style title animation
		if (titleRef.current) {
			gsap.fromTo(
				titleRef.current,
				{ opacity: 0 },
				{
					opacity: 1,
					duration: 0.5,
					ease: "power2.out",
				}
			);

			gsap.to(titleRef.current, {
				duration: 2,
				text: ">>> TEAM_MANAGEMENT_SYSTEM",
				ease: "none",
				delay: 0.5,
			});
		}
	}, []);

	const fetchMyTeams = async () => {
		try {
			setLoading(true);
			setError("");

			if (!session?.user?.id) {
				throw new Error("User not authenticated");
			}

			const response = await fetch(
				`/api/teams/my-teams?users_id=${encodeURIComponent(session.user.id)}`,
				{
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			const data = await response.json();

			if (!data.success) {
				throw new Error(data.error || "Failed to fetch teams");
			}

			setTeams(data.data || []);
		} catch (err) {
			console.error("Error fetching teams:", err);
			setError(err instanceof Error ? err.message : "Failed to load teams");
		} finally {
			setLoading(false);
		}
	};

	const filteredTeams = teams.filter((team) =>
		team.team_name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const createdTeams = filteredTeams.filter((team) => team.is_leader);
	const joinedTeams = filteredTeams.filter((team) => !team.is_leader);

	if (loading) {
		return (
			<div
				className="flex h-full items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="glass-card grid max-w-[85%] place-items-center border-2 border-[#00FF41] p-8 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm md:max-w-md">
					<CardContent className="inset-0 flex justify-around space-x-4 p-0">
						<Loader2 className="h-6 w-6 animate-spin text-[#00FF41]" />
						<span className="font-mono text-lg text-white">
							Loading team database...
						</span>
					</CardContent>
				</Card>
			</div>
		);
	}

	if (!session?.user || !user) {
		return (
			<div
				className="flex h-full items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="glass-card border-2 border-[#00FF41] p-8 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
					<CardContent className="text-center">
						<Shield className="mx-auto mb-4 h-12 w-12 animate-pulse text-[#00FF41]" />
						<GlitchText>
							<h2 className="mb-4 font-mono text-xl font-semibold text-gray-300">
								ACCESS_DENIED
							</h2>
						</GlitchText>
						<p className="mb-6 font-mono text-gray-400">
							Authentication required to access team database.
						</p>
						<div className="mt-4"></div>
						<RegisterButton />
					</CardContent>
				</Card>
			</div>
		);
	}

	if (error) {
		return (
			<div
				className="flex min-h-screen items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="max-w-md border-2 border-red-500 bg-[#0D0D0D]/80 p-8 shadow-[0_0_20px_rgba(255,0,0,0.5)] backdrop-blur-sm">
					<CardContent className="text-center">
						<h2 className="mb-4 font-mono text-xl font-semibold text-red-400">
							SYSTEM_ERROR
						</h2>
						<p className="mb-6 font-mono text-gray-400">{error}</p>
						<Button
							onClick={fetchMyTeams}
							className="border border-red-500 bg-transparent font-mono text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(255,0,0,0.6)]"
						>
							RETRY_CONNECTION
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="min-h-screen px-4 py-8" style={{ background: "transparent" }}>
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-8 text-center">
					<h1
						ref={titleRef}
						className="mb-2 flex h-12 items-center justify-center font-mono text-4xl font-bold text-[#00FF41]"
					></h1>
					<p className="font-mono text-lg text-gray-400">
						Central command for all team entities
					</p>
				</div>

				{/* Actions and Search */}
				<div className="mb-8">
					<Card className="border-2 border-[#00FF41] bg-[#0D0D0D]/80 shadow-[0_0_15px_rgba(0,255,65,0.3)] backdrop-blur-sm">
						<CardContent className="p-6">
							<div className="flex flex-col items-center justify-between gap-4 md:flex-row">
								{/* Search */}
								<div className="relative w-full max-w-md sm:flex-1">
									<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-[#00FF41]" />
									<Input
										placeholder="search_teams..."
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="rounded-none border border-[#008F11] bg-black/50 pl-10 font-mono text-white placeholder:text-gray-500 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
									/>
								</div>

								{/* Action Buttons */}
								<div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
									<Button
										onClick={() => router.push("/teams/create")}
										className="group relative overflow-hidden rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
									>
										<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>
										<Plus className="mr-2 h-4 w-4" />
										CREATE_TEAM
									</Button>
									<Button
										variant="outline"
										onClick={() => router.push("/teams/join")}
										className="group relative overflow-hidden rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
									>
										<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>
										<UserPlus className="mr-2 h-4 w-4" />
										JOIN_TEAM
									</Button>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Teams Content */}
				{teams.length === 0 ? (
					<Card className="border-2 border-[#008F11] bg-[#0D0D0D]/80 shadow-[0_0_15px_rgba(0,255,65,0.3)] backdrop-blur-sm">
						<CardContent className="py-16 text-center">
							<Users className="mx-auto mb-4 h-16 w-16 animate-pulse text-[#00FF41]" />
							<h3 className="mb-2 font-mono text-xl font-semibold text-[#00FF41]">
								NO_TEAMS_DETECTED
							</h3>
							<p className="mb-6 font-mono text-gray-400">
								Initialize first team entity or connect to existing network.
							</p>
							<div className="flex flex-col justify-center gap-4 sm:flex-row">
								<Button
									onClick={() => router.push("/teams/create")}
									className="group relative overflow-hidden rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
								>
									<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>
									<Plus className="mr-2 h-4 w-4" />
									CREATE_TEAM
								</Button>
								<Button
									variant="outline"
									onClick={() => router.push("/teams/join")}
									className="group relative overflow-hidden rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
								>
									<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>
									<UserPlus className="mr-2 h-4 w-4" />
									JOIN_TEAM
								</Button>
							</div>
						</CardContent>
					</Card>
				) : (
					<div className="space-y-8">
						{/* Teams I Created */}
						{createdTeams.length > 0 && (
							<div>
								<h2 className="mb-4 flex items-center font-mono text-2xl font-bold text-[#00FF41]">
									<Crown className="mr-2 h-6 w-6 animate-pulse text-yellow-400" />
									OWNED_ENTITIES [{createdTeams.length}]
								</h2>
								<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
									{createdTeams.map((team) => (
										<TeamCard
											key={team.team_id.toString()}
											team={team}
											isLeader={true}
											onTeamClick={() =>
												router.push(`/teams/${team.team_id}`)
											}
										/>
									))}
								</div>
							</div>
						)}

						{/* Teams I Joined */}
						{joinedTeams.length > 0 && (
							<div>
								<h2 className="mb-4 flex items-center font-mono text-2xl font-bold text-[#00FF41]">
									<Users className="mr-2 h-6 w-6 text-blue-400" />
									MEMBER_OF [{joinedTeams.length}]
								</h2>
								<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
									{joinedTeams.map((team) => (
										<TeamCard
											key={team.team_id.toString()}
											team={team}
											isLeader={false}
											onTeamClick={() =>
												router.push(`/teams/${team.team_id}`)
											}
										/>
									))}
								</div>
							</div>
						)}

						{/* No Search Results */}
						{filteredTeams.length === 0 && searchQuery && (
							<Card className="border-2 border-yellow-500 bg-[#0D0D0D]/80 shadow-[0_0_15px_rgba(255,255,0,0.3)] backdrop-blur-sm">
								<CardContent className="py-16 text-center">
									<Search className="mx-auto mb-4 h-16 w-16 text-yellow-400" />
									<h3 className="mb-2 font-mono text-xl font-semibold text-yellow-400">
										SEARCH_NO_RESULTS
									</h3>
									<p className="mb-6 font-mono text-gray-400">
										No entities match query: &quot;{searchQuery}&quot;
									</p>
									<Button
										variant="outline"
										onClick={() => setSearchQuery("")}
										className="rounded-none border border-yellow-500 bg-transparent font-mono text-yellow-400 transition-all duration-300 hover:bg-yellow-500/10 hover:shadow-[0_0_10px_rgba(255,255,0,0.4)]"
									>
										CLEAR_SEARCH
									</Button>
								</CardContent>
							</Card>
						)}
					</div>
				)}
			</div>
		</div>
	);
}

interface TeamCardProps {
	team: MyTeam;
	isLeader: boolean;
	onTeamClick: () => void;
}

function TeamCard({ team, isLeader, onTeamClick }: TeamCardProps) {
	return (
		<Card
			className="group cursor-pointer border-2 border-[#008F11] bg-[#0D0D0D]/80 backdrop-blur-sm transition-all duration-300 hover:border-[#00FF41] hover:shadow-[0_0_20px_rgba(0,255,65,0.5)]"
			onClick={onTeamClick}
		>
			<CardHeader className="pb-3">
				<div className="flex items-start justify-between">
					<div className="flex-1">
						<CardTitle className="mb-1 flex items-center font-mono text-lg font-bold text-[#00FF41]">
							{team.team_name}
							{isLeader && (
								<Crown className="ml-2 h-4 w-4 animate-pulse text-yellow-400" />
							)}
						</CardTitle>
						<CardDescription className="font-mono text-sm text-gray-400">
							{isLeader ? "[LEADER]" : "[MEMBER]"}
						</CardDescription>
					</div>
					<ArrowRight className="h-5 w-5 text-[#00FF41] transition-transform duration-300 group-hover:translate-x-1" />
				</div>
			</CardHeader>

			<CardContent className="pt-0">
				<div className="space-y-3">
					{/* Team Stats */}
					<div className="flex items-center justify-between text-sm">
						<div className="flex items-center font-mono text-gray-300">
							<Users className="mr-1 h-4 w-4 text-[#00FF41]" />
							<span>
								{team.total_members}/{team.maximum_members} entities
							</span>
						</div>
						<div className="flex items-center font-mono text-gray-300">
							<Calendar className="mr-1 h-4 w-4 text-blue-400" />
							<span>active</span>
						</div>
					</div>

					{/* Progress Bar */}
					<div className="h-2 w-full rounded-none border border-[#008F11]/50 bg-black/50">
						<div
							className="h-full rounded-none bg-[#00FF41] shadow-[0_0_10px_rgba(0,255,65,0.6)] transition-all duration-300"
							style={{
								width: `${Math.min((team.total_members / team.maximum_members) * 100, 100)}%`,
							}}
						/>
					</div>

					{/* Action Buttons */}
					<div className="flex gap-2 pt-2">
						<Button
							size="sm"
							variant="outline"
							className="flex-1 rounded-none border border-[#008F11] bg-transparent font-mono text-xs text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:bg-[#00FF41]/10"
							onClick={(e) => {
								e.stopPropagation();
								onTeamClick();
							}}
						>
							<Settings className="mr-1 h-3 w-3" />
							MANAGE
						</Button>
						<Button
							size="sm"
							variant="outline"
							className="flex items-center rounded-none border border-[#008F11] bg-transparent font-mono text-xs text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:bg-[#00FF41]/10"
							onClick={(e) => {
								e.stopPropagation();
								// Navigate to events tab
								window.location.href = `/teams/${team.team_id}?tab=events`;
							}}
						>
							<Trophy className="mr-1 h-3 w-3" />
							EVENTS
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
