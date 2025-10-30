"use client";

import Loading from "@/app/loading";
import { BrochureSection } from "@/components/events/BrochureSection";
import { EventDetails } from "@/components/events/EventDetails";
import { EventHeader } from "@/components/events/EventHeader";
import { EventSkeleton } from "@/components/events/EventSkeleton";
import { EventStats } from "@/components/events/EventStats";
import { EventVisual } from "@/components/events/EventVisual";
import { MatrixBackground } from "@/components/events/MatrixBackground";
import { MatrixButton } from "@/components/events/MatrixButton";
import { MatrixError } from "@/components/events/MatrixEventError";
import { MatrixNavigation } from "@/components/events/MatrixNavigation";
import { TabNavigation } from "@/components/events/TabNavigation";
import { TabNavigationSolo } from "@/components/events/TabNavigationSolo";
import { TeamEventBanner } from "@/components/events/TeamFormation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast-1";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { apiClient } from "@/lib/api-client";
import { supabase } from "@/lib/supabase/client";
import { Events } from "@/types/EventTypes";
import alreadyPaidForEvent from "@/Utils/alreadyPaidForEvent";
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
	const { showToast } = useToast();

	const eventId = Array.isArray(params.eventId) ? params.eventId[0] : params.eventId;

	useEffect(() => {
		if (sessionLoading || !eventId) return;

		const fetchEventData = async () => {
			try {
				setLoading(true);

				// Check cache first
				const CACHE_KEY = `event_${eventId}`;
				const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

				if (typeof window !== "undefined") {
					const cached = sessionStorage.getItem(CACHE_KEY);
					if (cached) {
						const parsed = JSON.parse(cached);
						if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL && parsed.data) {
							setEventData(parsed.data);
							setLoading(false);
							// Still fetch participation in background
							if (AuthenticatedUser) {
								alreadyPaidForEvent(AuthenticatedUser.id, eventId).then(
									(result) => {
										env.ENV_STATE === "dev" &&
											env.ENV_STATE === "dev" &&
											console.log(result);
										setIsParticipating(result);
									}
								);
							}
							setLoading(false);
							return;
						}
					}
				}
				// env.ENV_STATE === "dev" && console.log("📡 Fetching event data for", eventId);

				const [eventResult, participationResult]: [any, any] = await Promise.all([
					apiClient.getEvent(eventId),
					alreadyPaidForEvent(AuthenticatedUser?.id || "", eventId),
				]);
				// env.ENV_STATE === "dev" && console.log("✅ getEvent response:", eventResult);
				// env.ENV_STATE === "dev" && console.log("✅ participation response:", participationResult);

				if (!eventResult) {
					throw eventResult.error || new Error("Event not found");
				}

				setEventData(eventResult.data);

				// Cache the event data
				if (typeof window !== "undefined") {
					sessionStorage.setItem(
						CACHE_KEY,
						JSON.stringify({
							ts: Date.now(),
							data: eventResult.data,
						})
					);
				}

				// if (participationResult.error && participationResult.error.code !== "PGRST116") {
				// 	env.ENV_STATE === "dev" && console.log(participationResult.error);
				// 	throw participationResult.error;
				// }
				env.ENV_STATE === "dev" && console.log(participationResult);
				if (participationResult) {
					setIsParticipating(participationResult);
				}
			} catch (error) {
				console.error("Error fetching event:", error);
				setLoading(false);
				// setEventData(undefined);
			} finally {
				setLoading(false);
			}
		};
		if (eventId && !sessionLoading) fetchEventData();
	}, [eventId, AuthenticatedUser?.id, sessionLoading]);

	// useEffect(() => {
	// 	if (!eventData?.date) return;

	// 	const updateCountdown = () => {
	// 		const eventDate = new Date(`${eventData.date}T09:0:0`);
	// 		const now = new Date();
	// 		const diff = eventDate.getTime() - now.getTime();

	// 		if (diff <= 0) {
	// 			setTimeUntilEvent("LIVE_NOW");
	// 			return;
	// 		}

	// 		const totalSeconds = Math.floor(diff / 1000);
	// 		const days = Math.floor(totalSeconds / (3600 * 24));
	// 		const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
	// 		const minutes = Math.floor((totalSeconds % 3600) / 60);

	// 		let formatted = [];
	// 		if (days > 0) formatted.push(`${days}d`);
	// 		if (hours > 0 || days > 0) formatted.push(`${hours}h`);
	// 		if (minutes > 0 || hours > 0 || days > 0) formatted.push(`${minutes}m`);

	// 		setTimeUntilEvent(formatted.join(" "));
	// 	};

	// 	updateCountdown();
	// 	const interval = setInterval(updateCountdown, 60000);
	// 	return () => clearInterval(interval);
	// }, [eventData?.date]);

	// Mouse tracking for interactive background
	// const handleMouseMove = useCallback((e: React.MouseEvent) => {
	// 	setMousePosition({ x: e.clientX, y: e.clientY });
	// }, []);

	const handleShare = async () => {
		if (navigator.share && eventData) {
			try {
				await navigator.share({
					title: eventData.title,
					text: eventData.description,
					url: window.location.href,
				});
			} catch (error) {
				env.ENV_STATE === "dev" && console.log("Share failed:", error);
			}
		} else {
			navigator.clipboard.writeText(window.location.href);
		}
	};

	// handle partcipant
	const handleSoloParticipate = async () => {
		// Check if user is registered
		if (!SafeUser) {
			showToast("Please complete registration first", "error", "top-right");
			router.push("/users/register");
			return;
		}

		try {
			setIsParticipating(true);
			const participateRes: any = await apiClient.registerForEvent(
				AuthenticatedUser?.id || "",
				eventId || ""
			);

			if (participateRes.success === false) {
				env.ENV_STATE === "dev" && console.log(participateRes.error);
				throw participateRes.error;
			}
			showToast(
				`Successfully participated in the ${eventData?.title}!`,
				"success",
				"top-right"
			);
		} catch (err) {
			console.error("Failed to participate:", err);
			setIsParticipating(false);
		}
	};
	// env.ENV_STATE === "dev" && console.log("Event Page Render Checkpoints:", eventData);
	// console.log({
	// 	sessionLoading,
	// 	loading,
	// 	eventDataEmpty: !eventData,
	// 	eventIdEmpty: !eventId,
	// 	isParticipating,
	// 	imageLoaded,
	// });

	const isLoading =
		sessionLoading || loading || !eventData || !eventId || isParticipating === undefined;
	// !imageLoaded;

	if (isLoading) return <EventSkeleton />;
	if (!eventData) return <MatrixError onRetry={() => window.location.reload()} />;

	return (
		<div className="relative mt-16 overflow-hidden bg-black/10 p-3 font-mono text-green-400 sm:p-6 md:mt-20 md:min-h-screen [@media(min-width:375px)]:p-4 [@media(min-width:425px)]:p-5">
			{/* Interactive Background */}
			{/* <MatrixBackground mousePosition={mousePosition} /> */}

			<div className="relative z-20 mx-auto w-full max-w-[85%] py-4 sm:container sm:max-w-full sm:px-4 sm:py-6 md:py-8 [@media(min-width:375px)]:max-w-[87%] [@media(min-width:425px)]:max-w-[90%]">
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

				<div className="mb-6 grid gap-4 sm:mb-8 sm:gap-8 lg:grid-cols-2 [@media(min-width:375px)]:gap-5 [@media(min-width:425px)]:gap-6">
					<div className="space-y-4 sm:space-y-6 [@media(min-width:375px)]:space-y-5 [@media(min-width:425px)]:space-y-6">
						<EventVisual
							image={eventData.image || "/logo/sristi-logo.png"}
							title={eventData.title}
							onImageLoad={() => setImageLoaded(true)}
							imageLoaded={imageLoaded}
						/>

						{!isParticipating && eventData.team_category === "solo" && (
							<div className="p-4 backdrop-blur-sm sm:p-6 [@media(min-width:375px)]:p-5 [@media(min-width:425px)]:p-6">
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
					</div>

					<div className="space-y-4 sm:space-y-6 [@media(min-width:375px)]:space-y-5 [@media(min-width:425px)]:space-y-6">
						<EventStats
							date={eventData.date}
							time={eventData.time}
							size={eventData.team_size || 1}
							category={eventData.event_category}
						/>

						{eventData.team_category === "team" && (
							<TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
						)}
						{eventData.team_category === "solo" && (
							<TabNavigationSolo activeTab={activeTab} onTabChange={setActiveTab} />
						)}

						<div className="terminal-frame rounded-lg bg-black/60 p-4 backdrop-blur-sm sm:p-6 [@media(min-width:375px)]:p-5 [@media(min-width:425px)]:p-6">
							{activeTab === "details" && (
								<EventDetails
									description={eventData.description}
									lead={eventData.event_lead || "horipodo"}
									contact={eventData.event_lead_contact}
									email={eventData.lead_id?.email}
								/>
							)}
							{activeTab === "team_formation" && eventData.brochure && (
								<TeamEventBanner
									isPaid={SafeUser?.paid ?? false}
									teamCategory={eventData.team_category}
									className="mb-4" // optional additional classes
								/>
							)}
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
						<DialogTitle className="font-mono text-2xl font-bold tracking-wider text-green-400">
							<div className="relative z-10 flex flex-col space-y-6">
								&gt;Team participation feature coming soon!
							</div>
						</DialogTitle>
					</DialogContent>
				</Dialog>
			</div>

			<div className="mb-16 md:hidden" />
		</div>
	);
};

export default EventIdPage;
