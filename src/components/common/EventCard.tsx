"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight, Clock, Calendar, Lock, Unlock } from "lucide-react";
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

interface EventCardProps {
	event: Events;
	pricing?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, pricing = false }) => {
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
			alert(
				"SYSTEM_ALERT: Total amount exceeds Full-Package threshold. Upgrading to full package. Welcome to SRISTI."
			);
			router.push("/payments/online");
		}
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
			className="rounded-xl border-2 border-[#00FF41] bg-[#0D0D0D]/60 font-mono text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm"
		>
			{/* Background Glow Effect */}
			<div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

			{/* Event Image */}
			<div className="relative h-52 w-full overflow-hidden">
				<Image
					src={"/logo/sristi-logo.png"}
					alt={event.title}
					fill
					className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

				{/* Status Badge */}
				{pricing && (
					<div className="absolute top-3 right-3 z-10">
						<div
							className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur-sm ${
								isRegistered || SafeUser?.paid
									? "border border-green-500/30 bg-green-500/20 text-green-300"
									: "border border-yellow-500/30 bg-yellow-500/20 text-yellow-300"
							}`}
						>
							{isRegistered || SafeUser?.paid ? (
								<>
									<Unlock size={12} />
									<span>ACCESS_GRANTED</span>
								</>
							) : (
								<>
									<Lock size={12} />
									<span>AWAITING_PAYMENT</span>
								</>
							)}
						</div>
					</div>
				)}

				{/* Cost Badge */}
				{loadpay && !isRegistered && !SafeUser?.paid && (
					<div className="absolute top-3 left-3 z-10">
						<div className="rounded-full border border-cyan-500/30 bg-black/80 px-3 py-1.5 text-xs font-bold text-cyan-300 backdrop-blur-sm">
							{event.cost} CREDITS
						</div>
					</div>
				)}
			</div>

			{/* Event Content */}
			<div className="relative bg-transparent p-5 backdrop-blur-sm">
				<h3 className="group-hover:glow-green mb-3 text-xl leading-tight font-bold text-green-400 transition-all duration-300 group-hover:text-green-300">
					{event.brochure ? (
						<Link
							href={`/events/${event.id}`}
							className="transition-colors hover:text-green-200"
						>
							{event.title}
						</Link>
					) : (
						event.title
					)}
				</h3>

				{/* Event Details */}
				<div className="mb-4 space-y-2">
					<div className="flex items-center gap-2 text-sm text-green-300/80">
						<Calendar size={14} className="text-green-500" />
						<span>{event.date}</span>
					</div>
					<div className="flex items-center gap-2 text-sm text-green-300/80">
						<Clock size={14} className="text-green-500" />
						<span>{event.time}</span>
					</div>
				</div>

				{/* Description */}
				<p className="mb-4 line-clamp-3 text-sm leading-relaxed text-green-200/70">
					{event.description}
				</p>

				{/* Access Protocol Link */}
				{event.id && (
					<Link
						href={`/events/${event.id}`}
						className="group/link inline-flex items-center gap-2 text-sm font-medium text-green-400 transition-all duration-300 hover:gap-3 hover:text-green-300"
					>
						<span>ACCESS_PROTOCOL</span>
						<MoveRight
							size={16}
							className="transition-transform duration-300 group-hover/link:translate-x-1"
						/>
					</Link>
				)}
			</div>

			{pricing && (
				<div className="border-t border-green-500/20 bg-black/40 p-5 backdrop-blur-sm">
					{isRegistered || SafeUser?.paid ? (
						<button
							onClick={handleEnter}
							className="w-full rounded-lg border border-green-500/30 bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-green-500 hover:to-green-600 hover:shadow-green-500/25 active:scale-[0.98]"
						>
							ENTER_MATRIX
						</button>
					) : loadpay ? (
						<Button
							onClick={handleClick}
							disabled={loading}
							className={`w-full rounded-lg border border-cyan-500/30 bg-gradient-to-r from-cyan-600 to-cyan-700 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500 hover:to-cyan-600 hover:shadow-cyan-500/25 active:scale-[0.98] ${
								loading ? "cursor-not-allowed opacity-50" : ""
							}`}
						>
							{loading ? (
								<span className="flex items-center gap-2">
									<div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
									INITIALIZING...
								</span>
							) : (
								`PAY_CREDITS: ${event.cost}`
							)}
						</Button>
					) : (
						<Button
							onClick={() => router.push("/payments/online")}
							disabled={loading}
							className={`w-full rounded-lg border border-cyan-500/30 bg-gradient-to-r from-cyan-600 to-cyan-700 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500 hover:to-cyan-600 hover:shadow-cyan-500/25 active:scale-[0.98] ${
								loading ? "cursor-not-allowed opacity-50" : ""
							}`}
						>
							{loading ? (
								<span className="flex items-center gap-2">
									<div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
									INITIALIZING...
								</span>
							) : (
								`PAY_CREDITS: 1000`
							)}
						</Button>
					)}
				</div>
			)}

			{/* Hover Border Effect */}
			<div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r from-green-500/0 via-cyan-500/0 to-green-500/0 bg-[length:200%_100%] bg-left opacity-0 transition-all duration-700 group-hover:bg-right group-hover:opacity-100" />
		</Animated>
	);
};

export { EventCard };
