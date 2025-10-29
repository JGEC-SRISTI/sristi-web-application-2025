// src/components/home/EventsSection.tsx
"use client";

import React, { forwardRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagicBento from "../custom/MagicBento";
import MtxButton from "../custom/MtxButton";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { SectionId } from "@/app/page";

gsap.registerPlugin(ScrollTrigger);

const EventsSection = forwardRef<HTMLElement, { id: SectionId }>(({ id }, ref) => {
	return (
		<section
			id={id}
			className="relative flex min-h-screen w-screen flex-shrink-0 items-center justify-center overflow-hidden text-center font-[sharemono] text-white lg:px-4"
		>
			<div className="container mx-auto flex max-w-6xl flex-col items-center justify-center py-20 text-center">
				<h2 className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl">
					Upcoming Events
				</h2>
				<div className="text-lg leading-relaxed">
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
