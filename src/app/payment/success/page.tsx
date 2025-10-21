"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSafeUser } from "@/contexts/UserContext";
import { CheckCircle, ArrowRight, Calendar, CreditCard } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";
import { Events } from "@/types/EventTypes";
import Loading from "@/app/loading";
import { env } from "@/constatnts/env";

const PaymentSuccessPage = () => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const eventId = searchParams.get("eventId");
	const { user: safeUser } = useSafeUser();
	const [event, setEvent] = useState<Events | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchEventDetails = async () => {
			if (!eventId) {
				router.push("/events");
				return;
			}

			try {
				const { data, error } = await supabase
					.from(db.tables.EVENT_TABLE)
					.select("*")
					.eq("id", eventId)
					.single();

				if (error || !data) {
					env.ENV_STATE === "dev" && console.error("Error fetching event:", error);
					router.push("/events");
					return;
				}

				setEvent(data);
			} catch (error) {
				env.ENV_STATE === "dev" && console.error("Error:", error);
				router.push("/events");
			} finally {
				setLoading(false);
			}
		};

		fetchEventDetails();
	}, [eventId, router]);

	if (loading) return <Loading />;

	if (!event) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="text-center">
					<h1 className="mb-4 text-2xl font-bold text-white">Event not found</h1>
					<button
						onClick={() => router.push("/events")}
						className="rounded-lg bg-green-600 px-6 py-2 text-white hover:bg-green-500"
					>
						Go to Events
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="flex min-h-screen items-center justify-center px-4">
			<div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-8 text-center">
				{/* Success Icon */}
				<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
					<CheckCircle className="h-8 w-8 text-green-400" />
				</div>

				{/* Success Message */}
				<h1 className="mb-2 text-2xl font-bold text-white">Payment Successful!</h1>
				<p className="mb-6 text-gray-400">
					You now have access to{" "}
					<span className="font-semibold text-green-400">{event.title}</span>
				</p>

				{/* Event Details */}
				<div className="mb-6 space-y-3 rounded-lg bg-gray-900/50 p-4">
					<div className="flex items-center justify-between text-sm">
						<span className="text-gray-400">Event Cost:</span>
						<span className="font-semibold text-green-400">₹{event.cost}</span>
					</div>
					<div className="flex items-center gap-2 text-sm text-gray-300">
						<Calendar className="h-4 w-4 text-green-400" />
						<span>
							{event.date} at {event.time}
						</span>
					</div>
				</div>

				{/* Action Buttons */}
				<div className="space-y-3">
					<button
						onClick={() => router.push(`/events/${eventId}`)}
						className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-500"
					>
						View Event Details
						<ArrowRight className="h-4 w-4" />
					</button>

					<button
						onClick={() => router.push("/pricing/p/events")}
						className="w-full rounded-lg border border-gray-600 px-6 py-3 font-semibold text-white transition-colors hover:border-gray-500"
					>
						Browse More Events
					</button>
				</div>

				{/* Quick Actions */}
				<div className="mt-6 border-t border-gray-800 pt-6">
					<div className="flex justify-center space-x-4 text-sm">
						<button
							onClick={() => router.push("/my-events")}
							className="text-gray-400 hover:text-white"
						>
							My Events
						</button>
						<button
							onClick={() => router.push("/pricing")}
							className="text-cyan-400 hover:text-cyan-300"
						>
							View Pricing
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PaymentSuccessPage;
