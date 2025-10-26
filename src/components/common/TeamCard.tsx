"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

// Updated 'Team' interface
export interface Team {
    name: string;
    designation: string;
    original: string; // Changed from 'image'
    agent: string;    // New field
}

interface TeamCardProps {
    team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
    // const [img, setImg] = useState(team.image); // This state is no longer needed
    const [isFlipped, setIsFlipped] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleFlip = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setIsFlipped(!isFlipped);
            // The setImg call is not needed as the front/back images are now fixed
        }
    };

    const handleAnimationEnd = () => {
        setIsAnimating(false);
    };

    return (
        <div className="flex w-full max-w-[280px] flex-col items-center rounded-md border border-[#00FF41] bg-[#0D0D0D]/60 px-4 py-4 font-mono text-sm font-medium text-gray-300 backdrop-blur-sm sm:px-5 sm:py-2.5 md:shadow-[0_0_20px_rgba(0,255,65,0.5)] md:transition-all md:duration-300 md:hover:bg-gray-700 md:hover:text-white">
            <div
                className="relative h-28 w-28 cursor-pointer sm:h-32 sm:w-32 md:h-36 md:w-36 md:cursor-auto"
                onClick={() => {
                    handleFlip();
                }}
            >
                <div
                    className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                        isFlipped ? "rotate-y-180" : ""
                    }`}
                    onTransitionEnd={handleAnimationEnd}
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
                            sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 144px"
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
                            sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 144px"
                        />
                    </div>
                </div>
            </div>
            <div className="mt-3 flex flex-col items-center text-center sm:mt-4">
                <h3 className="text-lg font-semibold text-white sm:text-xl">{team.name}</h3>
                <p className="mt-1 text-xs text-gray-400 sm:text-sm">{team.designation}</p>
            </div>
        </div>
    );
};

export default TeamCard;