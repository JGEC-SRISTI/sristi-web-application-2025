"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight, Lock, Unlock } from "lucide-react";
import { Animated } from "../../Utils/Animation";
import { useEventUtilities } from "../../hooks/useEventUtilities";
import { useSafeUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";
import { useSession } from "@/contexts/SessionContext";
import Loading from "@/app/loading";
import { useRouter } from "next/navigation";
import { alreadyPaidForEvent } from "@/Utils/alreadyPaidForEvent";
import { Events } from "@/types/EventTypes";
import IndividualEventPaymentButton from "../payment/IndividualEventPaymentButton";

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
	}, [SafeUser, AutheicatedUser, validateThatTheUserisNotJolite]);

	if (loading || isRegistered === null) return <Loading />;

	return (
		<Animated
			type="scale"
			hover
			animateOnView
			initialDelay={0}
			className="group relative h-[500px] overflow-hidden rounded-2xl border-2 border-green-500/30 bg-black shadow-xl shadow-green-500/20 transition-all duration-500 hover:border-green-400/60 hover:shadow-2xl hover:shadow-green-500/40"
		>
			{/* Event Image - Full Background */}
			<div className="absolute inset-0">
				<Image
					src={event.image || "/logo/sristi-logo.png"}
					alt={event.title}
					fill
					className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				/>
				{/* Dark overlay - lighter on hover to reveal content */}
				<div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/50 transition-all duration-500 group-hover:from-black/95 group-hover:via-black/90 group-hover:to-black/80" />
			</div>

			{/* Status Badge */}
			{pricing && (
				<div className="absolute top-4 right-4 z-10">
					<div
						className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold backdrop-blur-md transition-all duration-300 ${
							allowed || SafeUser?.paid
								? "border border-green-500/50 bg-green-500/20 text-green-300 shadow-lg shadow-green-500/30"
								: "border border-yellow-500/50 bg-yellow-500/20 text-yellow-300 shadow-lg shadow-yellow-500/30"
						}`}
					>
						{allowed || SafeUser?.paid ? (
							<>
								<Unlock size={14} />
								<span>UNLOCKED</span>
							</>
						) : (
							<>
								<Lock size={14} />
								<span>LOCKED</span>
							</>
						)}
					</div>
				</div>
			)}

			{/* Content Container */}
			<div className="relative flex h-full flex-col justify-end p-6">
				{/* Title and Description - Hidden by default, visible on hover */}
				<div className="mb-4 translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
					<h3 className="mb-3 font-mono text-2xl font-bold text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
						{event.title}
					</h3>
					<p className="mb-4 line-clamp-3 font-mono text-sm leading-relaxed text-gray-300">
						{event.description}
					</p>
				</div>

				{/* Access Protocol Link - Always visible, centered when not hovering */}
				<div className="transition-all duration-500 group-hover:translate-y-0">
					{event.id && (
						<Link
							href={`/events/${event.id}`}
							className="group/link inline-flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-6 py-3 font-mono text-sm font-bold text-green-400 backdrop-blur-md transition-all duration-300 hover:gap-3 hover:border-green-400/60 hover:bg-green-500/20 hover:text-green-300 hover:shadow-lg hover:shadow-green-500/30"
						>
							<span>ACCESS_PROTOCOL</span>
							<MoveRight
								size={18}
								className="transition-transform duration-300 group-hover/link:translate-x-1"
							/>
						</Link>
					)}
				</div>

				{/* Payment Section */}
				{pricing && (
					<div className="mt-4 translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
						{allowed || SafeUser?.paid ? (
							<button
								onClick={handleEnter}
								className="w-full rounded-lg border border-green-500/50 bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 font-mono font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-green-500 hover:to-emerald-500 hover:shadow-green-500/50 active:scale-[0.98]"
							>
								ENTER_MATRIX
							</button>
						) : loadpay ? (
							<IndividualEventPaymentButton
								eventId={event.id}
								eventCost={event.cost}
								eventName={event.title}
								disabled={loading || !canPayForEvent()}
								className={`w-full rounded-lg border border-cyan-500/50 bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-mono font-bold text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500 hover:to-blue-500 hover:shadow-cyan-500/50 active:scale-[0.98] ${
									loading || !canPayForEvent()
										? "cursor-not-allowed opacity-50"
										: ""
								}`}
							>
								{`PAY_CREDITS: ₹${event.cost}`}
							</IndividualEventPaymentButton>
						) : (
							<IndividualEventPaymentButton
								eventId={event.id}
								eventCost={event.cost}
								eventName={event.title}
								disabled={loading || !canPayForEvent()}
								className={`w-full rounded-lg border border-cyan-500/50 bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-mono font-bold text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:from-cyan-500 hover:to-blue-500 hover:shadow-cyan-500/50 active:scale-[0.98] ${
									loading || !canPayForEvent()
										? "cursor-not-allowed opacity-50"
										: ""
								}`}
							>
								{`PAY_CREDITS: ₹${event.cost}`}
							</IndividualEventPaymentButton>
						)}
					</div>
				)}
			</div>
		</Animated>
	);
};

export { EventCard };
