"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSession } from "@/contexts/SessionContext";
import { TeamMember, TeamWithDetails } from "@/types/TeamTypes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast-1";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import {
	Users,
	Crown,
	UserMinus,
	Mail,
	Phone,
	Shield,
	Loader2,
	CheckCircle,
	AlertCircle,
	MoreVertical,
} from "lucide-react";

gsap.registerPlugin(TextPlugin);

interface TeamMemberManagementProps {
	team: TeamWithDetails;
	onTeamUpdate?: () => void;
}

const TeamMemberManagement: React.FC<TeamMemberManagementProps> = ({ team, onTeamUpdate }) => {
	const { user } = useSession();
	const { showToast } = useToast();

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string>("");
	const [success, setSuccess] = useState<string>("");

	const isLeader = team.leader_id.toString() === user?.id;

	const handleRemoveMember = async (memberId: string, memberName: string) => {
		if (!isLeader) {
			showToast("Only team leaders can remove members", "error", "top-right");
			return;
		}

		const confirmMessage = `Are you sure you want to remove ${memberName} from the team?`;
		if (!confirm(confirmMessage)) return;

		try {
			setLoading(true);
			setError("");

			const response = await fetch("/api/teams/remove-member", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					team_id: team.team_id,
					member_id: memberId,
					leader_id: user?.id,
				}),
			});

			const result = await response.json();

			if (!result.success) {
				showToast(result.error || "Failed to remove member", "error", "top-right");
				throw new Error(result.error || "Failed to remove member");
			}

			showToast(`${memberName} has been removed from the team`, "success", "top-right");
			setSuccess(`${memberName} has been removed from the team`);
			onTeamUpdate?.();
		} catch (error) {
			console.error("Remove member error:", error);
			setError(error instanceof Error ? error.message : "Failed to remove member");
		} finally {
			setLoading(false);
		}
	};

	const handlePromoteToLeader = async (memberId: string, memberName: string) => {
		if (!isLeader) {
			setError("Only team leaders can promote members");
			return;
		}

		const confirmMessage = `Are you sure you want to transfer leadership to ${memberName}? You will become a regular member.`;
		if (!confirm(confirmMessage)) return;

		try {
			setLoading(true);
			setError("");

			const response = await fetch("/api/teams/transfer-leadership", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					team_id: team.team_id,
					new_leader_id: memberId,
					current_leader_id: user?.id,
				}),
			});

			const result = await response.json();

			if (!result.success) {
				throw new Error(result.error || "Failed to transfer leadership");
			}

			setSuccess(`Leadership has been transferred to ${memberName}`);
			onTeamUpdate?.();
		} catch (error) {
			console.error("Transfer leadership error:", error);
			setError(error instanceof Error ? error.message : "Failed to transfer leadership");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="space-y-6">
			{error && (
				<div className="rounded-none border border-red-500/50 bg-red-500/10 p-3 backdrop-blur-sm">
					<div className="flex items-center gap-2">
						<AlertCircle className="h-4 w-4 text-red-400" />
						<p className="font-mono text-sm text-red-400">ERROR: {error}</p>
					</div>
				</div>
			)}

			{success && (
				<div className="rounded-none border border-[#00FF41]/50 bg-[#00FF41]/10 p-3 backdrop-blur-sm">
					<div className="flex items-center gap-2">
						<CheckCircle className="h-4 w-4 text-[#00FF41]" />
						<p className="font-mono text-sm text-[#00FF41]">SUCCESS: {success}</p>
					</div>
				</div>
			)}

			{/* Members List */}
			<Card className="border-2 border-[#008F11] bg-[#0D0D0D]/80 shadow-[0_0_15px_rgba(0,255,65,0.3)] backdrop-blur-sm">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 font-mono text-base text-[#00FF41] sm:text-lg">
						<Users className="h-4 w-4" />
						TEAM_MEMBERS [{team.members?.length || 0}]
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-3">
						{team.members?.map((member) => (
							<div
								key={member.users_id.toString()}
								className="flex flex-col gap-3 rounded-none border border-[#008F11]/50 bg-black/30 p-3 backdrop-blur-sm transition-colors hover:border-[#00FF41]/50 sm:flex-row sm:items-center sm:justify-between sm:p-4"
							>
								<div className="flex min-w-0 flex-1 items-center gap-3">
									<div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-none bg-gradient-to-br from-[#00FF41] to-[#008F11] font-mono font-bold text-black sm:h-10 sm:w-10">
										{member.user.name.charAt(0).toUpperCase()}
									</div>
									<div className="min-w-0 flex-1">
										<div className="mb-1 flex items-center gap-2">
											<p className="truncate font-mono text-sm font-medium text-white sm:text-base">
												{member.user.name}
											</p>
											{member.role === "leader" && (
												<Crown className="h-3 w-3 flex-shrink-0 animate-pulse text-[#00FF41] sm:h-4 sm:w-4" />
											)}
										</div>
										<div className="mb-1 flex items-center gap-2 font-mono text-xs text-gray-400">
											<Mail className="h-3 w-3 flex-shrink-0 text-[#00FF41]" />
											<span className="truncate">{member.user.email}</span>
										</div>
										{member.user.mobile_no && (
											<div className="mb-1 flex items-center gap-2 font-mono text-xs text-gray-400">
												<Phone className="h-3 w-3 flex-shrink-0 text-[#008F11]" />
												<span>{member.user.mobile_no}</span>
											</div>
										)}
										<p className="font-mono text-xs text-gray-500">
											Joined:{" "}
											{new Date(member.joined_at).toLocaleDateString()}
										</p>
									</div>
								</div>

								{/* Member Actions (Leader Only) */}
								{isLeader && member.role !== "leader" && (
									<div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
										<Button
											size="sm"
											variant="ghost"
											onClick={() =>
												handlePromoteToLeader(
													member.users_id.toString(),
													member.user.name
												)
											}
											className="rounded-none border border-transparent p-1 font-mono text-xs text-[#00FF41] transition-all duration-300 hover:border-[#00FF41]/30 hover:bg-[#00FF41]/10 hover:text-white sm:p-2"
											title="Transfer Leadership"
										>
											<Shield className="h-3 w-3 sm:h-4 sm:w-4" />
										</Button>
										<Button
											size="sm"
											variant="ghost"
											onClick={() =>
												handleRemoveMember(
													member.users_id.toString(),
													member.user.name
												)
											}
											className="rounded-none border border-transparent p-1 font-mono text-xs text-[#008F11] transition-all duration-300 hover:border-[#008F11]/30 hover:bg-[#008F11]/10 hover:text-[#00FF41] sm:p-2"
											title="Remove Member"
										>
											<UserMinus className="h-3 w-3 sm:h-4 sm:w-4" />
										</Button>
									</div>
								)}

								{/* Current User Indicator */}
								{member.users_id.toString() === user?.id && (
									<div className="rounded-none border border-[#00FF41]/30 bg-[#00FF41]/10 px-2 py-1 font-mono text-xs font-medium text-[#00FF41]">
										[YOU]
									</div>
								)}
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default TeamMemberManagement;
