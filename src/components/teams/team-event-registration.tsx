"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, MapPin, Trophy, Users, Search, X } from "lucide-react";
import { useToast } from "@/components/ui/toast-1";

// Types
interface TeamEvent {
	id: string;
	title: string;
	description?: string;
	date?: string;
	time?: string;
	team_size?: number;
	venue?: string;
	team_category: string;
	is_registered: boolean;
	registeredAt?: string;
	team_eligibility?: {
		current_members: number;
		maximum_members: number;
		required_members: number;
		is_team_full: boolean;
		matches_event_size: boolean;
		supports_teams: boolean;
		can_register: boolean;
		eligibility_reason: string;
		team_name: string;
	};
}

import { UUID } from "uuidv7";

interface Team {
	team_id: UUID;
	team_name: string;
	access_code: string;
	total_members: number;
	maximum_members: number;
	is_leader: boolean;
}

interface TeamEventRegistrationProps {
	team: Team;
	isLeader: boolean;
	user: { id: string } | null;
	onTeamUpdate: () => void;
}

export default function TeamEventRegistration({
	team,
	isLeader,
	user,
	onTeamUpdate,
}: TeamEventRegistrationProps) {
	const [events, setEvents] = useState<TeamEvent[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string>("");
	const [success, setSuccess] = useState<string>("");
	const [registering, setRegistering] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const { showToast } = useToast();

	useEffect(() => {
		fetchRealEvents();
	}, [team.team_id]);

	const fetchRealEvents = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await fetch(`/api/teams/${team.team_id}/events`);

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${response.statusText}`);
			}

			const data = await response.json();

			if (!data.success) {
				throw new Error(data.error || "Failed to fetch events");
			}

			setEvents(data.data || []);
		} catch (error) {
			console.error("Error fetching events:", error);
			setError(error instanceof Error ? error.message : "Failed to fetch events");
		} finally {
			setLoading(false);
		}
	};

	const handleEventRegistration = async (eventId: string) => {
		if (!isLeader) {
			showToast("Only team leaders can register for events", "error", "top-right");
			setError("Only team leaders can register for events");
			return;
		}

		try {
			setRegistering(eventId);
			setError("");
			setSuccess("");

			const response = await fetch(`/api/teams/${team.team_id}/events`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					event_id: eventId,
					user_id: user?.id,
					action: "toggle",
				}),
			});

			const result = await response.json();

			if (!result.success) {
				// Show toast for user-friendly error message
				showToast(result.error || "Failed to register for event", "error", "top-right");
				throw new Error(result.error || "Failed to register for event");
			}

			// Show success toast
			showToast(
				result.message || `Successfully updated registration for team "${team.team_name}"`,
				"success",
				"top-right"
			);

			setSuccess(
				result.message || `Successfully updated registration for team "${team.team_name}"`
			);
			// Refresh events list to show updated registration status
			await fetchRealEvents();
			onTeamUpdate();
		} catch (error) {
			console.error("Registration error:", error);
			setError(error instanceof Error ? error.message : "Registration failed");
		} finally {
			setRegistering(null);
		}
	};

	// Filter events based on search query
	const filteredEvents = events.filter((event) => {
		const query = searchQuery.toLowerCase();
		return (
			event.title.toLowerCase().includes(query) ||
			event.description?.toLowerCase().includes(query) ||
			event.venue?.toLowerCase().includes(query) ||
			event.team_category.toLowerCase().includes(query)
		);
	});

	const handleClearSearch = () => {
		setSearchQuery("");
	};

	if (loading) {
		return (
			<div className="flex items-center justify-center py-12">
				<div className="animate-pulse font-mono text-[#00FF41]">
					<div className="flex items-center space-x-2">
						<div className="h-2 w-2 animate-bounce rounded-full bg-[#00FF41]"></div>
						<div
							className="h-2 w-2 animate-bounce rounded-full bg-[#00FF41]"
							style={{ animationDelay: "0.1s" }}
						></div>
						<div
							className="h-2 w-2 animate-bounce rounded-full bg-[#00FF41]"
							style={{ animationDelay: "0.2s" }}
						></div>
						<span className="ml-2">LOADING TEAM EVENTS</span>
					</div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="rounded-none border border-red-500/50 bg-red-900/20 p-4 font-mono text-red-300">
				<div className="mb-3 flex items-center space-x-2">
					<span className="text-red-500">✗</span>
					<span>ERROR</span>
				</div>
				<p className="mb-3 text-sm">{error}</p>
				<Button
					onClick={fetchRealEvents}
					className="rounded-none bg-red-600/80 px-4 py-2 font-mono text-xs text-white hover:bg-red-700"
				>
					RETRY
				</Button>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			{/* Matrix-styled Header */}
			<div className="rounded-none border border-[#00FF41]/30 bg-black/40 p-4">
				<div className="mb-2 flex items-center space-x-3">
					<div className="flex space-x-1">
						<div className="h-3 w-3 animate-pulse rounded-full bg-[#00FF41]"></div>
						<div
							className="h-3 w-3 animate-pulse rounded-full bg-[#00FF41]/60"
							style={{ animationDelay: "0.5s" }}
						></div>
					</div>
					<h2 className="font-mono text-xl tracking-wider text-[#00FF41]">
						TEAM EVENTS REGISTRY
					</h2>
				</div>
				<div className="border-l-2 border-[#00FF41]/50 pl-4 font-mono text-sm text-gray-300">
					<div className="mb-1">
						TEAM: <span className="text-[#00FF41]">{team.team_name}</span>
					</div>
					<div className="text-xs text-gray-400">
						{isLeader
							? ">> LEADER ACCESS: REGISTRATION ENABLED"
							: ">> MEMBER ACCESS: VIEW ONLY MODE"}
					</div>
				</div>
			</div>

			{/* Search Bar */}
			<div className="rounded-none border border-[#00FF41]/30 bg-black/40 p-4">
				<div className="relative">
					<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#00FF41]" />
					<Input
						type="text"
						placeholder="search_events... (title, venue, category)"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="rounded-none border border-[#008F11] bg-black/50 py-2 pr-10 pl-10 font-mono text-sm text-white placeholder:text-gray-500 focus:border-[#00FF41] focus:ring-[#00FF41]/20"
					/>
					{searchQuery && (
						<button
							onClick={handleClearSearch}
							className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#00FF41]"
							aria-label="Clear search"
						>
							<X className="h-4 w-4" />
						</button>
					)}
				</div>
				{searchQuery && (
					<div className="mt-2 font-mono text-xs text-gray-400">
						Found {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""}{" "}
						matching &quot;{searchQuery}&quot;
					</div>
				)}
			</div>

			{/* Status Messages */}
			{success && (
				<div className="rounded-none border border-green-500/50 bg-green-900/20 p-4 font-mono text-green-300">
					<div className="flex items-center space-x-2">
						<span className="text-green-400">✓</span>
						<span className="text-xs text-green-400">SUCCESS</span>
					</div>
					<div className="mt-2 text-sm">{success}</div>
				</div>
			)}

			{error && (
				<div className="rounded-none border border-red-500/50 bg-red-900/20 p-4 font-mono text-red-300">
					<div className="flex items-center space-x-2">
						<span className="text-red-400">✗</span>
						<span className="text-xs text-red-400">ERROR</span>
					</div>
					<div className="mt-2 text-sm">{error}</div>
				</div>
			)}

			{/* Events Matrix Grid */}
			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{filteredEvents.map((event, index) => (
					<Card
						key={event.id}
						className={`rounded-none border bg-black/60 font-mono transition-all duration-300 ${
							event.is_registered
								? "border-[#00FF41] shadow-lg shadow-[#00FF41]/20"
								: "border-gray-600/50 hover:border-[#00FF41]/60"
						} `}
					>
						<CardHeader className="pb-2">
							<div className="mb-2 flex items-start justify-between">
								<div className="text-xs text-gray-500">
									EVENT.{String(index + 1).padStart(3, "0")}
								</div>
								<div
									className={`h-2 w-2 rounded-full ${event.is_registered ? "animate-pulse bg-[#00FF41]" : "bg-gray-600"} `}
								></div>
							</div>
							<CardTitle className="mb-2 font-mono text-base leading-tight text-white">
								{event.title}
							</CardTitle>
							{event.description && (
								<p className="font-mono text-xs leading-relaxed text-gray-400">
									{event.description}
								</p>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{/* Event Details Matrix */}
							<div className="space-y-1 font-mono text-xs">
								{event.date && (
									<div className="flex items-center space-x-2 text-gray-400">
										<Calendar className="h-3 w-3" />
										<span>{new Date(event.date).toLocaleDateString()}</span>
									</div>
								)}
								{event.team_size && (
									<div className="flex items-center space-x-2 text-blue-400">
										<Users className="h-3 w-3" />
										<span>Team Size: {event.team_size}</span>
									</div>
								)}
								{event.venue && (
									<div className="flex items-center space-x-2 text-purple-400">
										<MapPin className="h-3 w-3" />
										<span>{event.venue}</span>
									</div>
								)}
							</div>

							{/* Team Eligibility Status */}
							{event.team_eligibility && (
								<div className="rounded border border-gray-700/50 bg-black/20 p-2 font-mono text-xs">
									<div className="mb-2 text-gray-300">Team Status:</div>
									<div className="space-y-1">
										<div className="flex justify-between">
											<span className="text-gray-400">Current/Max:</span>
											<span
												className={
													event.team_eligibility.is_team_full
														? "text-green-400"
														: "text-yellow-400"
												}
											>
												{event.team_eligibility.current_members}/
												{event.team_eligibility.maximum_members}
											</span>
										</div>
										<div className="flex justify-between">
											<span className="text-gray-400">Required:</span>
											<span
												className={
													event.team_eligibility.matches_event_size
														? "text-green-400"
														: "text-red-400"
												}
											>
												{event.team_eligibility.required_members}
											</span>
										</div>
										<div className="flex justify-between">
											<span className="text-gray-400">Team Full:</span>
											<span
												className={
													event.team_eligibility.is_team_full
														? "text-green-400"
														: "text-yellow-400"
												}
											>
												{event.team_eligibility.is_team_full ? "Yes" : "No"}
											</span>
										</div>
										<div className="flex justify-between">
											<span className="text-gray-400">Size Match:</span>
											<span
												className={
													event.team_eligibility.matches_event_size
														? "text-green-400"
														: "text-red-400"
												}
											>
												{event.team_eligibility.matches_event_size
													? "Yes"
													: "No"}
											</span>
										</div>
										<div
											className={`mt-2 text-xs ${event.team_eligibility.can_register ? "text-green-300" : "text-yellow-300"}`}
										>
											{event.team_eligibility.eligibility_reason}
										</div>
									</div>
								</div>
							)}

							{/* Registration Status Panel */}
							<div className="border-t border-gray-700/50 pt-3">
								{event.is_registered ? (
									<div className="space-y-2">
										<div className="flex items-center justify-between">
											<div className="flex items-center space-x-2 text-[#00FF41]">
												<div className="h-2 w-2 animate-pulse rounded-full bg-[#00FF41]"></div>
												<span className="font-mono text-xs">
													REGISTERED
												</span>
											</div>
											{isLeader && (
												<div className="font-mono text-xs text-yellow-400">
													ACTIVE
												</div>
											)}
										</div>
										<div className="rounded-none border border-[#00FF41]/30 bg-[#00FF41]/10 p-2">
											<div className="text-center font-mono text-xs text-[#00FF41]">
												✓ TEAM PARTICIPATION CONFIRMED
											</div>
											<div className="mt-1 text-center font-mono text-xs text-gray-400">
												All team members registered
											</div>
										</div>
										{isLeader && (
											<Button
												onClick={() => handleEventRegistration(event.id)}
												disabled={registering === event.id}
												className={`h-8 w-full rounded-none font-mono text-xs transition-all duration-200 ${
													registering === event.id
														? "cursor-not-allowed bg-gray-700 text-gray-400"
														: "bg-red-600 text-white hover:bg-red-700 hover:shadow-md hover:shadow-red-600/30"
												}`}
											>
												{registering === event.id ? (
													<div className="flex items-center space-x-2">
														<div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
														<span>PROCESSING...</span>
													</div>
												) : (
													">> UNREGISTER TEAM"
												)}
											</Button>
										)}
									</div>
								) : (
									<div className="space-y-2">
										<div className="flex items-center justify-between">
											<div className="flex items-center space-x-2 text-gray-400">
												<div className="h-2 w-2 rounded-full bg-gray-600"></div>
												<span className="font-mono text-xs">AVAILABLE</span>
											</div>
											{isLeader && (
												<div className="font-mono text-xs text-[#00FF41]">
													READY
												</div>
											)}
										</div>
										{isLeader ? (
											event.team_eligibility?.can_register ? (
												<Button
													onClick={() =>
														handleEventRegistration(event.id)
													}
													disabled={registering === event.id}
													className={`h-8 w-full rounded-none font-mono text-xs transition-all duration-200 ${
														registering === event.id
															? "cursor-not-allowed bg-gray-700 text-gray-400"
															: "bg-[#00FF41] text-black hover:bg-[#008F11] hover:shadow-md hover:shadow-[#00FF41]/30"
													} `}
												>
													{registering === event.id ? (
														<div className="flex items-center space-x-2">
															<div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
															<span>PROCESSING...</span>
														</div>
													) : (
														">> REGISTER TEAM"
													)}
												</Button>
											) : (
												<div className="rounded-none border border-red-700/50 bg-red-900/20 p-2">
													<div className="text-center font-mono text-xs text-red-300">
														REGISTRATION BLOCKED
													</div>
													<div className="mt-1 text-center font-mono text-xs text-red-400/70">
														{event.team_eligibility
															?.eligibility_reason ||
															"Requirements not met"}
													</div>
												</div>
											)
										) : (
											<div className="rounded-none border border-gray-700 bg-gray-900/50 p-2">
												<div className="text-center font-mono text-xs text-gray-500">
													LEADER ACCESS REQUIRED
												</div>
											</div>
										)}
									</div>
								)}
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			{/* No Results Messages */}
			{events.length === 0 && (
				<div className="rounded-none border border-gray-700/50 bg-black/40 py-16 text-center">
					<div className="space-y-4">
						<div className="font-mono text-sm tracking-wider text-gray-500">
							{`>>> NO TEAM EVENTS DETECTED <<<`}
						</div>
						<div className="flex justify-center space-x-1">
							<div className="h-2 w-2 animate-pulse rounded-full bg-gray-600"></div>
							<div
								className="h-2 w-2 animate-pulse rounded-full bg-gray-600"
								style={{ animationDelay: "0.2s" }}
							></div>
							<div
								className="h-2 w-2 animate-pulse rounded-full bg-gray-600"
								style={{ animationDelay: "0.4s" }}
							></div>
						</div>
						<p className="mx-auto max-w-md font-mono text-xs text-gray-400">
							System will auto-refresh when new team events become available for
							registration.
						</p>
					</div>
				</div>
			)}

			{events.length > 0 && filteredEvents.length === 0 && (
				<div className="rounded-none border border-yellow-500/50 bg-yellow-900/20 py-16 text-center">
					<div className="space-y-4">
						<Search className="mx-auto h-12 w-12 text-yellow-400/60" />
						<div className="font-mono text-sm tracking-wider text-yellow-400">
							{`>>> NO MATCHES FOUND <<<`}
						</div>
						<p className="mx-auto max-w-md font-mono text-xs text-gray-400">
							No events match your search query: &quot;{searchQuery}&quot;
						</p>
						<Button
							onClick={handleClearSearch}
							className="rounded-none border border-yellow-500 bg-transparent font-mono text-xs text-yellow-400 transition-all duration-300 hover:bg-yellow-500/10 hover:shadow-[0_0_10px_rgba(255,255,0,0.4)]"
						>
							CLEAR_SEARCH
						</Button>
					</div>
				</div>
			)}
		</div>
	);
}
