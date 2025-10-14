"use client";

import { Animated } from "@/Utils/Animation";
import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard";
import useGetLocation from "@/hooks/useCheckLocation";
import RotatingBorder from "@/components/ui/rotating-border";

function EventsClient() {
	const [events, setEvents] = useState<Events[]>([]);
	// 🎯 Event Data

	const { coords, location } = useGetLocation();

	console.log(coords);
	console.log(location);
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

	return (
		<main className="min-h-screen px-6 py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
					Upcoming Events
				</h1>
				<p className="mt-4 font-mono text-lg text-green-300">
					Discover competitions, workshops, and seminars at{" "}
					<span className="glow font-bold text-green-400">SRISTI Techfest</span>.
				</p>
			</div>

			{/* 🔹 Category Filter - Matrix Style */}
			<div className="mt-10 flex flex-wrap justify-center gap-3">
				{categories.map((cat) => (
					<button
						key={cat}
						onClick={() => setSelectedCategory(cat)}
						className={`rounded-none border px-5 py-2.5 font-mono text-sm transition-all duration-300 ${
							selectedCategory === cat
								? "border-green-400 bg-green-500 text-black shadow-lg shadow-green-500/50"
								: "border-green-700 bg-black text-green-400 hover:border-green-500 hover:bg-green-900 hover:text-green-300"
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
						// <RotatingBorder>
						<Animated key={event.id} type="slideUp" initialDelay={index * 0.1}>
							<EventCard event={event} />
						</Animated>
						// </RotatingBorder>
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
