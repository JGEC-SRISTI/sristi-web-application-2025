"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSession } from "@/contexts/SessionContext";
import { TeamWithDetails, TeamMember } from "@/types/TeamTypes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast-1";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import {
	Users,
	Crown,
	Copy,
	Share2,
	Settings,
	UserMinus,
	Calendar,
	Trophy,
	MapPin,
	Mail,
	Phone,
	CheckCircle,
	AlertCircle,
	Loader2,
	ArrowLeft,
	Binary,
	Shield,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

gsap.registerPlugin(TextPlugin);

interface TeamDashboardProps {
	teamId: string;
	team: TeamWithDetails;
	onTeamUpdate?: () => void;
}

const TeamDashboard: React.FC<TeamDashboardProps> = ({ teamId, team, onTeamUpdate }) => {
	const { user } = useSession();
	const router = useRouter();
	const { showToast } = useToast();
	const titleRef = useRef<HTMLHeadingElement>(null);

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string>("");
	const [copySuccess, setCopySuccess] = useState(false);
	const [leaveLoading, setLeaveLoading] = useState(false);

	useEffect(() => {
		// Matrix-style title animation
		if (titleRef.current && team) {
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
				text: `>>> ${team.team_name.toUpperCase()}_ENTITY`,
				ease: "none",
				delay: 0.5,
			});
		}
	}, [team]);

	// Remove the useEffect and fetchTeamDetails since team data is passed as prop

	const handleCopyJoiningCode = async () => {
		if (!team) return;

		try {
			await navigator.clipboard.writeText(team.access_code);
			setCopySuccess(true);
			setTimeout(() => setCopySuccess(false), 2000);
		} catch (error) {
			console.error("Failed to copy:", error);
		}
	};

	const handleLeaveTeam = async () => {
		if (!team || !user) return;

		const confirmMessage = team.is_leader
			? "Are you sure you want to leave? As the leader, leadership will be transferred to another member or the team will be deleted if you're the only member."
			: "Are you sure you want to leave this team?";

		if (!confirm(confirmMessage)) return;

		try {
			setLeaveLoading(true);
			const response = await fetch("/api/teams/leave", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					team_id: team.team_id,
					users_id: user.id,
				}),
			});

			const result = await response.json();

			if (!result.success) {
				showToast(result.error || "Failed to leave team", "error", "top-right");
				throw new Error(result.error || "Failed to leave team");
			}

			showToast("You have successfully left the team", "success", "top-right");

			// Call the update callback if provided
			if (onTeamUpdate) {
				onTeamUpdate();
			}

			// Redirect to teams page
			router.push("/teams");
		} catch (error) {
			console.error("Leave team error:", error);
			setError(error instanceof Error ? error.message : "Failed to leave team");
		} finally {
			setLeaveLoading(false);
		}
	};

	// Since team data is passed as prop and parent handles loading/error states,
	// we can directly render the dashboard

	return (
		<div className="space-y-6">
			{/* Note: Header and navigation handled by parent page */}

			{/* Team Header Card */}
			<Card className="mb-6 border-2 border-[#00FF41] bg-[#0D0D0D]/80 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
				<CardHeader>
					<div className="flex items-start justify-between">
						<div>
							<CardTitle
								ref={titleRef}
								className="flex h-8 items-center gap-2 font-mono text-2xl font-bold text-[#00FF41]"
							></CardTitle>
							<CardDescription className="mt-2 font-mono text-gray-400">
								Initialized: {new Date(team.created_at).toLocaleDateString()}
							</CardDescription>
						</div>
						<div className="flex gap-2">
							{team.is_leader && (
								<Crown className="h-6 w-6 animate-pulse text-[#00FF41]" />
							)}
							{team.is_leader && (
								<Button
									variant="outline"
									size="sm"
									className="rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:bg-[#00FF41]/10"
								>
									<Settings className="mr-1 h-4 w-4" />
									ADMIN
								</Button>
							)}
						</div>
					</div>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
						{/* Team Stats */}
						<div className="rounded-none border border-[#008F11]/50 bg-black/50 p-4 backdrop-blur-sm">
							<div className="mb-2 flex items-center gap-2 text-[#00FF41]">
								<Users className="h-4 w-4" />
								<span className="font-mono font-medium">MEMBERS</span>
							</div>
							<p className="font-mono text-2xl font-bold text-white">
								{team.total_members}/{team.maximum_members}
							</p>
							{team.is_full && (
								<p className="mt-1 font-mono text-xs text-[#008F11]">
									CAPACITY_REACHED
								</p>
							)}
						</div>

						{/* Joining Code */}
						<div className="rounded-none border border-[#008F11]/50 bg-black/50 p-4 backdrop-blur-sm">
							<div className="mb-2 flex items-center gap-2 text-[#008F11]">
								<Share2 className="h-4 w-4" />
								<span className="font-mono font-medium">ACCESS_CODE</span>
							</div>
							<div className="flex items-center gap-2">
								<code className="rounded-none border border-[#008F11]/50 bg-black/80 px-2 py-1 font-mono text-sm text-[#00FF41]">
									{team.access_code}
								</code>
								<Button
									size="sm"
									variant="ghost"
									onClick={handleCopyJoiningCode}
									className="h-6 w-6 p-1 hover:bg-[#00FF41]/10"
								>
									{copySuccess ? (
										<CheckCircle className="h-3 w-3 text-[#00FF41]" />
									) : (
										<Copy className="h-3 w-3 text-gray-400 hover:text-[#00FF41]" />
									)}
								</Button>
							</div>
							{copySuccess && (
								<p className="mt-1 font-mono text-xs text-[#00FF41]">COPIED!</p>
							)}
						</div>

						{/* Events */}
						<div className="rounded-none border border-[#008F11]/50 bg-black/50 p-4 backdrop-blur-sm">
							<div className="mb-2 flex items-center gap-2 text-[#008F11]">
								<Calendar className="h-4 w-4" />
								<span className="font-mono font-medium">EVENTS</span>
							</div>
							<p className="font-mono text-2xl font-bold text-white">
								{team.events_registered?.length || 0}
							</p>
							<p className="mt-1 text-xs text-gray-400">Registered</p>
						</div>
					</div>
				</CardContent>
			</Card>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Team Members */}
				<Card className="border-2 border-[#008F11] bg-[#0D0D0D]/80 backdrop-blur-sm">
					<CardHeader>
						<CardTitle className="flex items-center gap-2 font-mono text-sm text-[#00FF41] sm:text-base">
							<Users className="h-4 w-4 sm:h-5 sm:w-5" />
							TEAM_ENTITIES
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							{team.members?.map((member) => (
								<div
									key={member.users_id.toString()}
									className="flex flex-col gap-2 rounded-none border border-[#008F11]/50 bg-black/30 p-3 transition-colors hover:border-[#00FF41]/50 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
								>
									<div className="flex min-w-0 flex-1 items-center gap-3">
										<div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-none bg-gradient-to-br from-[#00FF41] to-[#008F11] font-mono text-xs font-bold text-black sm:h-8 sm:w-8 sm:text-sm">
											{member.user.name.charAt(0).toUpperCase()}
										</div>
										<div className="min-w-0 flex-1">
											<p className="truncate font-mono text-xs font-medium text-white sm:text-sm">
												{member.user.name}
												{member.role === "leader" && (
													<Crown className="ml-1 inline h-3 w-3 animate-pulse text-[#00FF41] sm:h-4 sm:w-4" />
												)}
											</p>
											<div className="flex items-center gap-2 font-mono text-xs text-gray-400">
												<Mail className="h-2 w-2 flex-shrink-0 text-[#00FF41] sm:h-3 sm:w-3" />
												<span className="truncate">
													{member.user.email}
												</span>
											</div>
											{member.user.mobile_no && (
												<div className="flex items-center gap-2 font-mono text-xs text-gray-400">
													<Phone className="h-2 w-2 flex-shrink-0 text-[#008F11] sm:h-3 sm:w-3" />
													<span>{member.user.mobile_no}</span>
												</div>
											)}
										</div>
									</div>
									{team.is_leader && member.role !== "leader" && (
										<Button
											size="sm"
											variant="ghost"
											className="self-end rounded-none border border-transparent p-1 text-[#008F11] transition-all duration-300 hover:border-[#008F11]/30 hover:bg-[#008F11]/10 hover:text-[#00FF41] sm:self-center"
										>
											<UserMinus className="h-3 w-3 sm:h-4 sm:w-4" />
										</Button>
									)}
								</div>
							))}
						</div>
					</CardContent>
				</Card>

				{/* Team Actions */}
				<div className="space-y-6">
					{/* Quick Actions */}
					<Card className="border-2 border-[#00FF41] bg-[#0D0D0D]/80 shadow-[0_0_15px_rgba(0,255,65,0.3)] backdrop-blur-sm">
						<CardHeader>
							<CardTitle className="flex items-center gap-2 font-mono text-sm text-[#00FF41] sm:text-base">
								<Trophy className="h-4 w-4 sm:h-5 sm:w-5" />
								QUICK_ACCESS
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3">
							<Button
								asChild
								className="w-full rounded-none border border-[#00FF41] bg-transparent font-mono text-xs text-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)] sm:text-sm"
							>
								<Link href="/events">
									<Calendar className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
									EVENT_REGISTRY
								</Link>
							</Button>

							<Button
								variant="outline"
								className="w-full rounded-none border-[#008F11] font-mono text-xs text-[#008F11] hover:border-[#00FF41] hover:bg-[#008F11]/10 hover:text-[#00FF41] sm:text-sm"
								onClick={handleCopyJoiningCode}
							>
								<Share2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
								SHARE_ACCESS_CODE
							</Button>

							{team.is_leader && (
								<Button
									variant="outline"
									className="w-full rounded-none border-[#008F11]/50 font-mono text-xs text-[#008F11] hover:border-[#00FF41]/50 hover:bg-[#008F11]/10 hover:text-[#00FF41] sm:text-sm"
									disabled
								>
									<Settings className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
									ADMIN_PANEL [SOON]
								</Button>
							)}
						</CardContent>
					</Card>

					{/* Leave Team */}
					<Card className="border-2 border-[#008F11]/50 bg-[#0D0D0D]/80 backdrop-blur-sm">
						<CardHeader>
							<CardTitle className="font-mono text-sm text-[#008F11] sm:text-base">
								TEAM_EXIT_PROTOCOL
							</CardTitle>
						</CardHeader>
						<CardContent>
							<Button
								variant="outline"
								className="w-full rounded-none border-[#008F11]/50 font-mono text-xs text-[#008F11] transition-all duration-300 hover:border-[#00FF41]/30 hover:bg-[#008F11]/10 hover:text-[#00FF41] sm:text-sm"
								onClick={handleLeaveTeam}
								disabled={leaveLoading}
							>
								{leaveLoading ? (
									<>
										<Loader2 className="mr-2 h-3 w-3 animate-spin sm:h-4 sm:w-4" />
										PROCESSING...
									</>
								) : (
									<>
										<UserMinus className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
										LEAVE_TEAM
									</>
								)}
							</Button>
							<p className="mt-2 text-center font-mono text-xs text-gray-500">
								{team.is_leader
									? "Leadership auto-transfer or team termination"
									: "Re-entry available via access code"}
							</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
};

export default TeamDashboard;
