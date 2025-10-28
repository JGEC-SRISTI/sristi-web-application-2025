"use client";

import { Facebook, Instagram, InstagramIcon, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CustomLink from "./CustomLink";

export interface Team {
	name: string;
	designation: string;
	original: string;
	agent: string;
	className?: string;
	type?: "student" | "faculty";
	instagram?: string;
	linkedin?: string;
	facebook?: string;
}

interface TeamCardProps {
	team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
	const [isFlipped, setIsFlipped] = useState(false);
	const [isAnimating, setIsAnimating] = useState(false);

	return (
		<div className="group flex h-full min-h-[280px] w-full max-w-[300px] transform-gpu flex-col items-center justify-start rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 px-5 py-4 font-mono text-sm font-medium text-gray-300 backdrop-blur-sm transition-transform duration-300 will-change-transform sm:min-h-[320px] sm:max-w-[280px] md:max-w-[340px] md:px-5 md:py-4 md:shadow-[0_0_20px_rgba(0,255,65,0.5)] md:transition-all md:duration-300 md:hover:scale-105 md:hover:bg-gray-700 md:hover:text-white">
			{" "}
			{/* Increased image container size */}
			<div className="relative mt-2 h-32 w-32 flex-shrink-0 cursor-pointer sm:h-36 sm:w-36 md:h-40 md:w-40 md:cursor-auto">
				<div
					className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
						isFlipped ? "rotate-y-180" : ""
					}`}
					style={{
						transformStyle: "preserve-3d",
						transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
					}}
				>
					{/* Front Side - Larger image */}
					<div
						className="absolute h-full w-full overflow-hidden rounded-full border-4 border-gray-700 shadow-lg backface-hidden"
						style={{ backfaceVisibility: "hidden" }}
					>
						<Image
							src={team.original}
							alt={team.name}
							fill
							className={` ${team.className || "object-cover"}`}
							sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, 160px"
						/>
					</div>

					{/* Back Side - Larger image */}
					<div
						className="absolute h-full w-full overflow-hidden rounded-full border-4 border-gray-700 shadow-lg backface-hidden"
						style={{
							backfaceVisibility: "hidden",
							transform: "rotateY(180deg)",
						}}
					>
						<Image
							src={team.agent}
							alt={`${team.name} - Agent`}
							fill
							className="object-cover"
							sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, 160px"
						/>
					</div>
				</div>
			</div>
			<div className="mt-6 flex w-full flex-1 flex-col items-center justify-end px-2 text-center sm:mt-6">
				<h3 className="w-full text-lg font-semibold break-words text-white sm:text-xl md:text-xl">
					{team.name}
				</h3>
				<p className="mt-2 w-full text-sm break-words text-gray-400 sm:text-base md:text-base">
					{team.designation}
				</p>
			</div>
			{team.type !== "faculty" && (
				<div className="mt-6 flex space-x-12 md:mt-4 md:space-x-10">
					<CustomLink
						href={team.instagram || "#"}
						disabled={!team.instagram}
						// target="_blank"
						// rel="noopener noreferrer"
					>
						<InstagramIcon
							className={`h-6 w-6 ${
								team.instagram
									? "text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.7)]"
									: "cursor-not-allowed text-gray-400"
							} transition-all duration-200 hover:text-white hover:drop-shadow-[0_0_12px_rgba(34,197,94,0.9)] md:h-5 md:w-5`}
						/>
					</CustomLink>
					<CustomLink href={team.linkedin || "#"} disabled={!team.linkedin}>
						<Linkedin
							className={`h-6 w-6 ${
								team.linkedin
									? "text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.7)]"
									: "cursor-not-allowed text-gray-400"
							} transition-all duration-200 hover:text-white hover:drop-shadow-[0_0_12px_rgba(34,197,94,0.9)] md:h-5 md:w-5`}
						/>
					</CustomLink>
					<CustomLink href={team.facebook || "#"} disabled={!team.facebook}>
						<Facebook
							className={`h-6 w-6 ${
								team.facebook
									? "text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.7)]"
									: "cursor-not-allowed text-gray-400"
							} transition-all duration-200 hover:text-white hover:drop-shadow-[0_0_12px_rgba(34,197,94,0.9)] md:h-5 md:w-5`}
						/>
					</CustomLink>
				</div>
			)}
		</div>
	);
};

export default TeamCard;
