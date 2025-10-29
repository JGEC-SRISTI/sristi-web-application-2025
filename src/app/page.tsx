"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useSession } from "@/contexts/SessionContext";
import { ReactLenis, useLenis } from "lenis/react";

//* Import Components
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

import Loading from "./loading";
import VerticalNav from "@/components/common/VerticalNav";
import { useSafeUser } from "@/contexts/UserContext";

import AboutSection from "@/components/home/AboutSection";
import HeroSection from "@/components/home/HeroSection";
import ThemeSection from "@/components/home/ThemeSection";
const ConsoleArtEffect = dynamic(() => import("@/components/home/ConsoleArtEffect"), {
	ssr: false,
});
import EventsSection from "@/components/home/EventsSection";
import GallerySection from "@/components/home/GallerySection";
import PopupTestimonials from "@/components/custom/testimonial";
// import CodeEditorContact from "@/components/ui/TerminalFrame"; // This was commented out

export type SectionId =
	| "hero"
	| "theme"
	| "gallery"
	| "about"
	| "events"
	| "testimonials"
	| "contact";

export const SECTIONS: { id: SectionId; title: string }[] = [
	{ id: "hero", title: "Transmission" },
	{ id: "theme", title: "Theme Reveal" },
	{ id: "about", title: "About" },
	{ id: "testimonials", title: "Testimonials" },
	{ id: "events", title: "Events" },
	{ id: "gallery", title: "Gallery" },
	// { id: "contact", title: "Get In Touch" }, // Uncomment if you add contact section
];

