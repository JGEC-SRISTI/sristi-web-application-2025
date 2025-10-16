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

function EventsClient() {
	const [userEvents, setUserEvents] = useState<Events[]>([]);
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
				const { data: userEventData, error: userEventError } = await supabase
					.from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
					.select("event_id")
					.eq("user_id", user.id)
					.eq("isParticipating", true);

				if (userEventError) {
					console.error("Error fetching user events:", error);
					setError("Failed to fetch your events");
					return;
				}
				if (!userEventData || userEventData.length === 0) {
					setUserEvents([]);
					return;
				}
				// Extract event IDs
				const eventIds = userEventData.map((ue) => ue.event_id);
				// Fetch event details for the extracted IDs
				const { data, error: eventsError } = await supabase
					.from(db.tables.EVENT_TABLE)
					.select("*")
					.in("id", eventIds);

				if (eventsError) {
					console.error("Error fetching event details:", eventsError);
					setError("Failed to fetch event details");
					return;
				}
				if (!data || data.length === 0) {
					setUserEvents([]);
					return;
				}
				// console.log(data);
				const mapEvents = data.map((event) => event);
				// console.log(mapEvents);
				setUserEvents(mapEvents);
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

	const categories = [...new Set(userEvents.map((e) => e.event_category))];
	const [selectedCategory, setSelectedCategory] = useState<string>("");
	useEffect(() => {
		if (categories.length > 0 && !selectedCategory) {
			setSelectedCategory(categories[0]);
		}
	}, [categories, selectedCategory]);
	// Filter events based on selected category
	const filteredEvents = selectedCategory
		? userEvents.filter((e) => e.event_category === selectedCategory)
		: userEvents.filter((e) => e.event_category === categories[0]);
	// console.log(filteredEvents);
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
				{userEvents.length > 0 && (
					<p className="mt-2 font-mono text-sm text-gray-400">
						You are registered for {userEvents.length} event
						{userEvents.length !== 1 ? "s" : ""}
					</p>
				)}
			</div>

			{/* Show category filter only if there are events */}
			{userEvents.length > 0 && (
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

			{/* Events Grid */}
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
						{filteredEvents.length > 0 ? (
							filteredEvents.map((userEvent, index) => (
								<Animated
									key={userEvent.id}
									type="slideUp"
									initialDelay={index * 0.1}
								>
									<UserEventCard event={userEvent} isParticipating={true} />
								</Animated>
							))
						) : (
							<div className="col-span-full py-12 text-center">
								<p className="font-mono text-lg text-gray-400">
									No events found in the &quot;{selectedCategory}&quot; category.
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
