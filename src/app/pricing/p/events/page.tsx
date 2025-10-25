"use client";

import { Animated } from "@/Utils/Animation";
import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard";
import useGetLocation from "@/hooks/useCheckLocation";
import RotatingBorder from "@/components/ui/rotating-border";
import { env } from "@/constatnts/env";
import { useRouter } from "next/navigation";
import Loading from "@/app/loading";
import { useSession } from "@/contexts/SessionContext";

function EventsClient() {
	const [events, setEvents] = useState<Events[]>([]);
	const { loading: sessionLoading } = useSession();
	// 🎯 Event Data

	const { coords, location } = useGetLocation();
	const [loading, setLoading] = useState(false);
	const router = useRouter();
	console.log(coords);
	console.log(location);

	useEffect(() => {
		setLoading(true);
		!env.PAGE_ACCESS && router.push("/events");
		setLoading(false);
	}, []);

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
	if (sessionLoading || loading) return <Loading />;

	return (
		<main className="min-h-screen px-6 py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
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
			{/* 🔹 Events Grid */}
			<div className="mx-auto mt-14 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
				{filteredEvents.length > 0 ? (
					filteredEvents.map((event, index) => (
						// <RotatingBorder>
						<Animated key={event.id} type="slideUp" initialDelay={index * 0.1}>
							<EventCard event={event} pricing />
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
