"use client";

import { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { useEffect, useState } from "react";
import { EventCard } from "@/components/common/EventCard";

function EventsClient() {
	const [events, setEvents] = useState<Events[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);

	const [selectedCategory, setSelectedCategory] = useState<string>("");

	useEffect(() => {
		const fetchEvents = async () => {
			const { data, error } = await supabase.from(db.tables.EVENT_TABLE).select("*");
			if (error) {
				console.log(error);
				return;
			}
			if (!data || data.length === 0) {
				setEvents([]);
				return;
			}
			setEvents(data);
		};
		fetchEvents();
	}, []);

	const categories = [...new Set(events.map((e) => e.event_category))];

	useEffect(() => {
		if (categories.length > 0 && !selectedCategory) {
			setSelectedCategory(categories[0]);
		}
	}, [categories, selectedCategory]);
	// Filter events based on selected category
	const filteredEvents = selectedCategory
		? events.filter((e) => e.event_category === selectedCategory)
		: events.filter((e) => e.event_category === categories[0]);
	// console.log(filteredEvents);
	useEffect(() => {
		setCurrentIndex(0);
	}, [selectedCategory]);

	const getVisibleCards = () => {
		if (filteredEvents.length === 0) return { left: null, center: null, right: null };

		const left = currentIndex > 0 ? filteredEvents[currentIndex - 1] : null;
		const center = filteredEvents[currentIndex];
		const right =
			currentIndex < filteredEvents.length - 1 ? filteredEvents[currentIndex + 1] : null;

		return { left, center, right };
	};

	const { left, center, right } = getVisibleCards();

	const goToPrevious = () => {
		if (currentIndex > 0) {
			setCurrentIndex((prevIndex) => prevIndex - 1);
		}
	};

	const goToNext = () => {
		if (currentIndex < filteredEvents.length - 1) {
			setCurrentIndex((prevIndex) => prevIndex + 1);
		}
	};

	const goToIndex = (index: number) => {
		setCurrentIndex(index);
	};

	const canGoPrevious = currentIndex > 0;
	const canGoNext = currentIndex < filteredEvents.length - 1;

	return (
		<main className="min-h-screen bg-transparent px-4 py-12 sm:px-6 lg:px-8">
			{/* Header Section */}
			<div className="mx-auto max-w-7xl text-center">
				<div className="inline-block">
					<h1 className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
						Upcoming Events
					</h1>
					<div className="mt-2 h-1 w-full bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
				</div>
				<p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
					Discover competitions, workshops, and seminars at{" "}
					<span className="font-semibold text-green-400">SRISTI Techfest</span>
				</p>
			</div>

			{/* Category Pills */}
			<div className="mx-auto mt-12 max-w-5xl">
				<div className="flex flex-wrap items-center justify-center gap-3">
					{categories.map((cat) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={`group relative overflow-hidden rounded-full px-6 py-2.5 font-medium transition-all duration-300 ${
								selectedCategory === cat
									? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/50"
									: "bg-gray-800/50 text-gray-300 backdrop-blur-sm hover:bg-gray-700/70 hover:text-white"
							}`}
						>
							<span className="relative z-10">{cat}</span>
							{selectedCategory === cat && (
								<div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 opacity-20 blur-xl"></div>
							)}
						</button>
					))}
				</div>
			</div>

			{/* Carousel Section */}
			<div className="relative mx-auto mt-16 max-w-7xl">
				<div className="relative flex min-h-[500px] items-center justify-center overflow-hidden">
					{filteredEvents.length > 0 ? (
						<>
							{/* Navigation Button - Left */}
							<button
								onClick={goToPrevious}
								disabled={!canGoPrevious}
								className={`absolute left-0 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 transition-all duration-300 sm:left-4 lg:left-8 ${
									canGoPrevious
										? "hover:scale-110 hover:shadow-green-500/50"
										: "cursor-not-allowed opacity-30"
								}`}
								aria-label="Previous event"
							>
								<svg
									className="h-6 w-6"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2.5}
										d="M15 19l-7-7 7-7"
									/>
								</svg>
							</button>

							{/* Cards Container */}
							<div className="flex w-full items-center justify-center gap-6 px-20">
								{/* Left Card */}
								{left ? (
									<div className="hidden w-80 scale-95 opacity-50 lg:block">
										<div className="pointer-events-none">
											<EventCard event={left} />
										</div>
									</div>
								) : (
									<div className="hidden w-80 lg:block"></div>
								)}

								{/* Center Card */}
								<div className="z-10 w-full max-w-md sm:max-w-lg">
									<div className="transform transition-transform duration-300 hover:scale-[1.02]">
										{center && <EventCard event={center} />}
									</div>
								</div>

								{/* Right Card */}
								{right ? (
									<div className="hidden w-80 scale-95 opacity-50 lg:block">
										<div className="pointer-events-none">
											<EventCard event={right} />
										</div>
									</div>
								) : (
									<div className="hidden w-80 lg:block"></div>
								)}
							</div>

							{/* Navigation Button - Right */}
							<button
								onClick={goToNext}
								disabled={!canGoNext}
								className={`absolute right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 transition-all duration-300 sm:right-4 lg:right-8 ${
									canGoNext
										? "hover:scale-110 hover:shadow-green-500/50"
										: "cursor-not-allowed opacity-30"
								}`}
								aria-label="Next event"
							>
								<svg
									className="h-6 w-6"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2.5}
										d="M9 5l7 7-7 7"
									/>
								</svg>
							</button>
						</>
					) : (
						<div className="rounded-2xl border border-gray-800 bg-gray-900/50 px-8 py-16 text-center backdrop-blur-sm">
							<div className="mb-4 text-5xl">🔍</div>
							<p className="text-lg text-gray-400">
								No events found in this category
							</p>
						</div>
					)}
				</div>

				{/* Dot Indicators */}
				{filteredEvents.length > 1 && (
					<div className="mt-8 flex items-center justify-center gap-2">
						{filteredEvents.map((_, index) => (
							<button
								key={index}
								onClick={() => goToIndex(index)}
								className={`transition-all duration-300 ${
									index === currentIndex
										? "h-2.5 w-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 shadow-lg shadow-green-500/50"
										: "h-2.5 w-2.5 rounded-full bg-gray-600 hover:bg-gray-400"
								}`}
								aria-label={`Go to event ${index + 1}`}
							/>
						))}
					</div>
				)}

				{/* Event Counter */}
				{filteredEvents.length > 0 && (
					<div className="mt-6 text-center">
						<span className="inline-flex items-center gap-2 rounded-full bg-gray-800/50 px-4 py-1.5 text-sm font-medium text-gray-300 backdrop-blur-sm">
							<span className="text-green-400">{currentIndex + 1}</span>
							<span className="text-gray-500">/</span>
							<span>{filteredEvents.length}</span>
						</span>
					</div>
				)}
			</div>
		</main>
	);
}

export default EventsClient;
