"use client";

import Loading from "@/app/loading";
import { BrochureSection } from "@/components/events/BrochureSection";
import { EventDetails } from "@/components/events/EventDetails";
import { EventHeader } from "@/components/events/EventHeader";
import { EventStats } from "@/components/events/EventStats";
import { EventVisual } from "@/components/events/EventVisual";
import { MatrixBackground } from "@/components/events/MatrixBackground";
import { MatrixButton } from "@/components/events/MatrixButton";
import { MatrixError } from "@/components/events/MatrixEventError";
import { MatrixNavigation } from "@/components/events/MatrixNavigation";
import { TabNavigation } from "@/components/events/TabNavigation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { db } from "@/constatnts/db-details";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { supabase } from "@/lib/supabase/client";
import { Events } from "@/types/EventTypes";
import { alreadyPaidForEvent } from "@/Utils/alreadyPaidForEvent";
import { FileText, Plus, Share2, User, Users } from "lucide-react";

import { redirect, useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";

const EventIdPage = () => {
	const [eventData, setEventData] = useState<Events>();
	const [isParticipating, setIsParticipating] = useState<boolean>(false);
	const params = useParams();
	const { user: SafeUser } = useSafeUser();
	const { user: AuthenticatedUser, loading: sessionLoading } = useSession();
	const [loading, setLoading] = useState(true);
	const [imageLoaded, setImageLoaded] = useState(false);
	const [activeTab, setActiveTab] = useState("details");
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	const [timeUntilEvent, setTimeUntilEvent] = useState("");
	const [openDialog, setOpenDialog] = useState(false);
	const router = useRouter();

	const eventId = Array.isArray(params.eventId) ? params.eventId[0] : params.eventId;

	useEffect(() => {
		if (sessionLoading || !eventId) return;

		const fetchEventData = async () => {
			try {
				setLoading(true);

				const { data, error } = await supabase
					.from(db.tables.EVENT_TABLE)
					.select("*")
					.eq("id", eventId)
					.single();
				if (error || !data) throw error || new Error("Event not found");
				setEventData(data);

				if (AuthenticatedUser) {
					const { data: ParticipatingData, error: user_evenT_error } = await supabase
						.from(db.tables.USER_EVENT_PAIRS)
						.select("*")
						.eq("user_id", AuthenticatedUser?.id)
						.eq("event_id", eventId)
						.maybeSingle();

					if (user_evenT_error && user_evenT_error.code !== "PGRST116") {
						console.log(user_evenT_error);
						throw error;
					}
					if (ParticipatingData) setIsParticipating(ParticipatingData.isParticipating);
				}
			} catch (error) {
				console.error("Error fetching event:", error);
			} finally {
				setLoading(false);
			}
		};
		if (eventId && !sessionLoading) fetchEventData();
	}, [eventId, AuthenticatedUser?.id, sessionLoading]);

	useEffect(() => {
		if (!eventData?.date) return;

		const updateCountdown = () => {
			const eventDate = new Date(`${eventData.date}T09:0:0`);
			const now = new Date();
			const diff = eventDate.getTime() - now.getTime();

			if (diff <= 0) {
				setTimeUntilEvent("LIVE_NOW");
				return;
			}

			const totalSeconds = Math.floor(diff / 1000);
			const days = Math.floor(totalSeconds / (3600 * 24));
			const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
			const minutes = Math.floor((totalSeconds % 3600) / 60);

			let formatted = [];
			if (days > 0) formatted.push(`${days}d`);
			if (hours > 0 || days > 0) formatted.push(`${hours}h`);
			if (minutes > 0 || hours > 0 || days > 0) formatted.push(`${minutes}m`);

			setTimeUntilEvent(formatted.join(" "));
		};

		updateCountdown();
		const interval = setInterval(updateCountdown, 60000);
		return () => clearInterval(interval);
	}, [eventData?.date]);

	// Mouse tracking for interactive background
	const handleMouseMove = useCallback((e: React.MouseEvent) => {
		setMousePosition({ x: e.clientX, y: e.clientY });
	}, []);

	const handleShare = async () => {
		if (navigator.share && eventData) {
			try {
				await navigator.share({
					title: eventData.title,
					text: eventData.description,
					url: window.location.href,
				});
			} catch (error) {
				console.log("Share failed:", error);
			}
		} else {
			navigator.clipboard.writeText(window.location.href);
		}
	};

	// handle partcipant
	const handleSoloParticipate = async () => {
		try {
			setIsParticipating(true);
			const { error } = await supabase.from(db.tables.USER_EVENT_PAIRS).upsert({
				user_id: AuthenticatedUser?.id,
				event_id: eventId,
				isParticipating: true,
			});

			if (error) {
				console.log(error);
				throw error;
			}
		} catch (err) {
			console.error("Failed to participate:", err);
			setIsParticipating(false);
		}
	};

	if (loading) return <Loading />;
	if (!eventData) return <MatrixError onRetry={() => window.location.reload()} />;

	return (
		<div
			className="relative mt-20 min-h-screen overflow-hidden bg-black/10 p-6 font-mono text-green-400"
			onMouseMove={handleMouseMove}
		>
			{/* Interactive Background */}
			{/* <MatrixBackground mousePosition={mousePosition} /> */}

			<div className="relative z-20 container mx-auto px-4 py-8">
				<MatrixNavigation />

				<EventHeader
					title={eventData.title}
					categories={{
						team: eventData.team_category,
						event: eventData.event_category,
					}}
					hasParticipated={isParticipating}
					// countdown={timeUntilEvent}
				/>

				<div className="mb-8 grid gap-8 lg:grid-cols-2">
					<div className="space-y-6">
						<EventVisual
							image={eventData.image || "/logo/sristi-logo.png"}
							title={eventData.title}
							onImageLoad={() => setImageLoaded(true)}
							imageLoaded={imageLoaded}
						/>

						{SafeUser?.paid &&
							!isParticipating &&
							eventData.team_category === "solo" && (
								<div className="p-6 backdrop-blur-sm">
									<div className="flex flex-col items-center gap-3">
										<MatrixButton
											onClick={handleSoloParticipate}
											icon={<User size={20} />}
											label="PARTICIPATE_NOW"
											variant="primary"
										/>
									</div>
								</div>
							)}
						{SafeUser?.paid && eventData.team_category === "team" && (
							<div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-6 backdrop-blur-sm">
								<div className="flex flex-col items-center gap-3 text-center">
									<Users className="h-8 w-8 text-cyan-400" />
									<h3 className="font-mono text-lg font-bold text-cyan-400">
										TEAM EVENT
									</h3>
									<p className="font-mono text-sm leading-relaxed text-cyan-300/80">
										This is a team event. Please register through your team
										page.
									</p>
									<div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-3">
										<MatrixButton
											onClick={() => router.push("/teams")}
											icon={<Users size={16} />}
											label="VIEW_TEAMS"
											variant="secondary"
										/>
										<MatrixButton
											onClick={() => router.push("/teams/create")}
											icon={<Plus size={16} />}
											label="CREATE_TEAM"
											variant="secondary"
										/>
									</div>
								</div>
							</div>
						)}
					</div>

					<div className="space-y-6">
						<EventStats
							date={eventData.date}
							time={eventData.time}
							size={eventData.team_size || 1}
							category={eventData.event_category}
						/>

						<TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

						<div className="terminal-frame rounded-lg bg-black/60 p-6 backdrop-blur-sm">
							{activeTab === "details" && (
								<EventDetails
									description={eventData.description}
									lead={eventData.event_lead || "horipodo"}
									contact={eventData.event_lead_contact}
									email={eventData.lead_id?.email}
								/>
							)}
							{/* {activeTab === "brochure" && eventData.brochure && (
								<BrochureSection brochureUrl={eventData.brochure} />
							)} */}
						</div>

						{/* Other Action Buttons */}
						<div className="flex flex-col gap-4 sm:flex-row">
							{eventData.brochure && (
								<MatrixButton
									href={eventData.brochure}
									icon={<FileText size={18} />}
									label="DOWNLOAD_BROCHURE"
									variant="primary"
									external
								/>
							)}
							<MatrixButton
								onClick={handleShare}
								icon={<Share2 size={18} />}
								label="SHARE_EVENT"
								variant="secondary"
							/>
						</div>
					</div>
				</div>
				<Dialog open={openDialog} onOpenChange={setOpenDialog}>
					<DialogContent className="border-0 bg-black/50 backdrop-blur-md sm:max-w-md">
						{/* <div className="relative z-10 flex flex-col space-y-6">
							<div className="space-y-3 border-b border-green-500/30 pb-4 text-center">
								<DialogTitle className="font-mono text-2xl font-bold tracking-wider text-green-400">
									&gt; TEAM_ACCESS
								</DialogTitle>
								<p className="animate-pulse font-mono text-sm text-green-300/80">
									// SELECT_INITIATION_PROTOCOL
								</p>
							</div>

							<div className="flex flex-col space-y-4">
								<Button
									onClick={() => {
										setLoading(true);
										router.push("/teams/join");
									}}
									className="group h-12 rounded-none border border-green-500 bg-black/80 px-4 font-mono font-medium text-green-400 transition-all duration-300 hover:bg-green-500 hover:text-black hover:shadow-lg hover:shadow-green-500/50"
								>
									<Users className="mr-3 h-4 w-4 transition-transform group-hover:scale-110" />
									<span className="tracking-wider">[JOIN_TEAM]</span>
									<span className="ml-2 text-green-300 opacity-0 transition-opacity group-hover:opacity-100">
										→
									</span>
								</Button>

								<Button
									onClick={() => {
										setLoading(true);
										router.push("/teams/create");
									}}
									variant="secondary"
									className="group h-12 rounded-none border border-cyan-500 bg-black/80 px-4 font-mono font-medium text-cyan-400 transition-all duration-300 hover:bg-cyan-500 hover:text-black hover:shadow-lg hover:shadow-cyan-500/50"
								>
									<Plus className="mr-3 h-4 w-4 transition-transform group-hover:scale-110" />
									<span className="tracking-wider">[CREATE_TEAM]</span>
									<span className="ml-2 text-cyan-300 opacity-0 transition-opacity group-hover:opacity-100">
										→
									</span>
								</Button>
							</div>
						</div> */}
						<DialogTitle className="font-mono text-2xl font-bold tracking-wider text-green-400">
							<div className="relative z-10 flex flex-col space-y-6">
								&gt;Team participation feature coming soon!
							</div>
						</DialogTitle>
					</DialogContent>
				</Dialog>
			</div>
		</div>
	);
};

export default EventIdPage;
