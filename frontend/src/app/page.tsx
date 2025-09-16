"use client";
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
import SignupModal from "@/components/auth/register";

const teachers = [
	{
		name: "Dr. A. K. Sharma",
		title: "Professor & Fest Coordinator",
		opinion:
			"SRISTI is a celebration of innovation and collaboration. It brings out the best in our students and inspires the entire campus.",
	},
	{
		name: "Prof. S. Banerjee",
		title: "Head of Department, CSE",
		opinion:
			"The tech fest is a platform for students to showcase their talents and learn from the best minds in the industry.",
	},
];

const AnimatedGrid = () => {
	const [columns, setColumns] = useState(0);
	const [rows, setRows] = useState(0);

	useEffect(() => {
		const calculateGrid = () => {
			const columnCount = Math.floor(window.innerWidth / 75);
			const rowCount = Math.floor(window.innerHeight / 75);
			setColumns(columnCount);
			setRows(rowCount);
		};
		calculateGrid();
		window.addEventListener("resize", calculateGrid);
		return () => window.removeEventListener("resize", calculateGrid);
	}, []);

	const highlightedSquares = useMemo(() => {
		const newHighlightedSquares = new Set();
		for (let i = 0; i < 5; i++) {
			const randomColumn = Math.floor(Math.random() * columns);
			const randomRow = Math.floor(Math.random() * rows);
			newHighlightedSquares.add(`${randomRow}-${randomColumn}`);
		}
		return Array.from(newHighlightedSquares);
	}, [columns, rows]);

	return (
		<div className="absolute top-0 left-0 h-full w-full overflow-hidden">
			<div
				style={{
					gridTemplateColumns: `repeat(${columns}, 1fr)`,
					gridTemplateRows: `repeat(${rows}, 1fr)`,
				}}
				className="grid h-full w-full"
			>
				{Array.from({ length: columns * rows }).map((_, i) => {
					const row = Math.floor(i / columns);
					const col = i % columns;
					const isHighlighted = highlightedSquares.includes(`${row}-${col}`);
					return (
						<motion.div
							key={i}
							initial={{ opacity: 0 }}
							animate={{ opacity: isHighlighted ? 0.1 : 0.02 }}
							transition={{
								duration: 2,
								delay: Math.random() * 2,
								repeat: Infinity,
								repeatType: "reverse",
							}}
							className={twMerge(
								"border-x border-t border-neutral-700",
								isHighlighted && "bg-amber-500"
							)}
						/>
					);
				})}
			</div>
		</div>
	);
};

const TextReveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
	<motion.div
		initial={{ opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.8, delay }}
		className="relative"
	>
		{children}
	</motion.div>
);

const Homepage = () => {
	return (
		<main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-4 py-16">
			<AnimatedGrid />
			<div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
				<section className="mb-16 text-center">
					<TextReveal>
						<h1 className="mb-3 text-5xl font-extrabold text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)] md:text-7xl">
							SRISTI 2025
						</h1>
					</TextReveal>
					<TextReveal delay={0.3}>
						<h2 className="mb-6 text-3xl font-semibold text-white md:text-4xl">
							Jalpaiguri Government Engineering College
						</h2>
					</TextReveal>
					<TextReveal delay={0.6}>
						<p className="mx-auto mb-8 max-w-3xl text-lg text-gray-300 md:text-xl">
							SRISTI is the annual tech festival of JGEC, where innovation meets
							inspiration. Join us for workshops, competitions, and a celebration of
							technology and creativity.
						</p>
					</TextReveal>
					<TextReveal delay={0.9}>
						<SignupModal />
					</TextReveal>
				</section>

				<section className="flex w-full flex-col items-stretch justify-center gap-12 md:flex-row">
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 1.2 }}
						className="w-full md:w-1/2"
					>
						<img
							src="/Events/TEDxJGEC.png"
							alt="JGEC College"
							className="h-full w-full rounded-2xl border-4 border-amber-400/50 object-cover shadow-2xl"
						/>
					</motion.div>
					<div className="flex-1">
						<TextReveal delay={1.4}>
							<h3 className="mb-6 text-center text-3xl font-bold text-amber-300 md:text-left">
								What Our Teachers Say
							</h3>
						</TextReveal>
						<div className="space-y-6">
							<AnimatePresence>
								{teachers.map((t, idx) => (
									<motion.div
										key={idx}
										initial={{ opacity: 0, x: 50 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.6, delay: 1.6 + idx * 0.3 }}
										className="rounded-xl border border-gray-700/50 bg-gray-800/50 p-5 shadow-lg backdrop-blur-sm"
									>
										<p className="mb-3 text-gray-200 italic">“{t.opinion}”</p>
										<div className="font-semibold text-amber-400">{t.name}</div>
										<div className="text-sm text-gray-400">{t.title}</div>
									</motion.div>
								))}
							</AnimatePresence>
						</div>
					</div>
				</section>
			</div>
		</main>
	);
};

export default Homepage;
