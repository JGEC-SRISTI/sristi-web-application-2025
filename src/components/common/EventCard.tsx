"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Animated } from "../../Utils/Animation";
import { Button } from "../ui/button";
import { useEventUtilities } from "../../hooks/useEventUtilities";
import { useSafeUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import { redirect, useRouter } from "next/navigation";
import { alreadyPaidForEvent } from "@/Utils/alreadyPaidForEvent";
import { Events } from "@/types/EventTypes";
import RotatingBorder from "../ui/rotating-border";

interface EventCardProps {
	event: Events;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
	const { validateThatTheUserisNotJolite, alreadyRegistered } = useEventUtilities();
	const [loading, setLoading] = useState(false);
	const [loadpay, setLoadPay] = useState(false);
	const { user: SafeUser } = useSafeUser();
	const { user: AutheicatedUser } = useSession();
	const [isRegistered, setIsRegistered] = useState<boolean>(false);
	const [allowed, setAllowed] = useState(false);
	const [shouldCheck, setShouldCheck] = useState(false);

	const router = useRouter();

	const handleClick = async () => {
		if (!SafeUser?.amount_to_be_paid) {
			return;
		}
		if (SafeUser?.amount_to_be_paid <= 200) {
			//might need to fetch the evntid and get the amount for the event ionstead oif hradcoding 200
			alert(
				"You'r total amount is ecceding the Full-Package amouunt thus we are Upgrading you to full package. Enjoy Sristi"
			);
			router.push("/payments/online");
		}
		// console.log(event.id);
		// const isRegistered = await alreadyRegistered(event.id);
		// if (isRegistered) {
		// 	alert("Already Registyeted");
		// } else {
		// 	alert("Error");
		// }
		console.log(event.id);
		router.push(`/individual_payment?eventId=${event.id}`);
	};
	useEffect(() => {
		if (!AutheicatedUser?.id) {
			return;
		}

		const isAllowed = async () => {
			const res = await alreadyPaidForEvent(event.id, AutheicatedUser?.id);
			setAllowed(res);
		};
		isAllowed();
	}, [shouldCheck, event.id, AutheicatedUser]);
	const handleEnter = () => {
		// if (!isAllowed) {
		// 	redirect(`/individual_payment?eventId=${event.id}`);
		// }
		setShouldCheck(true);
		if (allowed || SafeUser?.paid) {
			router.push(`/events/${event.id}`);
		} else {
			router.push(`/individual_payment?eventId=${event.id}`);
		}
	};

	useEffect(() => {
		const checkIfRegisteredForEvent = async () => {
			if (!AutheicatedUser) return;
			try {
				const res = await alreadyRegistered(event.id);
				setIsRegistered(res);
			} catch (error) {
				setIsRegistered(false);
				console.error("Error checking registration:", error);
			}
		};
		checkIfRegisteredForEvent();
	}, [AutheicatedUser, alreadyRegistered, SafeUser, event.id]);

	useEffect(() => {
		if (!SafeUser || !AutheicatedUser) return;
		if (!SafeUser.college || !AutheicatedUser.email) return;

		try {
			setLoading(true);
			setLoadPay(() => validateThatTheUserisNotJolite());
		} catch (error) {
			setLoadPay(false);
			console.error("Error occured loadinfg pay in section 2", error);
		} finally {
			setLoading(false);
		}
	}, [SafeUser, AutheicatedUser]);
	if (loading || isRegistered === null) return <Loading />;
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
					{event.brochure ? (
						<Link href={`/events/${event.id}`}>{event.title}</Link>
					) : (
						event.title
					)}
				</h3>
				<p className="mt-2 text-sm text-gray-400">
					📅 {event.date} | ⌛ {event.time}
				</p>
				<p className="mt-3 line-clamp-3 text-gray-300">{event.description}</p>

				{event.id && (
					<Link
						href={`/events/${event.id}`}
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
			{isRegistered || SafeUser?.paid ? (
				<div
					className="m-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-2 text-center font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95"
					onClick={handleEnter}
				>
					Enter
				</div>
			) : (
				loadpay && (
					<div className="m-4 flex justify-center">
						<Button
							onClick={handleClick}
							disabled={loading}
							className={`rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2 font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95 ${
								loading ? "cursor-not-allowed opacity-70" : ""
							}`}
						>
							{loading ? "Loading..." : "Pay Now"}
						</Button>
					</div>
				)
			)}
		</Animated>
	);
};

export { EventCard };
