"use client";

import Loading from "@/app/loading";
// import { Button } from "@/components/ui/button";
import { db } from "@/constatnts/db-details";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { supabase } from "@/lib/supabase/client";
import { Events } from "@/types/EventTypes";
// import { alreadyPaidForEvent } from "@/Utils/alreadyPaidForEvent";
import {
	ArrowLeft,
	Calendar,
	CalendarDays,
	Clock,
	FileText,
	IndianRupee,
	User,
	View,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect, useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const EventIdPage = () => {
	// const router = useRouter();
	const [eventData, setEventData] = useState<Events>();
	const params = useParams();
	const { user: SafeUser } = useSafeUser();
	const { user: AuthenticatedUser } = useSession();
	const [loading, setLoading] = useState(false);
	const [download, callDownload] = useState(false);
	const router = useRouter();

	const eventId = Array.isArray(params.eventId) ? params.eventId[0] : params.eventId;

	// useEffect(() => {
	// 	if (!AuthenticatedUser?.id || !eventId) {
	// 		return;
	// 	}

	// 	const isAllowed = async () => {
	// 		setLoading(true);
	// 		const res = await alreadyPaidForEvent(eventId, AuthenticatedUser?.id);
	// 		if (!SafeUser?.paid) {
	// 			//has not paid in full

	// 			if (!res) {
	// 				router.push("/events");
	// 				return;
	// 			}
	// 		}
	// 		setLoading(false);
	// 	};
	// 	isAllowed();
	// }, [eventId, AuthenticatedUser]);
	useEffect(() => {
		if (!eventId) return;
		const fetchUser = async () => {
			setLoading(true);
			const { data, error } = await supabase
				.from(db.tables.EVENT_TABLE)
				.select("*")
				.eq("id", eventId);
			if (error) {
				console.log(error);
				return null;
			}
			if (!data || data.length === 0) {
				return null;
			}
			setEventData(data[0]);
			setLoading(false);
		};

		fetchUser();
	}, [eventId]);
	useEffect(() => {
		const downloadFile = async () => {
			// Use the JS library to download a file.
			console.log(eventData?.brochure);
			router.push(eventData?.brochure ?? "");
			// if (error) {
			// 	console.log(error);
			// }
		};
		downloadFile();
	}, [download]);

	if (loading || !eventData) return <Loading />;

	return (
		<main className="min-h-screen bg-gray-50 p-4 sm:p-8">
			<div className="mx-auto max-w-5xl">
				<Link
					href="/events"
					className="mb-6 inline-flex items-center text-blue-600 hover:underline"
				>
					<ArrowLeft size={18} className="mr-2" />
					Back to All Events
				</Link>

				<div className="overflow-hidden rounded-xl bg-white shadow-lg md:grid md:grid-cols-2 md:gap-8">
					{/* Image Section */}
					<div className="relative aspect-video w-full">
						<Image
							src={eventData.image}
							alt={eventData.title}
							layout="fill"
							objectFit="contain"
							className="p-4"
						/>
					</div>

					{/* Details Section */}
					<div className="flex flex-col p-6 md:p-8">
						{eventData.team_category && (
							<span className="mb-3 inline-block self-start rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
								{eventData.team_category}
							</span>
						)}
						{eventData.event_category && (
							<span className="mb-3 inline-block self-start rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
								{eventData.event_category}
							</span>
						)}
						<h1 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
							{eventData.title}
						</h1>

						<div className="mb-4 flex flex-col space-y-3 border-t border-b border-gray-200 py-4 text-gray-600">
							<div className="flex items-center">
								<Calendar size={20} className="mr-3 text-blue-500" />
								<span className="text-lg">{eventData.date}</span>
							</div>
							<div className="flex items-center">
								<Clock size={20} className="mr-3 text-blue-500" />
								<span className="text-lg">{eventData.time}</span>
							</div>
						</div>

						<div className="mb-6">
							<h2 className="mb-2 text-xl font-bold text-gray-800">
								About the Event
							</h2>
							<p className="leading-relaxed text-gray-700">{eventData.description}</p>
						</div>

						<div className="mt-auto">
							<div className="mb-6 flex items-center rounded-lg bg-gray-100 p-3 text-sm text-gray-600">
								<User size={20} className="mr-3 text-gray-500" />
								<div>
									<p className="font-bold text-gray-800">
										{eventData.event_lead}
									</p>
									<p>{eventData.event_lead_contact}</p>
								</div>
							</div>

							{eventData.brochure && (
								<a
									href={eventData.brochure}
									target="_blank"
									rel="noopener noreferrer"
									className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 font-bold text-white transition-colors duration-300 hover:bg-blue-700"
								>
									<FileText size={18} className="mr-2" />
									View Brochure
								</a>
							)}
						</div>
					</div>
				</div>
			</div>
		</main>
	);
};

export default EventIdPage;
