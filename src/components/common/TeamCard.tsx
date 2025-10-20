"use client";

import Image from "next/image";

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
		<div className="flex w-full max-w-[280px] flex-col items-center rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 px-4 py-4 font-mono text-sm font-medium text-gray-300 backdrop-blur-sm sm:px-5 sm:py-2.5 md:shadow-[0_0_20px_rgba(0,255,65,0.5)] md:transition-all md:duration-300 md:hover:bg-gray-700 md:hover:text-white">
			{/* Team Member Image*/}
			<div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-gray-700 shadow-lg sm:h-32 sm:w-32 md:h-36 md:w-36">
				<Image
					src={team.image}
					alt={team.name}
					fill
					className="object-cover"
					sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 144px"
				/>
			</div>

			{/* Team Content */}
			<div className="mt-3 flex flex-col items-center text-center sm:mt-4">
				<h3 className="text-lg font-semibold text-white sm:text-xl">{team.name}</h3>
				<p className="mt-1 text-xs text-gray-400 sm:text-sm">{team.designation}</p>
			</div>
		</div>
	);
};

export default TeamCard;
