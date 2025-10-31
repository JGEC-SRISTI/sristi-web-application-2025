"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight, Lock, Unlock } from "lucide-react";
import { Animated } from "../../Utils/Animation";
import { useEventUtilities } from "../../hooks/useEventUtilities";
import { useSafeUser } from "@/contexts/UserContext";
import { useEffect, useState, memo } from "react";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import { usePathname, useRouter } from "next/navigation";
import alreadyPaidForEvent from "@/Utils/alreadyPaidForEvent";
import { Events } from "@/types/EventTypes";
import IndividualEventPaymentButton from "../payment/IndividualEventPaymentButton";
import { env } from "@/constatnts/env";
import { Button } from "../ui/button";

interface EventCardProps {
	event: Events;
	pricing?: boolean;
}

const EventCard: React.FC<EventCardProps> = memo(({ event, pricing = false }) => {
	const { validateThatTheUserisNotJolite, alreadyRegistered } = useEventUtilities();
	const [loading, setLoading] = useState(false);
	const [loadpay, setLoadPay] = useState(false);
	const [clicked, setClicked] = useState(false);
	const { user: SafeUser } = useSafeUser();
	const { user: AutheicatedUser } = useSession();
	const [isRegistered, setIsRegistered] = useState<boolean>(false);
	const [allowed, setAllowed] = useState(true);
	const [shouldCheck, setShouldCheck] = useState(true);
	const pathname = usePathname();
	env.ENV_STATE === "dev" && console.log("Event Card Rendered for:", event.title);
	env.ENV_STATE === "dev" && console.log(pathname);
	const router = useRouter();

	const canPayForEvent = () => {
		if (!SafeUser || !AutheicatedUser) {
			return false;
		}
		if (SafeUser.paid) {
			return false;
		}
		if (allowed) {
			return false;
		}
		return true;
	};

	// useEffect(() => {
	// 	if (!AutheicatedUser?.id) {
	// 		return;
	// 	}

	// 	const isAllowed = async () => {
	// 		const res = await alreadyPaidForEvent(event.id, AutheicatedUser?.id);
	// 		setAllowed(res);
	// 	};
	// 	isAllowed();
	// }, [shouldCheck, event.id, AutheicatedUser]);

	const handleEnter = () => {
		setClicked(true);
		setShouldCheck(true);
		if (allowed || SafeUser?.paid) {
			router.push(`/events/${event.id}`);
		} else {
			router.push(`/individual_payment?eventId=${event.id}`);
		}
	};

	// useEffect(() => {
	// 	const checkIfRegisteredForEvent = async () => {
	// 		if (!AutheicatedUser) return;
	// 		try {
	// 			const res = await alreadyRegistered(event.id);
	// 			setIsRegistered(res);
	// 		} catch (error) {
	// 			setIsRegistered(false);
	// 			env.ENV_STATE === "dev" && console.error("Error checking registration:", error);
	// 		}
	// 	};
	// 	checkIfRegisteredForEvent();
	// }, [AutheicatedUser, alreadyRegistered, SafeUser, event.id]);

	useEffect(() => {
		if (!SafeUser || !AutheicatedUser) return;
		if (!SafeUser.college || !AutheicatedUser.email) return;

		try {
			setLoading(true);
			setLoadPay(() => validateThatTheUserisNotJolite());
		} catch (error) {
			setLoadPay(false);
			env.ENV_STATE === "dev" &&
				console.error("Error occured loadinfg pay in section 2", error);
		} finally {
			setLoading(false);
		}
	}, [SafeUser, AutheicatedUser, validateThatTheUserisNotJolite]);

	if (loading || isRegistered === null) return <Loading />;

	return (
		<Animated
			type="scale"
			hover
			animateOnView
			initialDelay={0}
			className="group xs:h-[380px] relative h-[350px] overflow-hidden rounded-xl border border-green-500/20 bg-black shadow-lg shadow-green-500/10 transition-all duration-500 hover:border-green-400/40 hover:shadow-xl hover:shadow-green-500/20 sm:h-[450px] sm:rounded-2xl sm:shadow-xl sm:shadow-green-500/10 sm:hover:shadow-2xl sm:hover:shadow-green-500/30 md:h-[500px]"
		>
			{event.team_category && (
				<div className="absolute top-2 left-2 z-10 rounded border border-green-500/40 bg-black/80 px-3 py-1 font-mono text-[10px] text-green-300 backdrop-blur-md sm:top-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm">
					[{event.team_category.toUpperCase()}]
				</div>
			)}

			{/* Event Image - Matrix Style Overlay */}
			<div className="absolute inset-0 aspect-[4/5] w-full overflow-hidden md:aspect-[1]">
				<Image
					src={event.image || "/logo/sristi-logo.png"}
					alt={event.title}
					fill
					className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
					sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
					style={{
						objectPosition: "center 35%",
					}}
					loading="lazy"
					quality={75}
					placeholder="blur"
					blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iIzBkMGQwZCIvPjwvc3ZnPg=="
				/>
			</div>

			{/* Status Badge - Matrix Terminal Style */}
			{pricing && (
				<div className="absolute top-2 right-2 z-10 sm:top-4 sm:right-4">
					<div
						className={`xs:px-3 xs:py-1.5 xs:text-xs flex items-center gap-1.5 rounded border border-green-500/40 bg-black/80 px-2.5 py-1 font-mono text-[10px] backdrop-blur-md transition-all duration-300 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
							allowed || SafeUser?.paid
								? "text-green-400 shadow-md shadow-green-500/20 sm:shadow-lg sm:shadow-green-500/30"
								: "text-yellow-400 shadow-md shadow-yellow-500/20 sm:shadow-lg sm:shadow-yellow-500/30"
						}`}
					>
						{allowed || SafeUser?.paid ? (
							<>
								<Unlock size={10} className="xs:size-3 sm:size-[14px]" />
								<span>SYSTEM_ACCESS</span>
							</>
						) : (
							<>
								<Lock size={10} className="xs:size-3 sm:size-[14px]" />
								<span>SYSTEM_LOCKED</span>
							</>
						)}
					</div>
				</div>
			)}

			{/* Content Container */}
			<div className="xs:p-4 relative flex h-full flex-col justify-end p-3 hover:bg-black/80 hover:backdrop-blur-lg sm:p-5 md:p-6">
				{/* Title and Description - Terminal Text Style */}
				<div className="xs:mb-3 mb-2 hidden opacity-100 transition-all duration-500 sm:mb-4 sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 md:block md:translate-y-6">
					<h3 className="xs:mb-2 xs:text-lg mb-1.5 font-mono text-base font-bold text-green-400 drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] sm:mb-2 sm:text-xl sm:drop-shadow-[0_0_10px_rgba(0,255,0,0.7)] md:mb-3 md:text-2xl md:drop-shadow-[0_0_12px_rgba(0,255,0,0.8)]">
						{">"} {event.title}
					</h3>
					<p className="xs:text-xs mb-2 line-clamp-2 font-mono text-[11px] leading-relaxed wrap-anywhere text-green-200/80 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:mb-3 sm:line-clamp-2 md:mb-4 md:line-clamp-3 md:text-sm">
						{event.description}
					</p>
				</div>
				{/* Access Protocol Link - Terminal Command Style */}
				<div className="flex justify-center transition-all duration-500 sm:justify-start sm:group-hover:translate-y-0">
					{clicked ? (
						<div>
							<Button
								disabled
								className="xs:max-w-[220px] xs:gap-2 xs:px-4 xs:py-2.5 xs:text-xs inline-flex w-full max-w-[200px] items-center justify-center gap-1.5 rounded border border-green-500/40 bg-black/80 px-3 py-2 font-mono text-[10px] font-bold text-green-400 backdrop-blur-md transition-all duration-300 sm:w-auto sm:max-w-none sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm"
							>
								<span className="animate-pulse">INITIATING_PROTOCOL...</span>
							</Button>
						</div>
					) : (
						event.id && (
							<Link
								onClick={() => setClicked(true)}
								href={`/${pathname.startsWith("/events") ? "events" : "my-events"}/${event.id}`}
								className="group/link xs:max-w-[220px] xs:gap-2 xs:px-4 xs:py-2.5 xs:text-xs inline-flex w-full max-w-[200px] items-center justify-center gap-1.5 rounded border border-green-500/40 bg-black/80 px-3 py-2 font-mono text-[10px] font-bold text-green-400 backdrop-blur-md transition-all duration-300 hover:gap-2 hover:border-green-400/60 hover:bg-green-500/20 hover:text-green-300 hover:shadow-lg hover:shadow-green-500/30 sm:w-auto sm:max-w-none sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm"
							>
								<span>RUN ACCESS_PROTOCOL</span>
								<MoveRight
									size={14}
									className="xs:size-4 transition-transform duration-300 group-hover/link:translate-x-1 sm:size-[16px] md:size-[18px]"
								/>
							</Link>
						)
					)}
				</div>{" "}
				{/* Payment Section - System Access Controls */}
				{pricing && (
					<div className="xs:mt-3 mt-2 opacity-100 transition-all duration-500 sm:mt-3 sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 md:mt-4 md:translate-y-6">
						{allowed || SafeUser?.paid ? (
							<button
								onClick={handleEnter}
								className="xs:px-4 xs:py-2.5 xs:text-xs w-full rounded border border-green-500/50 bg-gradient-to-r from-green-600/80 to-emerald-600/80 px-3 py-2 font-mono text-[10px] font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-green-500/90 hover:to-emerald-500/90 hover:shadow-green-500/50 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm"
							>
								INITIATE_SYSTEM_ENTRY
							</button>
						) : loadpay ? (
							<IndividualEventPaymentButton
								eventId={event.id}
								eventCost={event.cost}
								eventName={event.title}
								disabled={loading || !canPayForEvent()}
								className={`xs:px-4 xs:py-2.5 xs:text-xs w-full rounded border border-cyan-500/50 bg-gradient-to-r from-cyan-600/80 to-blue-600/80 px-3 py-2 font-mono text-[10px] font-bold text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500/90 hover:to-blue-500/90 hover:shadow-cyan-500/50 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm ${
									loading || !canPayForEvent()
										? "cursor-not-allowed opacity-50"
										: ""
								}`}
							>
								{`EXECUTE_PAYMENT: ₹${event.cost}`}
							</IndividualEventPaymentButton>
						) : (
							<IndividualEventPaymentButton
								eventId={event.id}
								eventCost={event.cost}
								eventName={event.title}
								disabled={loading || !canPayForEvent()}
								className={`xs:px-4 xs:py-2.5 xs:text-xs w-full rounded border border-cyan-500/50 bg-gradient-to-r from-cyan-600/80 to-blue-600/80 px-3 py-2 font-mono text-[10px] font-bold text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500/90 hover:to-blue-500/90 hover:shadow-cyan-500/50 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm ${
									loading || !canPayForEvent()
										? "cursor-not-allowed opacity-50"
										: ""
								}`}
							>
								{`EXECUTE_PAYMENT: ₹${event.cost}`}
							</IndividualEventPaymentButton>
						)}
					</div>
				)}
			</div>
		</Animated>
	);
});

EventCard.displayName = "EventCard";

export { EventCard };
