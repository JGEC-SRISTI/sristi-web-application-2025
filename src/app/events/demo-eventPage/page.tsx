"use client";

import { Animated } from "@/Utils/Animation";
import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard copy";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import { useRouter } from "next/navigation";

function EventsClient() {
	const [events, setEvents] = useState<Events[]>([]);
	const [redirecting, setRedirecting] = useState(false);
	const { user: AutheicatedUser, loading } = useSession();
	const router = useRouter();
	useEffect(() => {
		if (!(AutheicatedUser?.email === "ayanangshudutta1@gmail.com")) {
			setRedirecting(true);
			router.push("/events");
		}
		setRedirecting(false);
	}, [AutheicatedUser, router]);
	// 🎯 Event Data
	useEffect(() => {
		const fetchEvents = async () => {
			const { data, error } = await supabase.from(db.tables.EVENT_TABLE).select("*");
			if (error) {
				console.log(error);
				return;
			}
			if (!data || data[0] === 0) {
				return [];
			}
			setEvents(data);
		};
		fetchEvents();
	}, []);
	console.log(events);
	const categories = ["All", ...new Set(events.map((e) => e.event_category))];
	console.log(categories);
	const [selectedCategory, setSelectedCategory] = useState<string>("All");
	console.log(selectedCategory);
	const filteredEvents =
		selectedCategory === "All"
			? events
			: events.filter((e) => e.event_category === selectedCategory);
	if (loading || redirecting) {
		return <Loading />;
	}
	return (
		<main className="min-h-screen px-6 py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
					✨ Upcoming Events
				</h1>
				<p className="mt-4 text-lg text-gray-300">
					Discover competitions, workshops, and seminars at{" "}
					<span className="font-semibold text-indigo-400">SRISTI Techfest</span>.
				</p>
			</div>
			{/* 🔹 Category Filter */}
			<div className="mt-10 flex flex-wrap justify-center gap-3">
				{categories.map((cat) => (
					<button
						key={cat}
						onClick={() => setSelectedCategory(cat)}
						className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
							selectedCategory === cat
								? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
								: "border border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
						}`}
					>
						{cat}
					</button>
				))}
			</div>
			{/* 🔹 Events Grid */}
			<div className="mx-auto mt-14 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
				{filteredEvents.length > 0 ? (
					filteredEvents.map((event, index) => (
						<Animated key={event.id} type="slideUp" initialDelay={index * 0.1}>
							<EventCard event={event} />
						</Animated>
					))
				) : (
					<p className="col-span-full text-center text-gray-400">
						No events found in this category.
					</p>
				)}
			</div>
		</main>
	);
}
export default EventsClient;
