"use client";

import { Facebook, Instagram, InstagramIcon, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Updated 'Team' interface
export interface Team {
	name: string;
	designation: string;
	original: string; // Changed from 'image'
	agent: string; // New field
	instagram?: string;
	linkedin?: string;
	facebook?: string;
}

interface TeamCardProps {
	team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
	// const [img, setImg] = useState(team.image); // This state is no longer needed
	const [isFlipped, setIsFlipped] = useState(false);
	const [isAnimating, setIsAnimating] = useState(false);

	// const handleFlip = () => {
	//     if (!isAnimating) {
	//         setIsAnimating(true);
	//         setIsFlipped(!isFlipped);
	//         // The setImg call is not needed as the front/back images are now fixed
	//     }
	// };

	// const handleAnimationEnd = () => {
	//     setIsAnimating(false);
	// };

	return (
		<div className="group flex h-full min-h-[220px] w-full transform-gpu flex-col items-center justify-start rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 px-3 py-3 font-mono text-sm font-medium text-gray-300 backdrop-blur-sm transition-transform duration-300 will-change-transform sm:min-h-[300px] sm:px-5 sm:py-4 md:shadow-[0_0_20px_rgba(0,255,65,0.5)] md:transition-all md:duration-300 md:hover:scale-105 md:hover:bg-gray-700 md:hover:text-white">
			<div className="relative mt-2 h-20 w-20 flex-shrink-0 cursor-pointer sm:h-28 sm:w-28 md:h-36 md:w-36 md:cursor-auto">
				<div
					className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
						isFlipped ? "rotate-y-180" : ""
					}`}
					// onTransitionEnd={handleAnimationEnd}
					style={{
						transformStyle: "preserve-3d",
						transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
					}}
				>
					{/* Front Side - Uses 'team.original' */}
					<div
						className="absolute h-full w-full overflow-hidden rounded-full border-4 border-gray-700 shadow-lg backface-hidden"
						style={{ backfaceVisibility: "hidden" }}
					>
						<Image
							src={team.original} // Updated
							alt={team.name}
							fill
							className="object-cover"
							sizes="(max-width: 640px) 80px, (max-width: 768px) 128px, 144px"
						/>
					</div>

					{/* Back Side - Uses 'team.agent' */}
					<div
						className="absolute h-full w-full overflow-hidden rounded-full border-4 border-gray-700 shadow-lg backface-hidden"
						style={{
							backfaceVisibility: "hidden",
							transform: "rotateY(180deg)",
						}}
					>
						<Image
							src={team.agent} // Updated
							alt={`${team.name} - Agent`}
							fill
							className="object-cover"
							sizes="(max-width: 640px) 80px, (max-width: 768px) 128px, 144px"
						/>
					</div>
				</div>
			</div>
			<div className="mt-4 flex w-full flex-1 flex-col items-center justify-end px-2 text-center sm:mt-6">
				<h3 className="w-full text-base font-semibold break-words text-white sm:text-lg">
					{team.name}
				</h3>
				<p className="mt-1 w-full text-[12px] break-words text-gray-400 sm:text-sm">
					{team.designation}
				</p>
			</div>
			<div className="mt-4 flex space-x-10">
				<Link href={team.instagram || "#"} target="_blank" rel="noopener noreferrer">
					<InstagramIcon className="h-5 w-5 text-gray-400 transition-colors duration-200 hover:text-white" />
				</Link>
				<Link href={team.linkedin || "#"} target="_blank" rel="noopener noreferrer">
					<Linkedin className="h-5 w-5 text-gray-400 transition-colors duration-200 hover:text-white" />
				</Link>
				<Link href={team.facebook || "#"} target="_blank" rel="noopener noreferrer">
					<Facebook className="h-5 w-5 text-gray-400 transition-colors duration-200 hover:text-white" />
				</Link>
			</div>
		</div>
	);
};

export default TeamCard;
