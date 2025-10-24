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
	{ id: "events", title: "Workshops" },
	{ id: "gallery", title: "Gallery" },
	// { id: "contact", title: "Get In Touch" }, // Uncomment if you add contact section
];

function Homepage() {
	const { user: AuthenticatedUser, signIn, loading } = useSession();

	const horizontalPinRef = useRef<HTMLSelectElement | null>(null);
	const horizontalTrackRef = useRef<HTMLDivElement | null>(null);
	const sectionRefs = {
		hero: useRef<HTMLElement | null>(null),
		theme: useRef<HTMLElement | null>(null),
		gallery: useRef<HTMLElement | null>(null),
		about: useRef<HTMLElement | null>(null),
		testimonials: useRef<HTMLElement | null>(null),
		events: useRef<HTMLElement | null>(null),
		contact: useRef<HTMLElement | null>(null),
	};

	const [activeSection, setActiveSection] = useState<SectionId>("hero");

	const [sectionTriggers, setSectionTriggers] = useState<
		Record<string, ScrollTrigger | undefined>
	>({});

	const scrollToSection = (sectionId: SectionId) => {
		const trigger = sectionTriggers[sectionId];
		if (!trigger) {
			const el = document.getElementById(sectionId);
			if (el) el.scrollIntoView({ behavior: "smooth" });
			return;
		}

		gsap.to(window, {
			scrollTo: {
				y: trigger.start,
				autoKill: false,
			},
			duration: 1,
			ease: "power2.inOut",
		});
	};

	// In page.tsx, update your horizontal scroll useEffect

// --- 5. Horizontal Scroll Animation (Updated with Spy Logic) ---
useEffect(() => {
    const horizontalEl = horizontalPinRef.current;
    const trackEl = horizontalTrackRef.current;
    if (!horizontalEl || !trackEl) return;

    // Use a context for easy cleanup
    const ctx = gsap.context(() => {
        
        // --- Use matchMedia for responsive animations ---
        ScrollTrigger.matchMedia({
            
            // --- A) DESKTOP (lg and up) ---
            "(min-width: 1024px)": function () {
                const numSlides = trackEl.children.length;

                // --- Pin Height (Only for desktop) ---
                const setPinHeight = () => {
                    horizontalEl.style.height = `${numSlides * 100}vh`;
                };
                setPinHeight();
                window.addEventListener("resize", setPinHeight);

                // --- GSAP Timeline (Only for desktop) ---
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: horizontalEl,
                        pin: true,
                        scrub: 1,
                        start: "top top",
                        end: `+=${window.innerHeight * (numSlides - 1)}`,
                        // ... same spy logic as before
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
                });

                // Return cleanup function for this media query
                return () => {
                    window.removeEventListener("resize", setPinHeight);
                    horizontalEl.style.height = ""; // Reset height
                    // GSAP context will handle reverting timelines/triggers
                };
            },
            
            // --- B) MOBILE (all other sizes) ---
            "(max-width: 1023px)": function () {
                // On mobile, the sections are vertical.
                // We just need simple ScrollTriggers to update the active state.
                // These are now part of your "Vertical Scroll Spy" logic.
                
                // You can add these to your existing "Vertical Scroll Spy" useEffect
                // or create them here.
                
                // Example (if not already handled in your other useEffect):
                ScrollTrigger.create({
                    trigger: sectionRefs.theme.current,
                    start: "top center",
                    end: "bottom center",
                    onToggle: (self) => self.isActive && setActiveSection("theme"),
                });
                
                ScrollTrigger.create({
                    trigger: sectionRefs.about.current,
                    start: "top center",
                    end: "bottom center",
                    onToggle: (self) => self.isActive && setActiveSection("about"),
                });

                ScrollTrigger.create({
                    trigger: sectionRefs.testimonials.current,
                    start: "top center",
                    end: "bottom center",
                    onToggle: (self) => self.isActive && setActiveSection("testimonials"),
                });
            }
        }); // end matchMedia

    }, horizontalPinRef); // end context

    // Cleanup
    return () => ctx.revert();
    
}, []); // Empty dependency array, runs once

	// --- 6. Vertical Scroll Spy (NEW) ---
	useEffect(() => {
		const triggers: Record<string, ScrollTrigger | undefined> = {};
		const ctx = gsap.context(() => {
			// --- Hero Section ---
			triggers.hero = ScrollTrigger.create({
				trigger: sectionRefs.hero.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("hero"),
			});

			// --- Events Section ---
			triggers.events = ScrollTrigger.create({
				trigger: sectionRefs.events.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("events"),
			});

			// --- Gallery Section ---
			triggers.gallery = ScrollTrigger.create({
				trigger: sectionRefs.gallery.current,
				start: "top center",
				end: "bottom center",
				onToggle: (self) => self.isActive && setActiveSection("gallery"),
			});

			// Store triggers in state so scrollToSection can use them
			setSectionTriggers(triggers);
		});

		return () => {
			ctx.revert();
			// Clean up triggers
			Object.values(triggers).forEach((trigger) => trigger?.kill());
		};
		// No dependencies, so it runs once on mount
	}, []);

	const callRegister = useCallback(async () => {
		/* ... */
	}, [signIn]);

	if (loading) {
		return <Loading />;
	}

	return (
		<div className="relative flex w-full flex-col items-center justify-start">
			<ReactLenis root />
			<ConsoleArtEffect />
			<VerticalNav activeSection={activeSection} onNavClick={scrollToSection} />

			<HeroSection ref={sectionRefs.hero} id="hero" />

			<section ref={horizontalPinRef} className="relative w-full overflow-hidden">
				<div
					ref={horizontalTrackRef}
					className="relative flex flex-col lg:flex-row"
					// style={{ width: "100vw" }}
				>
					<ThemeSection ref={sectionRefs.theme} id="theme" />
					<AboutSection ref={sectionRefs.about} id="about" />
					<PopupTestimonials ref={sectionRefs.testimonials} id="testimonials" isActive={activeSection === "testimonials"} />
				</div>
			</section>
			<EventsSection ref={sectionRefs.events} id="events" />
			<GallerySection ref={sectionRefs.gallery} id="gallery" />
		</div>
	);
}

export default Homepage;
