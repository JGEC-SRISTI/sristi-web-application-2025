"use client";

import React, {
	useEffect,
	useRef,
	useState,
	useImperativeHandle,
	memo,
	useCallback,
	useMemo,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
// import { SectionId } from "@/app/page";
import { SectionId } from "@/constants/sections";

// Static testimonials array (won't change between renders)
const testimonials = [
	{ name: "Arunima Pradhan", text: "Beyond a fest, SRISTI is a celebration of what's next." },
	{
		name: "Samarjit Santra",
		text: "SRISTI has been a lifetime experience, not once but twice. The events were fun and engaging",
	},
	{
		name: "Avik Halder",
		text: "Laughed harder during the fun events than I stressed during the technical ones!",
	},
	{
		name: "Ayantika Ghosh",
		text: "SRISTI felt like a well-rounded festival, not just a competition...",
	},
	{
		name: "Raj Sarkar",
		text: "SRISTI isn\u2019t just a techfest, it\u2019s an experience that inspires every participant to think beyond limits.",
	},
	{
		name: "Rahul Das",
		text: "Something about this SRISTI feels special\u2026 I don\u2019t know what\u2019s coming, but I can feel it \u2014 this time, it\u2019s gonna be the best one yet",
	},
	{
		name: "Sanglap Haldar",
		text: "Innovation, Chaos, Passion, Madness...  Hell yes, it\u2019s Sristi.",
	},
	{
		name: "Suvayu Nandy",
		text: "Honestly, I barely slept for five days. But that SRISTI hustle was the best kind of exhaustion",
	},
	{
		name: "Wriddhi Hazra",
		text: "My college had a garage? What? Thanks Team Code Hunt for letting me know",
	},
	{
		name: "Akash Mondal",
		text: "SRISTI is not an just ordinary festival, it is a technological explosion.... Beware!!",
	},
	{
		name: "Sourasish Ghatak",
		text: "Five days, 30+ events... SRISTI is the definition of engineering excellence meeting sheer fun!",
	},
	{
		name: "Ankit Ghosh",
		text: "The Robosoccer commentary was funnier than the actual match, and I mean that as a compliment",
	},
	{
		name: "Bitan Das",
		text: "Honestly, the biggest challenge was finding an empty wall socket for my laptop",
	},
	{
		name: "Prajwal Lakra",
		text: "That moment you realize the simplest solution was the one you should have picked four hours ago. Classic SRISTI moment",
	},
	{
		name: "Sarbik Chatterjee",
		text: "My biggest prize was realizing my teammate is actually good under pressure.",
	},
	{
		name: "Subhajit Kundu",
		text: "My favorite part of the Treasure Hunt was watching the other teams argue over a poorly drawn map",
	},
] as const; // Mark as readonly constant

// Constants (pre-computed, won't change)
const MAX_MESSAGES = 40;
const MESSAGE_LIFETIME = 15000; // ms
const MESSAGE_INTERVAL = 1200; // ms
const POSITION_MARGIN = 6; // %
const AUDIO_PROBABILITY = 1 / 10;
const LEFTMOST_VERTICAL_STEP = 8; // %

// Mobile-specific constants
const MOBILE_BREAKPOINT = 640; // Max width for mobile in px (sm breakpoint)
const MOBILE_LEFT_WALL_PROBABILITY = 0.4; // 40% on left wall
const MOBILE_LEFT_WALL_MARGIN = 2; // % from left edge
const MOBILE_TOP_MARGIN = 10; // % from top/bottom
const MOBILE_BOTTOM_MARGIN = 10;
const MOBILE_LEFT_WALL_DIVISIONS = 8; // Divide left wall into 8 sections for even distribution

// Pre-calculate available height for mobile left wall (optimization)
const MOBILE_AVAILABLE_HEIGHT = 100 - MOBILE_TOP_MARGIN - MOBILE_BOTTOM_MARGIN;
const MOBILE_SECTION_HEIGHT = MOBILE_AVAILABLE_HEIGHT / MOBILE_LEFT_WALL_DIVISIONS;

// Pre-calculate desktop position range (optimization)
const DESKTOP_HORIZONTAL_RANGE = 90 - POSITION_MARGIN * 2;
const DESKTOP_VERTICAL_RANGE = 90 - POSITION_MARGIN * 2;
const MOBILE_VERTICAL_RANGE = 100 - MOBILE_TOP_MARGIN - MOBILE_BOTTOM_MARGIN;

// Cryptographically secure random number generator (non-time-based)
// Uses Web Crypto API for true randomness instead of Math.random()
// Memoized for reuse
let cryptoArray: Uint32Array | null = null;
function secureRandom(): number {
	if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
		if (!cryptoArray) cryptoArray = new Uint32Array(1);
		window.crypto.getRandomValues(cryptoArray);
		return cryptoArray[0] / 0x100000000; // Optimized division
	}
	return Math.random();
}

// Check if device is mobile
function isMobileDevice(): boolean {
	if (typeof window === "undefined") return false;
	return window.innerWidth <= MOBILE_BREAKPOINT;
}

