"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
	title: string;
	content: React.ReactNode;
}

// const MatrixRain = () => {
// 	const characters = "ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01";
// 	const columns = 20;

// 	return (
// 		<div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
// 			{Array.from({ length: columns }).map((_, i) => (
// 				<motion.div
// 					key={i}
// 					className="absolute top-0 font-mono text-xs text-green-400"
// 					style={{ left: `${(i / columns) * 100}%` }}
// 					animate={{
// 						y: ["0vh", "100vh"],
// 						opacity: [0, 1, 0],
// 					}}
// 					transition={{
// 						duration: Math.random() * 3 + 2,
// 						repeat: Infinity,
// 						delay: Math.random() * 2,
// 						ease: "linear",
// 					}}
// 				>
// 					{Array.from({ length: 20 }).map((_, j) => (
// 						<div key={j}>
// 							{characters[Math.floor(Math.random() * characters.length)]}
// 						</div>
// 					))}
// 				</motion.div>
// 			))}
// 		</div>
// 	);
// };

const GlitchText = ({ children, className }: { children: React.ReactNode; className?: string }) => {
	return <motion.div className={className}>{children}</motion.div>;
};

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
	const ref = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const [height, setHeight] = useState(0);

	useEffect(() => {
		if (ref.current) {
			const rect = ref.current.getBoundingClientRect();
			setHeight(rect.height);
		}
	}, [ref]);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 10%", "end 50%"],
	});

	const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
	const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

	return (
		<div
			className="bg- relative w-full max-w-full overflow-visible px-0 font-mono sm:px-4 md:px-10"
			ref={containerRef}
		>
			{/* Scanline effect */}
			<div
				className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-b from-transparent via-green-500/5 to-transparent"
				style={{ animationDuration: "3s" }}
			/>

			<div className="relative mx-auto w-full max-w-[98%] px-0 py-4 sm:max-w-full sm:px-4 md:max-w-7xl md:px-8 md:py-20 lg:px-10">
				<GlitchText className="mb-4 w-full max-w-full px-2 text-base font-bold text-green-400 sm:px-0 sm:text-lg md:max-w-4xl md:text-4xl">
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
					>
						&gt; INITIALIZE: SRISTI_2025.EXE
					</motion.div>
				</GlitchText>

				<motion.p
					className="w-full max-w-full px-2 text-xs font-light tracking-wide text-green-300/80 sm:px-0 sm:text-sm md:max-w-sm md:text-base"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.3, duration: 0.8 }}
				>
					<span className="text-green-500">&gt;&gt;</span> ACCESSING REGISTRATION
					PROTOCOL...
					<br />
					<span className="text-green-500">&gt;&gt;</span> INPUT REQUIRED: OPERATOR
					CREDENTIALS
					<br />
				</motion.p>
			</div>

			<div
				ref={ref}
				className="relative mx-auto flex w-full max-w-[98%] flex-col items-center pb-4 sm:max-w-full md:max-w-7xl"
			>
				{data.map((item, index) => (
					<div
						key={index}
						className="flex w-full max-w-full justify-start md:gap-10 md:pt-40"
					>
						<div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
							<div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-green-500 bg-black shadow-lg shadow-green-500/50 max-sm:hidden">
								<motion.div
									className="h-4 w-4 rounded-full bg-green-400"
									animate={{
										boxShadow: [
											"0 0 10px #00ff00",
											"0 0 20px #00ff00",
											"0 0 10px #00ff00",
										],
									}}
									transition={{
										duration: 2,
										repeat: Infinity,
										ease: "easeInOut",
									}}
									whileHover={{ scale: 1.3 }}
								/>
							</div>

							<h3 className="hidden font-mono text-xl font-bold text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.5)] md:block md:pl-20 md:text-2xl">
								<span className="text-green-600">[</span>
								{item.title}
								<span className="text-green-600">]</span>
							</h3>
						</div>

						<motion.div
							className="glass-card relative mt-20 w-full max-w-full overflow-visible px-2 py-2 sm:px-4 sm:pr-4 sm:pl-20 md:pl-4"
							initial={{ opacity: 0, x: 50 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
						>
							<h3 className="mb-4 block pt-4 text-left font-mono text-base font-bold text-green-400 drop-shadow-[0_0_10px_rgba(0,255,0,0.5)] sm:text-xl md:hidden">
								<span className="text-green-600">[</span>
								{item.title}
								<span className="text-green-600">]</span>
							</h3>{" "}
							<div className="w-full max-w-full pt-4 pb-4">{item.content}</div>
						</motion.div>
					</div>
				))}

				<div
					style={{ height: height + "px" }}
					className="absolute top-0 left-8 w-[2px] bg-green-950 shadow-[0_0_10px_rgba(0,255,0,0.2)] max-sm:hidden md:left-8"
				>
					<motion.div
						style={{
							height: heightTransform,
							opacity: opacityTransform,
						}}
						className="w-[2px] bg-green-400 shadow-[0_0_15px_rgba(0,255,0,0.8)]"
					/>
				</div>

				{/* Bottom glow effect */}
				<motion.div
					style={{
						top: heightTransform,
					}}
					className="absolute left-8 -ml-[7px] h-4 w-4 rounded-full bg-green-400 shadow-[0_0_20px_rgba(0,255,0,1)] max-sm:hidden"
				/>
			</div>
		</div>
	);
};
