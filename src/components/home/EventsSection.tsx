// src/components/home/EventsSection.tsx
"use client";

import React, { forwardRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagicBento from "../custom/MagicBento";
import MtxButton from "../custom/MtxButton";
import Link from "next/link";
import { MoveRight } from "lucide-react";
// import { SectionId } from "@/app/page";
import { SectionId } from "@/constants/sections";

gsap.registerPlugin(ScrollTrigger);

const EventsSection = forwardRef<HTMLElement, { id: SectionId }>(({ id }, ref) => {
	return (
		<section
			id={id}
			className="relative flex w-full flex-shrink-0 items-center justify-center overflow-hidden px-4 py-12 text-center font-[sharemono] text-white sm:px-6 sm:py-20 md:min-h-screen lg:px-4 [@media(min-width:375px)]:py-14 [@media(min-width:425px)]:py-16"
		>
			<div className="container mx-auto flex max-w-6xl flex-col items-center justify-center py-12 text-center sm:py-16 md:py-20">
				<h2 className="mb-4 text-2xl font-bold tracking-widest uppercase sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
					Upcoming Events
				</h2>
				<div className="text-sm leading-relaxed sm:text-base md:text-lg">
					<p>Stay tuned for our exciting events happening soon!</p>
				</div>
				<span ref={ref}></span>
				<MagicBento glowColor="0, 255, 65" />

				<MtxButton>
					<Link href="/events" className="flex items-center gap-2">
						View All Events <MoveRight />
					</Link>
				</MtxButton>
			</div>
		</section>
	);
});

EventsSection.displayName = "EventsSection";

export default EventsSection;
