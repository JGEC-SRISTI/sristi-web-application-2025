"use client";

import React, { useEffect, useRef, useState, useImperativeHandle, memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionId } from "@/app/page";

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
const AUDIO_PROBABILITY = 1 / 3;
const LEFTMOST_VERTICAL_STEP = 8; // %

// Cryptographically secure random number generator (non-time-based)
// Uses Web Crypto API for true randomness instead of Math.random()
function secureRandom(): number {
	if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
		const array = new Uint32Array(1);
		window.crypto.getRandomValues(array);
		return array[0] / (0xffffffff + 1); // Normalize to [0, 1)
	}
	// Fallback to Math.random() if crypto not available
	return Math.random();
}

// Generate a random position using crypto-based randomness
function generateSecurePosition(): { top: string; left: string } {
	const left = POSITION_MARGIN + secureRandom() * (100 - POSITION_MARGIN * 2);
	const top = POSITION_MARGIN + secureRandom() * (90 - POSITION_MARGIN);
	return {
		top: `${top}%`,
		left: `${left}%`,
	};
}

// Generate leftmost position with descending height (for first 4 messages)
function generateLeftmostPosition(index: number): { top: string; left: string } {
	const top = POSITION_MARGIN + index * LEFTMOST_VERTICAL_STEP;
	return {
		top: `${Math.min(top, 90 - POSITION_MARGIN)}%`, // Clamp to avoid going off screen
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

		const audioRef = useRef<HTMLAudioElement | null>(null);
		const sectionRef = useRef<HTMLDivElement>(null);

		// Sequential pointer for testimonials (loop through all messages)
		const testimonialPtr = useRef(0);
		// Counter for total messages created (for first 10 pattern)
		const messageCountRef = useRef(0);
		useImperativeHandle(ref, () => sectionRef.current!);

		// useEffect(() => {
		// 	// initialize audio once (lazy load)
		// 	audioRef.current = new Audio("/sounds/notification-02.mp3");
		// 	audioRef.current.volume = 0.3;
		// 	return () => {
		// 		// release reference
		// 		audioRef.current = null;
		// 	};
		// }, []);

		// timeouts for auto-removal of messages
		const removalTimeoutsRef = useRef<number[]>([]);

		// ✨ This useEffect now depends only on the `isActive` prop
		useEffect(() => {
			let interval: ReturnType<typeof setInterval> | null = null;

			if (isActive) {
				// Section is active, start the interval
				interval = setInterval(() => {
					setMessages((prev) => {
						// If we have too many messages, drop the oldest to keep UI snappy
						const capped = prev.length >= MAX_MESSAGES;

						// pick next testimonial sequentially (loop through all)
						const tIndex = testimonialPtr.current % testimonials.length;
						testimonialPtr.current += 1;

						// Generate position based on message count
						// First 4: leftmost descending, Next 4: random, After 8: all random
						let position: { top: string; left: string };
						const currentCount = messageCountRef.current;

						if (currentCount < 4) {
							// First 4 messages: leftmost position, descending height
							position = generateLeftmostPosition(currentCount);
						} else if (currentCount < 8) {
							// Next 4 messages (4-7): random position
							position = generateSecurePosition();
						} else {
							// After first 8, all random
							position = generateSecurePosition();
						}

						messageCountRef.current += 1;

						const newMessage = {
							id: secureRandom() * 1e9 + Date.now(), // Use crypto random for ID
							name: testimonials[tIndex].name,
							text: testimonials[tIndex].text,
							position,
						};

						if (audioRef.current && secureRandom() < AUDIO_PROBABILITY) {
							const sound = audioRef.current.cloneNode() as HTMLAudioElement;
							sound.play().catch(() => {});
						}

						// schedule auto-removal
						const timeoutId = window.setTimeout(() => {
							setMessages((cur) => cur.filter((m) => m.id !== newMessage.id));
						}, MESSAGE_LIFETIME) as unknown as number;
						removalTimeoutsRef.current.push(timeoutId);

						const next = capped
							? [...prev.slice(1), newMessage]
							: [...prev, newMessage];
						return next;
					});
				}, MESSAGE_INTERVAL);
			}

			// Cleanup: clear interval when component unmounts or `isActive` becomes false
			return () => {
				if (interval) {
					clearInterval(interval);
				}
				// clear all pending removal timeouts when isActive toggles off
				removalTimeoutsRef.current.forEach((id) => clearTimeout(id));
				removalTimeoutsRef.current = [];
				setMessages([]);
				// Reset message count when section becomes inactive
				messageCountRef.current = 0;
			};
		}, [isActive]); // Only dependency is the prop

		return (
			<div ref={sectionRef} className="relative h-screen w-screen flex-shrink-0">
				<AnimatePresence>
					{messages.map((msg) => (
						<motion.div
							key={msg.id}
							exit={{ opacity: 0, scale: 0.9, y: 6 }}
							className="absolute max-w-xs rounded-2xl border border-green-500 bg-black/90 p-3 text-white shadow-lg drop-shadow-md drop-shadow-green-500 backdrop-blur-sm"
							style={{
								top: msg.position.top,
								left: msg.position.left,
								transform: "translate(-50%, -50%)",
							}}
							initial={{ opacity: 0, scale: 0.8, y: 10 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							transition={{ duration: 0.4 }}
						>
							<p className="mb-1 font-mono text-xs font-semibold text-green-400 sm:text-sm">
								{msg.name}
							</p>
							<p className="font-mono text-sm leading-snug sm:text-base">
								{msg.text}
							</p>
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
