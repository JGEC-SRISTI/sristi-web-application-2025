"use client";

import React, { useRef } from "react";
import { useSession } from "@/contexts/SessionContext";
import { useSectionObserver } from "@/hooks/useSectionObserver";
import { ReactLenis, useLenis } from "lenis/react";

//* Import Components
import Loading from "./loading";
import VerticalNav from "@/components/common/VerticalNav";
import AboutSection from "@/components/home/AboutSection";
import HeroSection from "@/components/home/HeroSection";
import ThemeSection from "@/components/home/ThemeSection";
import ConsoleArtEffect from "@/components/home/ConsoleArtEffect";
import EventsSection from "@/components/home/EventsSection";
import { TextRevealByWord } from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";
import GallerySection from "@/components/home/GallerySection";

export type SectionId = "hero" | "theme" | "gallery" | "about" | "events" | "contact";

export const SECTIONS: { id: SectionId; title: string }[] = [
	{ id: "hero", title: "Transmission" },
	{ id: "theme", title: "Theme Reveal" },
	{ id: "about", title: "About" },
	{ id: "events", title: "Workshops" },
	{ id: "gallery", title: "Gallery" },
	{ id: "contact", title: "Get In Touch" },
];

function Homepage() {
	const { loading } = useSession();
	const lenis = useLenis((lenis) => {
		// called every scroll
		console.log(lenis);
	});

	// Create refs for each section
	const sectionRefs = {
		hero: useRef<HTMLElement | null>(null),
		theme: useRef<HTMLElement | null>(null),
		gallery: useRef<HTMLElement | null>(null),
		about: useRef<HTMLElement | null>(null),
		events: useRef<HTMLElement | null>(null),
		contact: useRef<HTMLElement | null>(null),
	};

	// Use the custom hook to get the active section
	const activeSection = useSectionObserver(sectionRefs);

	// Function to handle smooth scrolling
	const scrollToSection = (sectionId: SectionId) => {
		sectionRefs[sectionId].current?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});
	};

	if (loading) {
		return <Loading />;
	}

	return (
		<div className="relative flex w-full flex-col items-center justify-start">
			<ReactLenis root />
			<ConsoleArtEffect />
			<VerticalNav activeSection={activeSection} onNavClick={scrollToSection} />

			<HeroSection ref={sectionRefs.hero} />
			<ThemeSection ref={sectionRefs.theme} />
			<AboutSection ref={sectionRefs.about} />
			<EventsSection ref={sectionRefs.events} />
			<GallerySection ref={sectionRefs.gallery} />
			{/* Dummy sections for gallery and contact to make the observer work */}
			
			<section
				id="contact"
				ref={sectionRefs.contact}
				className="relative flex h-screen w-full items-center justify-center bg-black text-white"
			>
				<h1 className="text-4xl">Contact Section</h1>
			</section>
		</div>
	);
}

export default Homepage;
