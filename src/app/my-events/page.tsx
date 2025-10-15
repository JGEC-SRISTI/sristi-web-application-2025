"use client";

import { Animated } from "@/Utils/Animation";
import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard";
import UserEventCard from "@/components/common/UserEventCard";
import useGetLocation from "@/hooks/useCheckLocation";
import RotatingBorder from "@/components/ui/rotating-border";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import Link from "next/link";

interface UserEventData {
	event: Events;
	isParticipating: boolean;
}

function EventsClient() {
	const [userEvents, setUserEvents] = useState<UserEventData[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const { user, loading: sessionLoading } = useSession();
	const { coords, location } = useGetLocation();

	useEffect(() => {
		const fetchUserEvents = async () => {
			if (!user?.id) {
				setLoading(false);
				return;
			}

			setLoading(true);
			setError(null);

			try {
				// Query the junction table with proper join to get event details
				const { data, error } = await supabase
					.from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
					.select(
						`
						isParticipating,
						event_id,
						events:event_id (
							id,
							title,
							time,
							description,
							image,
							team_category,
							event_category,
							slug,
							date,
							event_lead,
							event_lead_contact,
							cost,
							brochure
						)
					`
					)
					.eq("user_id", user.id);

				if (error) {
					console.error("Error fetching user events:", error);
					setError("Failed to fetch your events");
					return;
				}

				// Extract the events with participation status and filter out null events
				const eventsWithStatus: UserEventData[] =
					data
						?.map((item) => ({
							event: item.events,
							isParticipating: item.isParticipating,
						}))
						.filter((item): item is UserEventData => item.event !== null) || [];

				setUserEvents(eventsWithStatus);
			} catch (err) {
				console.error("Unexpected error:", err);
				setError("An unexpected error occurred");
			} finally {
				setLoading(false);
			}
		};

		if (!sessionLoading) {
			fetchUserEvents();
		}
	}, [user?.id, sessionLoading]);

	const events = userEvents.map((item) => item.event);
	const categories = ["All", ...new Set(events.map((e) => e.event_category))];
	const [selectedCategory, setSelectedCategory] = useState<string>("All");
	const filteredUserEvents =
		selectedCategory === "All"
			? userEvents
			: userEvents.filter((item) => item.event.event_category === selectedCategory);

	// Loading state
	if (sessionLoading || loading) {
		return <Loading />;
	}

	// Not authenticated
	if (!user) {
		return (
			<main className="flex min-h-screen items-center justify-center px-6">
				<div className="text-center">
					<h1 className="mb-4 font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
						Authentication Required
					</h1>
					<p className="font-mono text-lg text-green-300">
						Please sign in to view your registered events.
					</p>
				</div>
			</main>
		);
	}

	// Error state
	if (error) {
		return (
			<main className="flex min-h-screen items-center justify-center px-6">
				<div className="text-center">
					<h1 className="mb-4 font-mono text-4xl font-extrabold tracking-tight text-red-400 sm:text-5xl">
						Error
					</h1>
					<p className="font-mono text-lg text-red-300">{error}</p>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen px-6 py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
					My Registered Events
				</h1>
				<p className="mt-4 font-mono text-lg text-green-300">
					Your personalized event dashboard for{" "}
					<span className="glow font-bold text-green-400">SRISTI Techfest</span>.
				</p>
				{events.length > 0 && (
					<p className="mt-2 font-mono text-sm text-gray-400">
						You are registered for {events.length} event{events.length !== 1 ? "s" : ""}
					</p>
				)}
			</div>

			{/* Show category filter only if there are events */}
			{events.length > 0 && (
				<div className="mt-10 flex flex-wrap justify-center gap-3">
					{categories.map((cat) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={`rounded-md border-2 border-[#00FF41] px-5 py-2.5 font-mono text-sm font-medium text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 ${
								selectedCategory === cat
									? "bg-green-600/50 bg-gradient-to-r text-white shadow-lg"
									: "border border-gray-700 bg-[#0D0D0D]/60 text-gray-300 hover:bg-gray-700 hover:text-white"
							}`}
						>
							{cat}
						</button>
					))}
				</div>
			)}

			{/* 🔹 Events Grid */}
			<div className="mx-auto mt-14 max-w-7xl">
				{userEvents.length === 0 ? (
					<div className="py-16 text-center">
						<div className="mx-auto max-w-md">
							<div className="mb-6 text-6xl">🎭</div>
							<h3 className="mb-4 font-mono text-2xl font-bold text-white">
								No Events Registered
							</h3>
							<p className="mb-8 font-mono text-gray-400">
								You haven&apos;t registered for any events yet. Explore our amazing
								events and join the fun!
							</p>
							<Link
								href="/events"
								className="inline-block rounded-md border-2 border-[#00FF41] px-6 py-3 font-mono text-sm font-medium text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 hover:bg-green-600/50 hover:shadow-lg"
							>
								Browse All Events →
							</Link>
						</div>
					</div>
				) : (
					<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{filteredUserEvents.length > 0 ? (
							filteredUserEvents.map((userEvent, index) => (
								<Animated
									key={userEvent.event.id}
									type="slideUp"
									initialDelay={index * 0.1}
								>
									<UserEventCard
										event={userEvent.event}
										isParticipating={userEvent.isParticipating}
									/>
								</Animated>
							))
						) : (
							<div className="col-span-full py-12 text-center">
								<p className="font-mono text-lg text-gray-400">
									No events found in the &quot;{selectedCategory}" category.
								</p>
								<button
									onClick={() => setSelectedCategory("All")}
									className="mt-4 font-mono text-green-400 underline hover:text-green-300"
								>
									Show all events
								</button>
							</div>
						)}
					</div>
				)}
			</div>
		</main>
	);
}
export default EventsClient;
