"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Animated } from "../../Utils/Animation";

export interface Event {
	id: string;
	title: string;
	date: string;
	location: string;
	description: string;
	image: string;
	href?: string;
	category: string;
}

interface EventCardProps {
	event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
	return (
		<Animated
			type="scale"
			hover
			animateOnView
			initialDelay={0}
			// viewportOnce={true}
			className="group relative overflow-hidden rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-900 via-gray-800 to-black shadow-lg transition"
		>
			{/* Event Image */}
			<div className="relative h-48 w-full">
				<Image
					src={event.image}
					alt={event.title}
					fill
					className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
				/>
				{/* Overlay effect */}
				<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent ease-in-out group-hover:scale-105" />
			</div>

			{/* Event Content */}
			<div className="p-5">
				<h3 className="text-xl font-semibold text-white transition group-hover:text-cyan-400">
					{event.href ? <Link href={event.href}>{event.title}</Link> : event.title}
				</h3>
				<p className="mt-2 text-sm text-gray-400">
					📅 {event.date} | 📍 {event.location}
				</p>
				<p className="mt-3 line-clamp-3 text-gray-300">{event.description}</p>

				{event.href && (
					<Link
						href={event.href}
						className="mt-4 inline-block text-sm font-medium text-cyan-400 transition hover:text-purple-400"
					>
						<p className="flex cursor-pointer items-center justify-center gap-1.5 text-sm font-medium text-cyan-400 transition-all duration-300 hover:gap-2 hover:text-purple-400">
							Learn More
							<span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
								<MoveRight />
							</span>
						</p>
					</Link>
				)}
			</div>
		</Animated>
	);
};

export { EventCard };
