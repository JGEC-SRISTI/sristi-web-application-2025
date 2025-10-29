"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import MatrixCountdown2 from "@/components/custom/MatrixCountdown2";
import Text from "../custom/Text";

const HeroSection = React.forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	return (
		<section
			id={id}
			ref={ref}
			className="relative flex h-dvh w-full justify-center overflow-hidden pb-16 text-center text-white sm:pb-8 md:pb-0"
		>
			{/* <div className="bg-background/5 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div> */}
			<div className="absolute top-0 left-0 z-10 hidden h-full w-full md:block">
				<div
					style={{
						clipPath: "polygon(42% 78%, 47% 91%, 100% 91%, 100% 100%, 0 100%, 0 78%)",
					}}
					className="relative h-full w-full bg-green-600"
				>
					<div
						style={{
							clipPath:
								"polygon(41% 78%, 46% 91%, 100% 91%, 100% 99.5%, 0 99.5%, 0 78%)",
						}}
						className="bg-background absolute top-[1px] right-0 bottom-1 left-[0px] h-full w-full"
					>
						{/* --- RESPONSIVE CHANGE --- */}
						<div className="absolute bottom-3 left-4 space-y-2 text-left font-[bbh] text-xl tracking-normal text-lime-400 md:left-10 md:space-y-6 md:text-3xl md:tracking-wider">
							{/* ^--- Adjusted size, spacing, and padding for mobile */}
							<h1>North Bengal&apos;s</h1>
							<h1>Biggest &nbsp;&nbsp;Techno-management &nbsp;&nbsp;Fest</h1>
						</div>
					</div>
				</div>
			</div>

			{/* --- RESPONSIVE CHANGE --- */}
			<div className="absolute top-[72%] right-0 left-0 mx-auto flex h-auto w-full flex-col items-center justify-center gap-2 px-4 sm:top-[75%] sm:gap-3 md:items-end lg:right-auto lg:left-[47%] lg:h-[16%] lg:w-1/2 lg:flex-row lg:items-center lg:px-0">
				{/* ^--- Changed to full-width, centered, flex-col on mobile and tablet.
                         Reverts to horizontal layout on `lg` screens (desktop). */}
				<div className="text-center font-[sourcecode] text-[10px] text-lime-300 xs:text-xs sm:text-sm md:text-right lg:text-left lg:text-base">
					{/* ^--- Center alignment for mobile, right align on tablet, left align on desktop */}
					<h1>Transmission Incoming</h1>
					<h1>Event Horizon 26 NOV</h1>
				</div>
				<MatrixCountdown2 />
			</div>

			<div className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center px-4 sm:px-6 lg:items-center lg:px-8">
				<div className="flex flex-col space-y-3 sm:space-y-4 lg:items-center">
					<h1
						className="xs:text-base text-center font-[bbh] text-sm sm:text-lg md:text-2xl lg:text-3xl"
						//  ^--- CHANGED: Better mobile text progression
					>
						Jalpaiguri Government Engineering College
					</h1>
					<h1
						className="xs:text-2xl font-[bbh] text-xl text-zinc-300/75 sm:text-2xl md:text-3xl"
						//  ^--- CHANGED: Better mobile text progression
					>
						Presents
					</h1>
					<h1
						className="xs:text-5xl text-center font-[melete] text-4xl font-bold text-lime-300 sm:text-6xl md:text-7xl lg:text-left lg:text-8xl"
						//  ^--- CHANGED: Smoother text ramp for small screens
					>
						<Text text="SRISTI" />
						<span
							className="xs:text-4xl font-[bbh] text-3xl font-semibold text-white sm:text-5xl xl:text-6xl"
							//  ^--- CHANGED: Matched base text ramp
						>
							<Text text="2k25" />
						</span>
					</h1>
					{/* <Button
						variant="outline"
						size={"lg"}
						className="cursor-pointer border-green-400 font-[sourcecode] text-base text-green-300 hover:bg-green-400/20 md:text-lg"
						//  ^--- CHANGED: Added base `text-base`
					>
						Register Now
					</Button> */}
				</div>
			</div>
		</section>
	);
});

HeroSection.displayName = "HeroSection";
export default HeroSection;
