"use client";

import type { Events } from "@/types/EventTypes";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState, useRef } from "react";
import { EventCard } from "@/components/common/EventCard";
import { db } from "@/constatnts/db-details";
import { set } from "zod";
import Loading from "../loading";

function EventsClient() {
	const [events, setEvents] = useState<Events[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isAnimating, setIsAnimating] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState<string>("");
	const [loading, setLoading] = useState(false);
	const [direction, setDirection] = useState<"left" | "right">("right");
	const prevIndexRef = useRef(0);
	const categories = useRef<string[]>([]).current;

	useEffect(() => {
		const fetchEvents = async () => {
			setLoading(true);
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
			categories.length = 0;
			categories.push(...new Set(data.map((e) => e.event_category)));
			if (categories.length > 0 && !selectedCategory) {
				setSelectedCategory(categories[0]);
			}
			setLoading(false);
		};
		fetchEvents();
	}, []);

	const filteredEvents = selectedCategory
		? events.filter((e) => e.event_category === selectedCategory)
		: [];

	useEffect(() => {
		setCurrentIndex(0);
		setIsAnimating(false);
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
		if (currentIndex > 0 && !isAnimating) {
			setIsAnimating(true);
			setCurrentIndex((prevIndex) => prevIndex - 1);
			setTimeout(() => setIsAnimating(false), 500);
		}
	};

	const goToNext = () => {
		if (currentIndex < filteredEvents.length - 1 && !isAnimating) {
			setIsAnimating(true);
			setCurrentIndex((prevIndex) => prevIndex + 1);
			setTimeout(() => setIsAnimating(false), 500);
		}
	};

	const goToIndex = (index: number) => {
		if (index !== currentIndex && !isAnimating) {
			setIsAnimating(true);
			setCurrentIndex(index);
			setTimeout(() => setIsAnimating(false), 500);
		}
	};

	const canGoPrevious = currentIndex > 0;
	const canGoNext = currentIndex < filteredEvents.length - 1;

	if (loading) {
		return <Loading />;
	}

	return (
		<main className="min-h-screen bg-transparent px-4 py-12 sm:px-6 lg:px-8">
			{/* Header Section */}
			<div className="mx-auto max-w-7xl text-center">
				<div className="animate-fade-in-up inline-block">
					<h1 className="doto-regular bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text pt-10 text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
						Upcoming Events
					</h1>
					<div className="mt-2 h-1 w-full bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
				</div>
				<p className="grenze-gotisch-regular animate-fade-in-up mx-auto mt-6 max-w-2xl text-9xl leading-relaxed text-gray-300 sm:text-xl">
					Discover competitions, workshops, and seminars at{" "}
					<span className="font-semibold text-green-400">SRISTI Techfest</span>
				</p>
			</div>

			{/* Category Pills */}
			<div className="mx-auto mt-12 max-w-5xl">
				<div className="flex flex-wrap items-center justify-center gap-3">
					{categories.map((cat, idx) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={`group relative overflow-hidden rounded-full px-6 py-2.5 font-medium transition-all duration-300 ${
								selectedCategory === cat
									? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/50"
									: "bg-gray-800/50 text-gray-300 backdrop-blur-sm hover:bg-gray-700/70 hover:text-white"
							}`}
							style={{
								animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both`,
							}}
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
								disabled={!canGoPrevious || isAnimating}
								className={`absolute left-0 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 transition-all duration-300 max-sm:left-1/15 sm:left-4 lg:left-8 ${
									canGoPrevious && !isAnimating
										? "hover:scale-110 hover:shadow-green-500/50 active:scale-95"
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
									<div
										className={`hidden w-80 transition-all duration-500 ease-in-out lg:block ${
											isAnimating
												? direction === "right"
													? "animate-slide-out-left"
													: "animate-slide-in-left"
												: ""
										}`}
										style={{
											opacity: isAnimating && direction === "right" ? 0 : 0.8,
											transform:
												isAnimating && direction === "right"
													? "scale(0.8)"
													: "scale(0.95)",
										}}
									>
										<div className="pointer-events-none">
											<EventCard event={left} />
										</div>
									</div>
								) : (
									<div className="hidden w-80 lg:block"></div>
								)}

								{/* Center Card */}
								<div
									className={`z-10 w-full max-w-md transition-all duration-500 ease-in-out sm:max-w-lg ${
										isAnimating
											? direction === "right"
												? "animate-slide-in-right"
												: "animate-slide-in-left"
											: ""
									}`}
								>
									<div className="transform transition-transform duration-300 hover:scale-[1.02]">
										{center && <EventCard event={center} />}
									</div>
								</div>

								{/* Right Card */}
								{right ? (
									<div
										className={`hidden w-80 transition-all duration-500 ease-in-out lg:block ${
											isAnimating
												? direction === "left"
													? "animate-slide-out-right"
													: "animate-slide-in-right"
												: ""
										}`}
										style={{
											opacity: isAnimating && direction === "left" ? 0 : 0.8,
											transform:
												isAnimating && direction === "left"
													? "scale(0.8)"
													: "scale(0.95)",
										}}
									>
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
								disabled={!canGoNext || isAnimating}
								className={`absolute right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 transition-all duration-300 max-sm:right-1/15 sm:right-4 lg:right-8 ${
									canGoNext && !isAnimating
										? "hover:scale-110 hover:shadow-green-500/50 active:scale-95"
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
						<div className="relative overflow-hidden rounded-lg border border-green-500/30 bg-black/90 px-8 py-16 text-center backdrop-blur-md">
							{/* Glowing border effect */}
							<div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-500/10 to-cyan-500/10 blur-sm"></div>

							<div className="relative z-10">
								<div className="mb-4 animate-pulse text-5xl">🔍</div>
								<p className="font-mono text-lg tracking-wider text-green-400">
									No events found in this category
								</p>
								<div className="mt-4 font-mono text-sm text-green-500/60">
									SYSTEM.SCAN_COMPLETE
								</div>
							</div>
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
								disabled={isAnimating}
								className={`transition-all duration-300 ${
									index === currentIndex
										? "animate-pulse-glow h-2.5 w-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 shadow-lg shadow-green-500/50"
										: "h-2.5 w-2.5 rounded-full bg-gray-600 hover:bg-gray-400"
								} ${isAnimating ? "cursor-not-allowed" : ""}`}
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
