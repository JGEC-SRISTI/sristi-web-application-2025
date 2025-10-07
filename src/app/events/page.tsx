"use client";

import { useState } from "react";
import { Event, EventCard } from "@/components/common/EventCard";
import { Animated } from "@/Utils/Animation";

function EventsClient() {
	// 🎯 Event Data
	const events: Event[] = [
		{
			id: "1",
			title: "Hackathon 2025",
			date: "March 15, 2025",
			location: "Main Auditorium",
			description: "A 24-hour coding challenge where innovators solve real-world problems.",
			image: "/Events/coding.jpg",
			href: "/events/hackathon-2025",
			category: "Coding",
		},
		{
			id: "2",
			title: "Robotics Challenge",
			date: "March 16, 2025",
			location: "Tech Park Arena",
			description:
				"Showcase your robotics skills in an intense battle of innovation and speed.",
			image: "/Events/robotics.webp",
			href: "/events/robotics-challenge",
			category: "Robotics",
		},
		{
			id: "3",
			title: "Tech Talks",
			date: "March 17, 2025",
			location: "Seminar Hall",
			description: "Industry experts share insights on AI, Blockchain, and Cybersecurity.",
			image: "/Events/TEDxJGEC.png",
			href: "/events/tech-talks",
			category: "Seminars",
		},
		{
			id: "4",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Workshops",
		},
		{
			id: "5",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "6",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "7",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "8",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "9",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "10",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "11",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
		{
			id: "12",
			title: "Workshop on AI",
			date: "March 18, 2025",
			location: "Lab 3",
			description: "Hands-on workshop exploring AI and ML applications.",
			image: "/Events/robotics.webp",
			href: "/events/ai-workshop",
			category: "Roteliar",
		},
	];

	const categories = ["All", ...new Set(events.map((e) => e.category))];

	const [selectedCategory, setSelectedCategory] = useState<string>("All");

	const filteredEvents =
		selectedCategory === "All" ? events : events.filter((e) => e.category === selectedCategory);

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
