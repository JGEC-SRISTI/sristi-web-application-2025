"use client";

import React, {
	useEffect,
	useRef,
	useState,
	useImperativeHandle,
} from "react";
import { motion } from "framer-motion";
import { SectionId } from "@/app/page";
// ❌ No more GSAP imports needed here

const testimonials = [
  { name: "Arunima Pradhan", text: "Beyond a fest, SRISTI is a celebration of what's next." },
  { name: "Samarjit Santra", text: "SRISTI has been a lifetime experience, not once but twice. The events were fun and engaging" },
  { name: "Avik Halder", text: "Laughed harder during the fun events than I stressed during the technical ones!" },
  { name: "Ayantika Ghosh", text: "SRISTI felt like a well-rounded festival, not just a competition..." },
  { name: "Raj Sarkar", text: "SRISTI isn\u2019t just a techfest, it\u2019s an experience that inspires every participant to think beyond limits." },
  { name: "Rahul Das", text: "Something about this SRISTI feels special\u2026 I don\u2019t know what\u2019s coming, but I can feel it \u2014 this time, it\u2019s gonna be the best one yet" },
  { name: "Sanglap Haldar", text: "Innovation, Chaos, Passion, Madness...  Hell yes, it\u2019s Sristi." },
  { name: "Suvayu Nandy", text: "Honestly, I barely slept for five days. But that SRISTI hustle was the best kind of exhaustion" },
  { name: "Wriddhi Hazra", text: "My college had a garage? What? Thanks Team Code Hunt for letting me know" },
  { name: "Akash Mondal", text: "SRISTI is not an just ordinary festival, it is a technological explosion.... Beware!!" },
  { name: "Sourasish Ghatak", text: "Five days, 30+ events... SRISTI is the definition of engineering excellence meeting sheer fun!" },
  { name: "Ankit Ghosh", text: "The Robosoccer commentary was funnier than the actual match, and I mean that as a compliment" },
  { name: "Bitan Das", text: "Honestly, the biggest challenge was finding an empty wall socket for my laptop" },
  { name: "Prajwal Lakra", text: "That moment you realize the simplest solution was the one you should have picked four hours ago. Classic SRISTI moment" },
  { name: "Sarbik Chatterjee", text: "My biggest prize was realizing my teammate is actually good under pressure." },
  { name: "Subhajit Kundu", text: "My favorite part of the Treasure Hunt was watching the other teams argue over a poorly drawn map" }
];

const generateEvenRandomPositions = (count: number) => {
	const positions: { top: string; left: string }[] = [];
	while (positions.length < count) {
		const top = Math.pow(Math.random(), 1.3) * 100;
		const left = Math.pow(Math.random(), 1.3) * 100;
		const tooClose = positions.some((p) => {
			const dy = parseFloat(p.top) - top;
			const dx = parseFloat(p.left) - left;
			const distance = Math.sqrt(dx * dx + dy * dy);
			return distance < 8;
		});
		if (!tooClose && top < 95 && left < 95) {
			positions.push({ top: `${top}%`, left: `${left}%` });
		}
	}
	return positions;
};

const positionSet = generateEvenRandomPositions(10);

// ✨ 1. Add `isActive` to the props
const PopupTestimonials = React.forwardRef<
	HTMLElement,
	{ id: SectionId; isActive: boolean }
>(({ id, isActive }, ref) => {
	const [messages, setMessages] = useState<
		{ id: number; name: string; text: string; position: { top: string; left: string } }[]
	>([]);
	// ❌ No more `index` or `isActive` state needed

	const audioRef = useRef<HTMLAudioElement | null>(null);
	const sectionRef = useRef<HTMLDivElement>(null);
	useImperativeHandle(ref, () => sectionRef.current!);

	useEffect(() => {
		audioRef.current = new Audio("/sounds/notification-02.mp3");
		audioRef.current.volume = 0.3;
	}, []);

	// ❌ 2. The GSAP ScrollTrigger `useEffect` is completely removed.

	// ✨ 3. This `useEffect` now depends only on the `isActive` prop
	useEffect(() => {
		let interval: NodeJS.Timeout | null = null;

		if (isActive) {
			// Section is active, start the interval
			interval = setInterval(() => {
				setMessages((prev) => {
					// Stop interval if we hit the limit
					if (prev.length >= 100) {
						if (interval) clearInterval(interval);
						return prev;
					}

					const randomIndex = Math.floor(Math.random() * testimonials.length);
					const newMessage = {
						id: Date.now() + Math.random(),
						name: testimonials[randomIndex].name,
						text: testimonials[randomIndex].text,
						// ✨ 4. Use `prev.length` to get position (fixes stale state bug)
						position: positionSet[prev.length % positionSet.length],
					};

					if (audioRef.current && Math.random() < 1 / 3) {
						const sound = audioRef.current.cloneNode() as HTMLAudioElement;
						sound.play().catch(() => {});
					}

					return [...prev, newMessage];
				});
			}, 300);
		} 

		// Cleanup: clear interval when component unmounts or `isActive` becomes false
		return () => {
			if (interval) {
				clearInterval(interval);
			}
		};
	}, [isActive]); // Only dependency is the prop

	return (
		<div ref={sectionRef} className="h-screen w-screen flex-shrink-0 relative backdrop-blur-sm md:backdrop-blur-none">
			{messages.map((msg) => (
				<motion.div
					key={msg.id}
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
					<p className="mb-1 text-xs font-semibold text-green-400 sm:text-sm">
						{msg.name}
					</p>
					<p className="text-sm leading-snug sm:text-base">{msg.text}</p>
				</motion.div>
			))}
		</div>
	);
});

PopupTestimonials.displayName = "PopupTestimonials";
export default PopupTestimonials;