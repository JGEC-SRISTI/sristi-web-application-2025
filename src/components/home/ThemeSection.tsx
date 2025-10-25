"use client";

import React, { useRef, useEffect } from "react";
import { HeroVideoDialogDemo } from "@/components/custom/VideoDialog";
import { BGPattern } from "../bg-pattern";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

const ThemeSection = React.forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	const videoContainerRef = useRef<HTMLDivElement | null>(null);
	const matrixTextRef = useRef<HTMLDivElement | null>(null);

	return (
		<section
			id={id}
			ref={ref}
			// --- RESPONSIVE CHANGES ---
			className="relative flex w-full flex-col items-center justify-center 
                       overflow-hidden text-center font-[sharemono] text-white 
                       px-4 min-h-screen 
                       lg:h-screen lg:w-screen lg:flex-shrink-0"
            //  ^--- w-full & min-h-screen for mobile, lg:w-screen & lg:h-screen for desktop
		>
			<BGPattern className="bg-background" variant="grid" mask="none" />

			{/* --- RESPONSIVE CHANGE: Hide on mobile, show on desktop --- */}
			<div ref={matrixTextRef} className="absolute top-1/2 left-4 -rotate-90 hidden lg:block">
				<h1 className="text-3xl">Follow The White Rabbit ↴</h1>
			</div>

			<div className="mx-auto flex max-w-6xl items-center justify-center text-center">
				<div ref={videoContainerRef} className="relative max-w-3xl space-y-6">
					{/* --- RESPONSIVE CHANGE: Added mobile text size --- */}
					<h1 className="mb-4 text-center font-[bbh] text-3xl tracking-wider text-lime-400 md:text-4xl">
						Theme Reveal
					</h1>
					<HeroVideoDialog
						className="block dark:hidden"
						animationStyle="from-center"
						videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
						thumbnailSrc="thumbnails/sristi-sk25-thumb.jpg"
						thumbnailAlt="Hero Video"
					/>
					<HeroVideoDialog
						className="hidden dark:block border-2 border-lime-400 rounded-md"
						animationStyle="from-center"
						videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
						thumbnailSrc="thumbnails/sristi-2k25-thumb.jpg"
						thumbnailAlt="Hero Video"
					/>
					<h1 className="mb-4 text-center font-[bbh] text-3xl tracking-wider md:text-4xl">
						Matrix Reloaded
					</h1>
				</div>
			</div>
		</section>
	);
});

ThemeSection.displayName = "ThemeSection";
export default ThemeSection;