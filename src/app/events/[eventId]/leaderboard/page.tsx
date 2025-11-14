"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const leaderboardData = Array.from({ length: 30 }, (_, i) => ({
	rank: i + 1,
	name: `Player ${i + 1}`,
	score: Math.floor(Math.random() * 1000),
}));

const ITEMS_PER_PAGE = 10;

const Page = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const totalPages = Math.ceil((leaderboardData.length - 3) / ITEMS_PER_PAGE);

	const startIndex = 3 + (currentPage - 1) * ITEMS_PER_PAGE;
	const visiblePlayers = leaderboardData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

	const handlePageChange = (page: number) => {
		if (page >= 1 && page <= totalPages) setCurrentPage(page);
	};

	// Extract top 3 for podium
	const top3 = leaderboardData.slice(0, 3);

	return (
		<section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 font-[sharemono] text-green-400">
			<div className="relative z-10 w-full max-w-4xl">
				{/* Heading */}
				<motion.h1
					initial={{ opacity: 0, y: -30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="mb-14 pt-10 text-center text-5xl font-bold tracking-widest text-green-400"
				>
					LEADERBOARD
				</motion.h1>

				{/* Podium Section */}
				<div className="relative mb-16 flex items-end justify-center gap-10">
					{/** Create custom visual order: 2nd - 1st - 3rd */}
					{[top3[1], top3[0], top3[2]].map((player, i) => {
						const heights = [150, 200, 120]; // left (2nd), middle (1st), right (3rd)
						const colors = ["text-green-400", "text-green-300", "text-green-500"];

						return (
							<motion.div
								key={player.rank}
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: i * 0.2 }}
								className="flex flex-col items-center justify-end"
							>
								<div
									className={`flex w-28 flex-col items-center justify-center rounded-t-md border border-green-500/30 bg-green-900/20 shadow-[0_0_15px_rgba(0,255,0,0.3)] backdrop-blur-sm`}
									style={{ height: heights[i] }}
								>
									<p className={`text-4xl font-bold ${colors[i]}`}>
										#{player.rank}
									</p>
									<p className="mt-2 text-center">{player.name}</p>
									<p className="text-sm text-green-500">{player.score}</p>
								</div>
							</motion.div>
						);
					})}
				</div>

				{/* Table Section */}
				<div className="overflow-hidden font-[sourcecode] rounded-2xl border border-green-400 bg-black/50 shadow-[0_0_20px_rgba(0,255,0,0.3)] backdrop-blur-sm">
					<div className="grid grid-cols-3 border-b border-green-500/30 px-6 py-3 text-lg font-semibold">
						<p className="text-left">RANK</p>
						<p className="text-center">NAME</p>
						<p className="text-right">SCORE</p>
					</div>

					{visiblePlayers.map((player, index) => (
						<motion.div
							key={player.rank}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.1 }}
							className={`grid grid-cols-3 items-center px-6 py-3 ${
								index % 2 === 0 ? "bg-green-900/20" : "bg-transparent"
							} transition-all duration-200 hover:bg-green-800/30`}
						>
							<p className="text-left font-bold text-green-300">#{player.rank}</p>
							<p className="text-center">{player.name}</p>
							<p className="text-right font-medium">{player.score}</p>
						</motion.div>
					))}
				</div>

				{/* Pagination */}
				<div className="mt-8 flex items-center justify-center gap-3">
					<button
						onClick={() => handlePageChange(currentPage - 1)}
						disabled={currentPage === 1}
						className={`rounded-md border border-green-500/40 px-4 py-2 transition hover:bg-green-800/30 ${
							currentPage === 1 ? "cursor-not-allowed opacity-40" : ""
						}`}
					>
            {"<[ Prev ]"}
					</button>

					{[...Array(totalPages)].map((_, i) => (
						<button
							key={i}
							onClick={() => handlePageChange(i + 1)}
							className={`h-10 w-10 rounded-md border border-green-500/40 font-bold ${
								currentPage === i + 1
									? "bg-green-500 text-black shadow-[0_0_10px_rgba(0,255,0,0.8)]"
									: "hover:bg-green-800/30"
							} transition`}
						>
							{i + 1}
						</button>
					))}

					<button
						onClick={() => handlePageChange(currentPage + 1)}
						disabled={currentPage === totalPages}
						className={`rounded-md border border-green-500/40 px-4 py-2 transition hover:bg-green-800/30 ${
							currentPage === totalPages ? "cursor-not-allowed opacity-40" : ""
						}`}
					>
						{"[ Next ]>"} 
					</button>
				</div>
			</div>
		</section>
	);
};

export default Page;
