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
			className="relative flex h-dvh w-dvw justify-center text-center text-white"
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
			<div className="absolute top-[75%] right-0 left-0 mx-auto flex h-[16%] w-full flex-col items-center justify-center gap-3 px-4 md:right-auto md:left-[47%] md:w-1/2 md:flex-row md:px-0">
				{/* ^--- Changed to full-width, centered, flex-col on mobile.
                         Reverts to original layout on `md` screens. */}
				<div className="text-center text-lime-300 font-[sourcecode] text-xs sm:text-base md:text-left">
					{/* ^--- Added text sizes and center alignment for mobile stack */}
					<h1>Transmission Incoming</h1>
					<h1>Event Horizon 26 NOV</h1>
				</div>
				<MatrixCountdown2 />
			</div>

			<div className="raltive z-10 flex w-full max-w-6xl flex-col items-center justify-center px-4 lg:items-center lg:px-0">
				<div className="flex flex-col space-y-4 lg:items-center">
					<h1
						className="text-center font-[bbh] text-xl md:text-3xl"
						//  ^--- CHANGED: Added base `text-2xl`
					>
						Jalpaiguri Government Engineering College
					</h1>
					<h1
						className="font-[bbh] text-2xl text-zinc-300/75 md:text-3xl"
						//  ^--- CHANGED: Added base `text-2xl`
					>
						Presents
					</h1>
					<h1
						className="text-center font-[melete] text-5xl font-bold text-lime-300 sm:text-5xl md:text-8xl lg:text-left"
						//  ^--- CHANGED: Adjusted text ramp `text-4xl sm:text-5xl`
					>
						<Text text="SRISTI" />
						<span
							className="font-[bbh] text-4xl font-semibold text-white sm:text-5xl"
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
