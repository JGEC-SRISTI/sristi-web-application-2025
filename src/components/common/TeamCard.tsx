"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import RotatingBorder from "../ui/rotating-border";

export interface Team {
	name: string;
	designation: string;
	image: string;
}

interface TeamCardProps {
	team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
	return (
		<AnimatePresence>
			<motion.div
				// className="flex flex-col items-center rounded-2xl bg-white/70 px-2 py-2 text-center align-middle backdrop-blur-lg md:px-10 md:py-4"
				className={`flex flex-col items-center rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 px-5 py-2.5 font-mono text-sm font-medium text-gray-300 shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 hover:bg-gray-700 hover:text-white`}
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0, 255, 255, 0.5)" }}
				transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
				viewport={{ once: true, amount: 0.3 }}
			>
				{/* Team Member Image*/}
				<motion.div
					// whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0, 255, 255, 0.5)" }}
					transition={{ type: "spring", stiffness: 300 }}
					className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-gray-700 shadow-lg"
				>
					<Image src={team.image} alt={team.name} fill className="object-cover" />
				</motion.div>

				{/* Team Content */}
				<div className="mt-4 flex flex-col items-center">
					<h3 className="text-xl font-semibold text-white">{team.name}</h3>
					<p className="mt-1 text-sm text-gray-400">{team.designation}</p>
				</div>
			</motion.div>
		</AnimatePresence>
	);
};

export default TeamCard;
