"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "@/contexts/SessionContext";
import { TeamWithDetails, TeamMember } from "@/types/TeamTypes";
import TeamDashboard from "@/components/teams/team-dashboard";
import TeamEventRegistration from "@/components/teams/team-event-registration";
import TeamMemberManagement from "@/components/teams/team-member-management";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, Settings, ArrowLeft, Loader2 } from "lucide-react";

type TabType = "overview" | "events" | "members";

export default function TeamManagementPage() {
	const params = useParams();
	const router = useRouter();
	const { session, loading: sessionLoading } = useSession();
	const [activeTab, setActiveTab] = useState<TabType>("overview");
	const [team, setTeam] = useState<TeamWithDetails | null>(null);
	const [members, setMembers] = useState<TeamMember[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>("");

	const teamId = params.id as string;

	useEffect(() => {
		if (!sessionLoading && session?.user?.id && teamId) {
			fetchTeamDetails();
		}
	}, [session, sessionLoading, teamId]);

	const fetchTeamDetails = async () => {
		try {
			setLoading(true);
			setError("");

			if (!session?.user?.id) {
				throw new Error("User not authenticated");
			}

			const response = await fetch(
				`/api/teams/${teamId}?user_id=${encodeURIComponent(session.user.id)}`,
				{
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			const data = await response.json();

			if (!data.success) {
				throw new Error(data.error || "Failed to fetch team details");
			}

			const teamWithMembers = {
				...data.data.team,
				members: data.data.members || [],
			};

			setTeam(teamWithMembers);
			setMembers(data.data.members || []);
		} catch (err) {
			console.error("Error fetching team details:", err);
			setError(err instanceof Error ? err.message : "Failed to load team details");
		} finally {
			setLoading(false);
		}
	};

	const refreshTeamData = () => {
		fetchTeamDetails();
	};

	if (sessionLoading || loading) {
		return (
			<div
				className="flex min-h-screen items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="border-2 border-[#00FF41] bg-[#0D0D0D]/80 p-8 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
					<CardContent className="flex items-center space-x-4">
						<Loader2 className="h-6 w-6 animate-spin text-[#00FF41]" />
						<span className="font-mono text-lg text-gray-300">
							Loading team data...
						</span>
					</CardContent>
				</Card>
			</div>
		);
	}

	if (!session?.user) {
		return (
			<div
				className="flex min-h-screen items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="border-2 border-[#00FF41] bg-[#0D0D0D]/80 p-8 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
					<CardContent className="text-center">
						<h2 className="mb-4 font-mono text-xl font-semibold text-red-400">
							ACCESS DENIED
						</h2>
						<p className="mb-6 font-mono text-gray-400">
							Authentication required to view team data.
						</p>
						<Button
							onClick={() => router.push("/auth")}
							className="border border-[#00FF41] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
						>
							AUTHENTICATE
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	if (error) {
		return (
			<div
				className="flex min-h-screen items-center justify-center px-4"
				style={{ background: "transparent" }}
			>
				<Card className="w-full max-w-md border-2 border-[#008F11] bg-[#0D0D0D]/80 p-6 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm sm:p-8">
					<CardContent className="text-center">
						<h2 className="mb-4 font-mono text-lg font-semibold text-[#00FF41] sm:text-xl">
							SYSTEM_ERROR
						</h2>
						<p className="mb-6 font-mono text-sm text-gray-400 sm:text-base">{error}</p>
						<div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
							<Button
								variant="outline"
								onClick={() => router.back()}
								className="border-[#008F11] font-mono text-sm text-[#00FF41] hover:bg-[#00FF41]/10"
							>
								<ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
								BACK
							</Button>
							<Button
								onClick={refreshTeamData}
								className="border border-[#00FF41] bg-transparent font-mono text-sm text-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
							>
								RETRY
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		);
	}

	if (!team) {
		return (
			<div
				className="flex min-h-screen items-center justify-center px-4"
				style={{ background: "transparent" }}
			>
				<Card className="w-full max-w-md border-2 border-[#008F11] bg-[#0D0D0D]/80 p-6 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm sm:p-8">
					<CardContent className="text-center">
						<h2 className="mb-4 font-mono text-lg font-semibold text-[#00FF41] sm:text-xl">
							TEAM_NOT_FOUND
						</h2>
						<p className="mb-6 font-mono text-sm text-gray-400 sm:text-base">
							Team entity not found in database.
						</p>
						<Button
							onClick={() => router.push("/teams")}
							className="border border-[#00FF41] bg-transparent font-mono text-sm text-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
						>
							<ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
							BACK_TO_TEAMS
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	const isTeamMember = members.some((member) => member.users_id.toString() === session.user.id);
	const isTeamLeader = team.leader_id.toString() === session.user.id;

	if (!isTeamMember) {
		return (
			<div
				className="flex min-h-screen items-center justify-center px-4"
				style={{ background: "transparent" }}
			>
				<Card className="w-full max-w-md border-2 border-[#008F11] bg-[#0D0D0D]/80 p-6 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm sm:p-8">
					<CardContent className="text-center">
						<h2 className="mb-4 font-mono text-lg font-semibold text-[#00FF41] sm:text-xl">
							ACCESS_DENIED
						</h2>
						<p className="mb-6 font-mono text-sm text-gray-400 sm:text-base">
							Unauthorized access to team entity.
						</p>
						<Button
							onClick={() => router.push("/teams")}
							className="border border-[#00FF41] bg-transparent font-mono text-sm text-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
						>
							<ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
							BACK_TO_TEAMS
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	const tabs = [
		{ id: "overview" as TabType, label: "Overview", icon: Users },
		{ id: "events" as TabType, label: "Events", icon: Calendar },
		...(isTeamLeader
			? [{ id: "members" as TabType, label: "Manage Members", icon: Settings }]
			: []),
	];

	return (
		<div
			className="min-h-screen px-2 py-4 sm:px-4 sm:py-8"
			style={{ background: "transparent" }}
		>
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-8">
					<Button
						variant="ghost"
						onClick={() => router.push("/teams")}
						className="mb-4 border border-transparent font-mono text-xs text-[#00FF41] transition-all duration-300 hover:border-[#00FF41]/30 hover:bg-[#00FF41]/10 hover:text-white sm:text-sm"
					>
						<ArrowLeft className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4" />
						&lt; BACK
					</Button>

					<div className="text-center">
						<h1 className="mb-2 font-mono text-2xl font-bold break-words text-[#00FF41] sm:text-3xl lg:text-4xl">
							{team.team_name}
						</h1>
						<p className="font-mono text-sm text-gray-400 sm:text-base lg:text-lg">
							TEAM_MANAGEMENT
						</p>
					</div>
				</div>

				{/* Navigation Tabs */}
				<Card className="mb-8 border-2 border-[#008F11] bg-[#0D0D0D]/80 backdrop-blur-sm">
					<CardContent className="p-0">
						<div className="flex flex-wrap overflow-x-auto border-b border-[#008F11]">
							{tabs.map((tab) => {
								const Icon = tab.icon;
								return (
									<button
										key={tab.id}
										onClick={() => setActiveTab(tab.id)}
										className={`flex min-w-fit items-center px-3 py-4 font-mono text-xs font-medium whitespace-nowrap transition-all duration-300 sm:px-6 sm:text-sm ${
											activeTab === tab.id
												? "border-b-2 border-[#00FF41] bg-[#00FF41]/10 text-[#00FF41]"
												: "text-gray-400 hover:bg-[#00FF41]/5 hover:text-[#00FF41]"
										}`}
									>
										<Icon className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4" />
										<span className="hidden sm:inline">
											{tab.label.toUpperCase()}
										</span>
										<span className="sm:hidden">{tab.id.toUpperCase()}</span>
									</button>
								);
							})}
						</div>
					</CardContent>
				</Card>

				{/* Tab Content */}
				<div className="space-y-8">
					{activeTab === "overview" && team && (
						<TeamDashboard teamId={teamId} team={team} onTeamUpdate={refreshTeamData} />
					)}

					{activeTab === "events" && team && (
						<TeamEventRegistration
							team={team}
							isLeader={isTeamLeader}
							user={session?.user || null}
							onTeamUpdate={refreshTeamData}
						/>
					)}

					{activeTab === "members" && isTeamLeader && (
						<TeamMemberManagement team={team} onTeamUpdate={refreshTeamData} />
					)}
				</div>
			</div>
		</div>
	);
}