function Homepage() {
	const { user: AuthenticatedUser, signIn, loading } = useSession();

	const horizontalPinRef = useRef<HTMLElement | null>(null); // --- UPDATED: Changed to HTMLElement ---
	const horizontalTrackRef = useRef<HTMLDivElement | null>(null);
	const sectionRefs = {
		hero: useRef<HTMLElement | null>(null),
		theme: useRef<HTMLElement | null>(null),
		gallery: useRef<HTMLElement | null>(null),
		about: useRef<HTMLElement | null>(null),
		testimonials: useRef<HTMLElement | null>(null),
		events: useRef<HTMLElement | null>(null),
		contact: useRef<HTMLElement | null>(null), // Keep ref even if section is commented out
	};

	const [activeSection, setActiveSection] = useState<SectionId>("hero");

	const [sectionTriggers, setSectionTriggers] = useState<
		Record<string, ScrollTrigger | undefined>
	>({});

	// --- NEW: Refs to store the desktop horizontal animation ---
	const horizontalTlRef = useRef<gsap.core.Timeline | null>(null);
	const horizontalTriggerRef = useRef<ScrollTrigger | null>(null);

	// --- UPDATED: scrollToSection logic ---
	const scrollToSection = (sectionId: SectionId) => {
		const trigger = sectionTriggers[sectionId];
		if (!trigger) {
			console.warn(`No trigger found for section: ${sectionId}`);
			const el = document.getElementById(sectionId);
			if (el) el.scrollIntoView({ behavior: "smooth" });
			return;
		}

		const isHorizontal =
			sectionId === "theme" || sectionId === "about" || sectionId === "testimonials";

		let targetY: number;

		// Check if we're on desktop (horizontal.current exists) and scrolling to a horizontal section
		if (isHorizontal && horizontalTlRef.current && horizontalTriggerRef.current) {
			// --- DESKTOP HORIZONTAL SCROLL ---
			const mainTrigger = horizontalTriggerRef.current;
			// Calculate the total scrollable distance of the pinned animation
			const triggerDuration = mainTrigger.end - mainTrigger.start;

			switch (sectionId) {
				case "theme":
					targetY = mainTrigger.start;
					break;
				case "about":
					// Scroll to 1/3 of the way through the pinned animation
					targetY = mainTrigger.start + triggerDuration * (1 / 3);
					break;
				case "testimonials":
					// Scroll to 2/3 of the way
					targetY = mainTrigger.start + triggerDuration * (2 / 3);
					break;
				default:
					targetY = mainTrigger.start;
			}
		} else {
			// --- VERTICAL OR MOBILE SCROLL ---
			// This works for 'hero', 'events', 'gallery' on desktop
			// AND *all* sections on mobile (since they all get vertical triggers)
			targetY = trigger.start;
		}

		gsap.to(window, {
			scrollTo: {
				y: targetY,
				autoKill: false,
			},
			duration: 1,
			ease: "power2.inOut",
		});
	};

	// --- UPDATED: Combined GSAP & ScrollTrigger Setup ---
	// This single useEffect now handles all scroll-spying and animations
	useEffect(() => {
		const horizontalEl = horizontalPinRef.current;
		const trackEl = horizontalTrackRef.current;

		// This object will hold all triggers we create
		const triggers: Record<string, ScrollTrigger | undefined> = {};

		const ctx = gsap.context(() => {
			// --- 1. Vertical Sections (Always active) ---
			// These triggers are for sections *outside* the horizontal pin.
			triggers.hero = ScrollTrigger.create({
				trigger: sectionRefs.hero.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("hero"),
			});

			triggers.events = ScrollTrigger.create({
				trigger: sectionRefs.events.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("events"),
			});

			triggers.gallery = ScrollTrigger.create({
				trigger: sectionRefs.gallery.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("gallery"),
			});

			// --- 2. Responsive Logic for Horizontal/Vertical Sections ---
			ScrollTrigger.matchMedia({
				// --- A) DESKTOP (lg and up) ---
				"(min-width: 1024px)": function () {
					if (!horizontalEl || !trackEl) return;

					const numSlides = trackEl.children.length;

					const setPinHeight = () => {
						horizontalEl.style.height = `${numSlides * 100}vh`;
					};
					setPinHeight();
					window.addEventListener("resize", setPinHeight);

					const tl = gsap.timeline({
						scrollTrigger: {
							trigger: horizontalEl,
							pin: true,
							scrub: 1,
							start: "top top",
							end: `+=${window.innerHeight * (numSlides - 1)}`,

							// --- SPY LOGIC (moved here) ---
							onUpdate: (self) => {
								const progress = self.progress;
								if (progress < 1 / 3) {
									setActiveSection("theme");
								} else if (progress < 2 / 3) {
									setActiveSection("about");
								} else {
									setActiveSection("testimonials");
								}
							},
							onLeave: () => setActiveSection("events"),
							onEnterBack: () => setActiveSection("testimonials"),
							onLeaveBack: () => setActiveSection("hero"),
						},
					});

					tl.to(trackEl, {
						x: () => `-${trackEl.scrollWidth - window.innerWidth}px`,
						ease: "none", // Use 'none' for a linear scrub
					});

					// --- NEW: Store the timeline and trigger in refs ---
					horizontalTlRef.current = tl;
					horizontalTriggerRef.current = tl.scrollTrigger ? tl.scrollTrigger : null;

					// --- NEW: Store the *main* horizontal trigger for our nav ---
					// The scrollTo logic will handle the *position*
					triggers.theme = tl.scrollTrigger;
					triggers.about = tl.scrollTrigger;
					triggers.testimonials = tl.scrollTrigger;

					// Return cleanup function for this media query
					return () => {
						window.removeEventListener("resize", setPinHeight);
						if (horizontalEl) horizontalEl.style.height = ""; // Reset height
					};
				},

				// --- B) MOBILE (all other sizes) ---
				"(max-width: 1023px)": function () {
					// On mobile, the "horizontal" sections are now vertical.
					// We create simple vertical triggers for them.
					triggers.theme = ScrollTrigger.create({
						trigger: sectionRefs.theme.current,
						start: "top center",
						end: "bottom center",
						onToggle: (self) => self.isActive && setActiveSection("theme"),
					});

					triggers.about = ScrollTrigger.create({
						trigger: sectionRefs.about.current,
						start: "top center",
						end: "bottom center",
						onToggle: (self) => self.isActive && setActiveSection("about"),
					});

					triggers.testimonials = ScrollTrigger.create({
						trigger: sectionRefs.testimonials.current,
						start: "top center",
						end: "bottom center",
						onToggle: (self) => self.isActive && setActiveSection("testimonials"),
					});
				},
			}); // end matchMedia

			// --- NEW: Set the state with ALL triggers ---
			setSectionTriggers(triggers);
		}, horizontalPinRef); // Use main ref for context

		// Cleanup
		return () => {
			ctx.revert(); // Revert all GSAP animations and triggers
			// --- NEW: Clear refs on cleanup ---
			horizontalTlRef.current = null;
			horizontalTriggerRef.current = null;
			// Clean up triggers manually (extra safety)
			Object.values(triggers).forEach((trigger) => trigger?.kill());
			setSectionTriggers({});
		};
	}, []); // Empty dependency array, runs once on mount

	const callRegister = useCallback(async () => {
		/* ... */
	}, [signIn]);

	if (loading) {
		return <Loading />;
	}

	return (
		<div className="scrollbar-hide relative mb-10 flex w-full max-w-[100vw] flex-col items-center justify-start overflow-x-hidden md:mb-0">
			{/* <ReactLenis root /> */}
			<ConsoleArtEffect />
			<VerticalNav activeSection={activeSection} onNavClick={scrollToSection} />

			<HeroSection ref={sectionRefs.hero} id="hero" />

			{/* --- This is the horizontal pinning container --- */}
			<section ref={horizontalPinRef} className="relative w-full overflow-hidden">
				<div ref={horizontalTrackRef} className="relative flex flex-col lg:flex-row">
					{/* These are the "slides" */}
					<ThemeSection ref={sectionRefs.theme} id="theme" />
					<AboutSection ref={sectionRefs.about} id="about" />
					<PopupTestimonials
						ref={sectionRefs.testimonials}
						id="testimonials"
						isActive={activeSection === "testimonials"}
					/>
				</div>
			</section>

			{/* --- Back to vertical sections --- */}
			<EventsSection ref={sectionRefs.events} id="events" />
			<GallerySection ref={sectionRefs.gallery} id="gallery" />
		</div>
	);
}

export default Homepage;
