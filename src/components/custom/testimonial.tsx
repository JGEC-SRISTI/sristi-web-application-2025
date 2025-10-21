"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const testimonials = [
	{ name: "Alice", text: "Great service! Highly recommend." },
	{ name: "John", text: "Amazing experience, will come back again." },
	{ name: "Maria", text: "Customer support was fantastic!" },
	{ name: "David", text: "Very satisfied with the product quality." },
	{ name: "Sara", text: "Fast delivery and great packaging!" },
	{ name: "Liam", text: "Top-notch experience overall!" },
	{ name: "Olivia", text: "Love the attention to detail!" },
	{ name: "Ethan", text: "The product exceeded expectations!" },
];

// 🎯 Generate positions evenly spread with bias correction
const generateEvenRandomPositions = (count: number) => {
	const positions: { top: string; left: string }[] = [];

	while (positions.length < count) {
		const top = Math.pow(Math.random(), 1.3) * 100;
		const left = Math.pow(Math.random(), 1.3) * 100;

		const tooClose = positions.some((p) => {
			const dy = parseFloat(p.top) - top;
			const dx = parseFloat(p.left) - left;
			const distance = Math.sqrt(dx * dx + dy * dy);
			return distance < 8; // avoid overlap
		});

		if (!tooClose && top < 95 && left < 95) {
			positions.push({ top: `${top}%`, left: `${left}%` });
		}
	}

	return positions;
};

const positionSet = generateEvenRandomPositions(100);

const PopupTestimonials = () => {
	const [messages, setMessages] = useState<
		{ id: number; name: string; text: string; position: { top: string; left: string } }[]
	>([]);
	const [index, setIndex] = useState(0);

	// 🔊 preload notification sound
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		audioRef.current = new Audio("/sounds/notification-02.mp3"); // place file in /public/sounds/
		audioRef.current.volume = 0.3;
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			setMessages((prev) => {
				if (prev.length >= 100) return prev;

				const randomIndex = Math.floor(Math.random() * testimonials.length);
				const newMessage = {
					id: Date.now() + Math.random(),
					name: testimonials[randomIndex].name,
					text: testimonials[randomIndex].text,
					position: positionSet[index % positionSet.length],
				};
				setIndex((i) => i + 1);

				// 🔊 Play notification sound roughly once every 3 messages
				if (audioRef.current && Math.random() < 1 / 3) {
					const sound = audioRef.current.cloneNode() as HTMLAudioElement;
					sound.play().catch(() => {}); // avoid autoplay error
				}

				return [...prev, newMessage];
			});
		}, 300); // every 0.3s

		return () => clearInterval(interval);
	}, [index]);

	return (
		<div className="pointer-events-none fixed inset-0 overflow-hidden">
			{messages.map((msg) => (
				<motion.div
					key={msg.id}
					className="pointer-events-auto absolute max-w-xs rounded-2xl border border-green-500 bg-black/90 p-3 text-white shadow-lg drop-shadow-md drop-shadow-green-500 backdrop-blur-sm"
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
};

export default PopupTestimonials;
