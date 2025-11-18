"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import type { JoinTeamForm as JoinTeamFormData } from "@/types/TeamTypes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { Loader2, Users, ArrowLeft, UserPlus, Binary, Shield } from "lucide-react";
import Link from "next/link";
import { isValidJoiningCodeFormat, normalizeJoiningCode } from "@/lib/teams/team-joining-code";
import { useToast } from "../ui/toast-1";

gsap.registerPlugin(TextPlugin);

const JoinTeamForm: React.FC = () => {
	const { user } = useSession();
	const { user: registeredUser } = useSafeUser();
	const router = useRouter();
	const { showToast } = useToast();
	const titleRef = useRef<HTMLHeadingElement>(null);
	const formRef = useRef<HTMLDivElement>(null);

	const [formData, setFormData] = useState<JoinTeamFormData>({
		joining_code: "",
	});

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string>("");
	const [success, setSuccess] = useState<string>("");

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
				text: ">>> JOIN_TEAM_PROTOCOL",
				ease: "none",
				delay: 0.5,
			});
		}

		// Form slide-in animation
		if (formRef.current) {
			gsap.fromTo(
				formRef.current,
				{ opacity: 0, y: 30 },
				{
					opacity: 1,
					y: 0,
					duration: 0.8,
					ease: "power3.out",
					delay: 0.3,
				}
			);
		}
	}, []);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = e.target;
		setFormData({
			joining_code: value,
		});
		// Clear errors when user starts typing
		if (error) setError("");
	};

	const formatJoiningCode = (code: string): string => {
		// Remove any non-alphanumeric characters and convert to uppercase
		const cleaned = code.replace(/[^A-Z0-9]/gi, "").toUpperCase();

		// Add hyphens every 4 characters
		const formatted = cleaned.replace(/(.{4})(?=.)/g, "$1-");

		// Limit to maximum length (16 characters + 3 hyphens = 19)
		return formatted.substring(0, 19);
	};

	const handleCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatJoiningCode(e.target.value);
		setFormData({ joining_code: formatted });
		if (error) setError("");
	};

	const validateForm = (): boolean => {
		if (!formData.joining_code.trim()) {
			setError("Joining code is required");
			return false;
		}

		const normalizedCode = normalizeJoiningCode(formData.joining_code);

		if (!isValidJoiningCodeFormat(normalizedCode)) {
			setError("Invalid joining code format. Code should be in format: XXXX-XXXX-XXXX-XXXX");
			return false;
		}

		return true;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!user) {
			setError("You must be logged in to join a team");
			return;
		}

		// Check if user is registered
		if (!registeredUser) {
			showToast("Please complete registration first", "error", "top-right");
			router.push("/users/register");
			return;
		}

		if (!validateForm()) return;

		setLoading(true);
		setError("");

		try {
			const response = await fetch("/api/teams/join", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					joining_code: formData.joining_code,
					users_id: user.id,
				}),
			});

			const result = await response.json();

			if (!result.success) {
				throw new Error(result.error || "Failed to join team");
			}

			setSuccess(`Successfully joined team: ${result.data.team_name}!`);

			// Redirect to team page after short delay
			setTimeout(() => {
				router.push(`/teams/${result.data.team_id}`);
			}, 2000);
		} catch (error) {
			console.error("Join team error:", error);
			setError(error instanceof Error ? error.message : "Failed to join team");
		} finally {
			setLoading(false);
		}
	};

	if (!user) {
		return (
			<div
				className="flex min-h-screen items-center justify-center"
				style={{ background: "transparent" }}
			>
				<Card className="w-full max-w-md border-2 border-[#00FF41] bg-[#0D0D0D]/80 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
					<CardContent className="p-8 text-center">
						<Shield className="mx-auto mb-4 h-12 w-12 animate-pulse text-[#00FF41]" />
						<p className="mb-4 font-mono text-gray-300">AUTHENTICATION REQUIRED</p>
						<p className="mb-6 text-sm text-gray-400">
							Access denied. Please authenticate to proceed.
						</p>
						<Button
							asChild
							className="border border-[#00FF41] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
							variant="outline"
						>
							<Link href="/auth">
								<Binary className="mr-2 h-4 w-4" />
								AUTHENTICATE
							</Link>
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div className="min-h-screen p-4 pb-20 md:pb-4" style={{ background: "transparent" }}>
			<div className="mx-auto max-w-2xl pt-8">
				{/* Back button */}
				<Button
					asChild
					variant="ghost"
					className="mb-6 border border-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41]/30 hover:bg-[#00FF41]/10 hover:text-white"
				>
					<Link href="/teams">
						<ArrowLeft className="mr-2 h-4 w-4" />
						&lt; RETURN_TO_TEAMS
					</Link>
				</Button>

				<Card
					ref={formRef}
					className="border-2 border-[#00FF41] bg-[#0D0D0D]/80 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm"
				>
					<CardHeader className="text-center">
						<CardTitle
							ref={titleRef}
							className="flex h-8 items-center justify-center gap-2 font-mono text-2xl font-bold text-[#00FF41]"
						></CardTitle>
						<CardDescription className="font-mono text-gray-400">
							Input access_code to join existing team entity.
						</CardDescription>
					</CardHeader>

					<CardContent className="space-y-6">
						{error && (
							<div className="rounded-none border border-red-500/50 bg-red-500/10 p-3 backdrop-blur-sm">
								<p className="font-mono text-sm text-red-400">ERROR: {error}</p>
							</div>
						)}

						{success && (
							<div className="rounded-none border border-[#00FF41]/50 bg-[#00FF41]/10 p-3 backdrop-blur-sm">
								<p className="font-mono text-sm text-[#00FF41]">
									SUCCESS: {success}
								</p>
							</div>
						)}

						<form onSubmit={handleSubmit} className="space-y-6">
							<div className="space-y-2">
								<Label
									htmlFor="joining_code"
									className="font-mono font-medium text-[#00FF41]"
								>
									ACCESS_CODE *
								</Label>
								<Input
									id="joining_code"
									name="joining_code"
									type="text"
									placeholder="XXXX-XXXX-XXXX-XXXX"
									value={formData.joining_code}
									onChange={handleCodeInput}
									className="h-12 rounded-none border border-[#008F11] bg-black/50 font-mono text-lg tracking-wider text-white transition-all duration-300 placeholder:text-gray-500 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
									maxLength={19}
									required
								/>
								<div className="font-mono text-xs text-gray-500">
									16-char alphanumeric code from team leader
								</div>
							</div>

							<div className="space-y-4 pt-4">
								<div className="rounded-none border border-[#008F11]/50 bg-black/30 p-4 backdrop-blur-sm">
									<h4 className="mb-2 font-mono font-medium text-[#00FF41]">
										USER_PROFILE
									</h4>
									<div className="space-y-1 font-mono text-sm text-gray-300">
										<p>
											<span className="text-gray-500">name:</span>{" "}
											{user.user_metadata?.name || user.email}
										</p>
										<p>
											<span className="text-gray-500">email:</span>{" "}
											{user.email}
										</p>
									</div>
								</div>

								<div className="rounded-none border border-purple-500/50 bg-black/30 p-4 backdrop-blur-sm">
									<h4 className="mb-2 font-mono font-medium text-purple-400">
										ACCESS_CODE_INFO
									</h4>
									<ul className="space-y-1 font-mono text-sm text-gray-300">
										<li>&gt; Request code from team leader</li>
										<li>&gt; Auto-generated on team creation</li>
										<li>&gt; Format: XXXX-XXXX-XXXX-XXXX</li>
										<li>&gt; Unique per team entity</li>
									</ul>
								</div>
							</div>

							<Button
								type="submit"
								disabled={loading}
								className="group relative h-12 w-full overflow-hidden rounded-none border border-[#008F11] bg-transparent font-mono text-[#00FF41] transition-all duration-300 hover:border-[#00FF41] hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)] disabled:opacity-50"
							>
								{/* Scan line effect on hover */}
								<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>

								{loading ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										CONNECTING...
									</>
								) : (
									<>
										<Binary className="mr-2 h-4 w-4" />
										EXECUTE_JOIN_PROTOCOL
									</>
								)}
							</Button>
						</form>

						<div className="border-t border-[#008F11]/50 pt-4 text-center">
							<p className="mb-2 font-mono text-sm text-gray-400">
								Alternative: Create new entity?
							</p>
							<Button
								asChild
								variant="outline"
								className="rounded-none border-[#008F11] font-mono text-[#00FF41] transition-all duration-300 hover:bg-[#00FF41]/10 hover:shadow-[0_0_10px_rgba(0,255,65,0.4)]"
							>
								<Link href="/teams/create">&gt; CREATE_TEAM_PROTOCOL</Link>
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default JoinTeamForm;
