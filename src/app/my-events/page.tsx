"use client";

import { Animated } from "@/Utils/Animation";
import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard";
import UserEventCard from "@/components/common/UserEventCard";
import useGetLocation from "@/hooks/useCheckLocation";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

function EventsClient() {
	const [userEvents, setUserEvents] = useState<Events[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const { user, loading: sessionLoading } = useSession();
	const { coords, location } = useGetLocation();

	useEffect(() => {
		const fetchUserEvents = async () => {
			if (!user?.id) {
				setLoading(false);
				return;
			}

			setError(null);

			try {
				setLoading(true);
				const userEventResult: any = await apiClient.getUserEvents(user.id);
				console.log(userEventResult);

				// const { data: userEventData, error: userEventError } = await supabase
				// 	.from(db.tables.POSSIBLE_EVENTS_USERS_PAIR)
				// 	.select("event_id")
				// 	.eq("user_id", user.id)
				// 	.eq("isParticipating", true);
				const userEventData = userEventResult.data;
				if (userEventResult.success === false) {
					console.error("Error fetching user events:", userEventResult.message);
					setError("Failed to fetch your events");
					return;
				}
				if (!userEventData || userEventData.length === 0) {
					setUserEvents([]);
					return;
				}

				const eventIds = userEventData.map((ue: any) => ue.event_id);

				const eventsArrayRes: any = await apiClient.getEventsArray(eventIds);
				console.log(eventsArrayRes);
				if (eventsArrayRes.success === false) {
					console.error("Error fetching event details:", eventsArrayRes.message);
					setError("Failed to fetch event details");
					return;
				}

				setUserEvents(eventsArrayRes.data || []);
			} catch (err: any) {
				if (err.status === 404) {
					setUserEvents([]);
					return;
				}
				console.error("Unexpected error:", err);
				setError("An unexpected error occurred");
			} finally {
				setLoading(false);
			}
		};

		if (!sessionLoading) fetchUserEvents();
	}, [user?.id, sessionLoading]);

	const categories = [...new Set(userEvents.map((e) => e.event_category))];
	const [selectedCategory, setSelectedCategory] = useState<string>("");

	useEffect(() => {
		if (categories.length > 0 && !selectedCategory) {
			setSelectedCategory(categories[0]);
		}
	}, [categories, selectedCategory]);

	const filteredEvents = selectedCategory
		? userEvents.filter((e) => e.event_category === selectedCategory)
		: userEvents;

	useEffect(() => setCurrentIndex(0), [selectedCategory]);

	if (sessionLoading || loading) return <Loading />;

	if (!user) {
		return (
			<main className="flex min-h-screen items-center justify-center px-4 sm:px-6">
				<div className="text-center">
					<h1 className="mb-4 font-mono text-3xl font-extrabold text-white sm:text-5xl">
						Authentication Required
					</h1>
					<p className="font-mono text-base text-green-300 sm:text-lg">
						Please sign in to view your registered events.
					</p>
				</div>
			</main>
		);
	}

	if (error) {
		return (
			<main className="flex min-h-screen items-center justify-center px-4 sm:px-6">
				<div className="text-center">
					<h1 className="mb-4 font-mono text-3xl font-extrabold text-red-400 sm:text-5xl">
						Error
					</h1>
					<p className="font-mono text-base text-red-300 sm:text-lg">{error}</p>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen px-4 py-10 sm:px-6 sm:py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="pt-10 font-[matrix] text-3xl font-extrabold tracking-wider text-white sm:text-5xl">
					My Registered Events
				</h1>
				<p className="grenze-gotisch-regular mt-4 font-mono text-base text-green-300 sm:text-lg">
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

			{/* Category Filter */}
			{userEvents.length > 0 && (
				<div className="mt-8 flex flex-wrap justify-center gap-2 px-2 sm:mt-10 sm:gap-3">
					{categories.map((cat) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={`rounded-md border-2 border-[#00FF41] px-4 py-2 font-mono text-sm font-medium transition-all duration-300 sm:px-5 sm:text-base ${
								selectedCategory === cat
									? "bg-green-600/50 text-white shadow-lg"
									: "border-gray-700 bg-[#0D0D0D]/60 text-gray-300 hover:bg-gray-700 hover:text-white"
							}`}
						>
							{cat}
						</button>
					))}
				</div>
			)}

			{/* Event Cards */}
			<div className="mx-auto mt-10 max-w-7xl sm:mt-14">
				{userEvents.length === 0 ? (
					<div className="px-4 py-12 text-center sm:py-16">
						<div className="mx-auto max-w-md">
							<div className="mb-4 text-5xl sm:mb-6 sm:text-6xl">🎭</div>
							<h3 className="mb-3 font-mono text-xl font-bold text-white sm:text-2xl">
								No Events Registered
							</h3>
							<p className="mb-6 font-mono text-sm text-gray-400 sm:text-base">
								You haven&apos;t registered for any events yet. Explore our amazing
								events and join the fun!
							</p>
							<Link
								href="/events"
								className="inline-block rounded-md border-2 border-[#00FF41] px-5 py-2.5 font-mono text-sm font-medium text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 hover:bg-green-600/50 hover:shadow-lg sm:px-6 sm:py-3"
							>
								Browse All Events →
							</Link>
						</div>
					</div>
				) : (
					<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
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
							<div className="col-span-full py-10 text-center sm:py-12">
								<p className="font-mono text-sm text-gray-400 sm:text-lg">
									No events found in “{selectedCategory}”.
								</p>
								<button
									onClick={() => setSelectedCategory(categories[0] || "")}
									className="mt-3 font-mono text-sm text-green-400 underline hover:text-green-300"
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
