"use client";
import React from "react";
import { Events } from "@/types/EventTypes";
import { EventCard } from "@/components/common/EventCard";
import { CheckCircle, Clock, Calendar, MapPin } from "lucide-react";

interface UserEventCardProps {
	event: Events;
	isParticipating: boolean;
	className?: string;
}

const UserEventCard: React.FC<UserEventCardProps> = ({
	event,
	isParticipating,
	className = "",
}) => {
	return (
		<div className={`relative ${className}`}>
			{/* Participation Status Badge */}
			<div className="absolute top-3 right-3 z-10">
				<div
					className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
						isParticipating
							? "border border-green-500/50 bg-green-500/20 text-green-400"
							: "border border-yellow-500/50 bg-yellow-500/20 text-yellow-400"
					}`}
				>
					{isParticipating ? (
						<>
							<CheckCircle className="h-3 w-3" />
							<span>Participating</span>
						</>
					) : (
						<>
							<Clock className="h-3 w-3" />
							<span>Registered</span>
						</>
					)}
				</div>
			</div>

			{/* Event Card */}
			<EventCard event={event} />

			{/* Additional Event Details for My Events */}
			{/* <div className="mt-3 rounded-lg border border-gray-700 bg-gray-900/50 p-3">
				<div className="grid grid-cols-2 gap-3 text-sm">
					<div className="flex items-center gap-2 text-gray-300">
						<Calendar className="h-4 w-4 text-green-400" />
						<span>{new Date(event.date).toLocaleDateString()}</span>
					</div>
					<div className="flex items-center gap-2 text-gray-300">
						<Clock className="h-4 w-4 text-green-400" />
						<span>{event.time}</span>
					</div>
				</div>

				{event.cost > 0 && (
					<div className="mt-2 flex items-center justify-between">
						<span className="text-gray-400 text-sm">Registration Fee:</span>
						<span className="font-mono font-bold text-green-400">₹{event.cost}</span>
					</div>
				)}

				<div className="mt-3 text-center">
					<button className="w-full rounded-md border border-green-500/50 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 transition-colors hover:bg-green-500/20">
						View Event Details
					</button>
				</div>
			</div> */}
		</div>
	);
};

export default UserEventCard;