// Generate random position for mobile (40% on left wall with even distribution, rest random)
// Optimized with pre-calculated constants
function generateMobilePosition(messageCount: number): {
	top: string;
	left: string;
	isLeftWall: boolean;
} {
	const isLeftWall = secureRandom() < MOBILE_LEFT_WALL_PROBABILITY;

	if (isLeftWall) {
		// Position on left wall with even distribution (optimized calculations)
		const sectionIndex = messageCount % MOBILE_LEFT_WALL_DIVISIONS;
		const sectionStart = MOBILE_TOP_MARGIN + sectionIndex * MOBILE_SECTION_HEIGHT;
		const top = sectionStart + secureRandom() * MOBILE_SECTION_HEIGHT;

		return {
			top: `${top}%`,
			left: `${MOBILE_LEFT_WALL_MARGIN}%`,
			isLeftWall: true,
		};
	}

	// Random position across the screen (optimized calculation)
	return {
		top: `${MOBILE_TOP_MARGIN + secureRandom() * MOBILE_VERTICAL_RANGE}%`,
		left: `${POSITION_MARGIN + secureRandom() * DESKTOP_HORIZONTAL_RANGE}%`,
		isLeftWall: false,
	};
}

// Generate a random position using crypto-based randomness (optimized)
function generateSecurePosition(): { top: string; left: string } {
	return {
		top: `${POSITION_MARGIN + secureRandom() * DESKTOP_VERTICAL_RANGE}%`,
		left: `${POSITION_MARGIN + secureRandom() * DESKTOP_HORIZONTAL_RANGE}%`,
	};
}

// Generate leftmost position with descending height (unused but kept for compatibility)
function generateLeftmostPosition(index: number): { top: string; left: string } {
	return {
		top: `${POSITION_MARGIN + index * LEFTMOST_VERTICAL_STEP}%`,
		left: `${POSITION_MARGIN}%`,
	};
}

const PopupTestimonials = React.forwardRef<HTMLElement, { id: SectionId; isActive: boolean }>(
	({ id, isActive }, ref) => {
		const [messages, setMessages] = useState<
			{
				id: number;
				name: string;
				text: string;
				position: { top: string; left: string };
			}[]
		>([]);

		const sectionRef = useRef<HTMLDivElement>(null);
		const testimonialPtr = useRef(0);
		const leftWallCountRef = useRef(0);
		const removalTimeoutsRef = useRef<number[]>([]);
		const isMobile = useRef(false);

		useImperativeHandle(ref, () => sectionRef.current!, []);

		// Memoize mobile check to avoid repeated calls
		useEffect(() => {
			isMobile.current = isMobileDevice();

			const handleResize = () => {
				isMobile.current = isMobileDevice();
			};

			window.addEventListener("resize", handleResize);
			return () => window.removeEventListener("resize", handleResize);
		}, []);

		// Memoized message removal function
		const scheduleRemoval = useCallback((messageId: number) => {
			const timeoutId = window.setTimeout(() => {
				setMessages((cur) => cur.filter((m) => m.id !== messageId));
			}, MESSAGE_LIFETIME) as unknown as number;
			removalTimeoutsRef.current.push(timeoutId);
		}, []);

		// ✨ Optimized message generation
		useEffect(() => {
			let interval: ReturnType<typeof setInterval> | null = null;

			if (isActive) {
				interval = setInterval(() => {
					setMessages((prev) => {
						// pick next testimonial sequentially
						const tIndex = testimonialPtr.current % testimonials.length;
						testimonialPtr.current++;

						// Generate position based on device type
						let position: { top: string; left: string };

						if (isMobile.current) {
							const mobilePos = generateMobilePosition(leftWallCountRef.current);
							position = { top: mobilePos.top, left: mobilePos.left };
							if (mobilePos.isLeftWall) leftWallCountRef.current++;
						} else {
							position = generateSecurePosition();
						}

						const newMessage = {
							id: secureRandom(),
							name: testimonials[tIndex].name,
							text: testimonials[tIndex].text,
							position,
						};

						scheduleRemoval(newMessage.id);

						// Keep only MAX_MESSAGES
						return prev.length >= MAX_MESSAGES
							? [...prev.slice(1), newMessage]
							: [...prev, newMessage];
					});
				}, MESSAGE_INTERVAL);
			}

			return () => {
				if (interval) clearInterval(interval);
				removalTimeoutsRef.current.forEach((id) => clearTimeout(id));
				removalTimeoutsRef.current = [];
				setMessages([]);
				leftWallCountRef.current = 0;
			};
		}, [isActive, scheduleRemoval]);

		// Memoized animation variants for better performance
		const animationVariants = useMemo(
			() => ({
				initial: { opacity: 0, scale: 0.8, y: 10 },
				animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.25 } },
				exit: { opacity: 0, scale: 0.9, y: 6, transition: { duration: 0.2 } },
			}),
			[]
		);

		return (
			<div ref={sectionRef} className="relative h-screen w-screen flex-shrink-0">
				<AnimatePresence>
					{messages.map((msg) => (
						<motion.div
							key={msg.id}
							className="absolute z-[999] max-w-[85vw] rounded-2xl border border-green-500 bg-black/90 p-3 text-white shadow-lg drop-shadow-md drop-shadow-green-500 backdrop-blur-sm sm:max-w-xs"
							style={{
								top: msg.position.top,
								left: msg.position.left,
								transform: "translate(-50%, -50%)",
							}}
							variants={animationVariants}
							initial="initial"
							animate="animate"
							exit="exit"
						>
							<p className="mb-1 font-mono text-xs font-semibold text-green-400 sm:text-sm">
								{msg.name}
							</p>
							<p className="font-mono text-xs leading-snug sm:text-sm">{msg.text}</p>
						</motion.div>
					))}
				</AnimatePresence>
			</div>
		);
	}
);

PopupTestimonials.displayName = "PopupTestimonials";

// Memoize component to prevent unnecessary re-renders
export default memo(PopupTestimonials);
