"use client";

import React, { useRef, useEffect } from "react";
import { HeroVideoDialogDemo } from "@/components/custom/VideoDialog";
import { BGPattern } from "../bg-pattern";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

const ThemeSection = React.forwardRef<HTMLElement, {id: string}>(({id}, ref) => {
	const videoContainerRef = useRef<HTMLDivElement | null>(null);
	const matrixTextRef = useRef<HTMLDivElement | null>(null);

	return (
		<section
			id={id}
			ref={ref}
			// --- CRITICAL CHANGES HERE ---
			className="relative flex h-screen w-screen flex-shrink-0 flex-col items-center justify-center overflow-hidden text-center font-[sharemono] text-white lg:px-4"
		>
			<BGPattern className="bg-background" variant="grid" mask="none" />

			<div ref={matrixTextRef} className="absolute top-1/2 left-4 -rotate-90">
				<h1 className="text-3xl">Matrix Reloaded</h1>
			</div>

			<div className="mx-auto flex max-w-6xl items-center justify-center text-center">
				<div ref={videoContainerRef} className="relative max-w-3xl">
					<h1 className="mb-4 text-center font-[bbh] text-3xl tracking-wider text-lime-400">
						Theme Reveal
					</h1>
					<HeroVideoDialog
						className="block dark:hidden"
						animationStyle="from-center"
						videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
						thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
						thumbnailAlt="Hero Video"
					/>
					<HeroVideoDialog
						className="hidden dark:block"
						animationStyle="from-center"
						videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
						thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
						thumbnailAlt="Hero Video"
					/>
				</div>
			</div>
		</section>
	);
});

ThemeSection.displayName = "ThemeSection";
export default ThemeSection;
