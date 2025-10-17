"use client"; // This component must be a client component for GSAP and hooks

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import Cubes from "../custom/Cubes";

// Register the GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

const AboutSection = () => {
	const sectionRef = useRef<HTMLElement | null>(null);
	const headingRef = useRef<HTMLSpanElement | null>(null);
	const bodyRef = useRef<HTMLDivElement | null>(null);
	const cursorRef = useRef<HTMLSpanElement | null>(null);

	const headingText = "> Query: About SRISTI";

	useEffect(() => {
		// A safe way to create and clean up GSAP animations in React
		const ctx = gsap.context(() => {
			// Create a timeline that triggers on scroll
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top 70%", // Starts animation when the top of the section is 70% from the top of the viewport
					end: "bottom top",
					toggleActions: "play none none reverse", // Play the animation on enter, reverse on leave
				},
			});

			// 1. Typing animation for the heading
			tl.to(headingRef.current, {
				duration: 2.5, // Adjust typing speed
				text: headingText,
				ease: "none",
			});

			// 2. Make the cursor blink after the heading is typed
			tl.to(cursorRef.current, {
				opacity: 0,
				repeat: -1, // Repeat indefinitely
				yoyo: true, // Animate back and forth
				duration: 0.5,
				ease: "steps(1)",
			});

			// 3. Fade in the paragraph text line-by-line
			// We target the direct children (spans) of the bodyRef element
			if (bodyRef.current) {
				tl.from(
					gsap.utils.toArray(bodyRef.current.children),
					{
						duration: 1,
						opacity: 0,
						y: 20,
						ease: "power3.out",
						stagger: 0.4, // Time between each line's animation
					},
					"-=2"
				); // Start this animation 2s before the timeline ends
			}
		}, sectionRef); // Scope the context to the main section element

		// Cleanup function to revert all GSAP animations
		return () => ctx.revert();
	}, []);

	return (
		<section
			ref={sectionRef}
			id="about"
			className="bg-background relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden text-center font-[sharemono] text-white lg:flex-row lg:px-4 lg:py-20"
		>
			<div className="relative flex w-full max-w-6xl items-center justify-center px-4 py-16 lg:px-0">
				{screen.width > 1024 && <Cubes rippleColor="#05fd42" borderStyle="1px dashed #0f0" />}
				<div className="z-10 container mx-auto flex flex-col items-center justify-center px-4 text-center">
					{/* Heading will be populated by GSAP */}
					<h2
						className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl"
						style={{ textShadow: "0 0 8px #F4EE65, 0 0 12px #F4EE65" }}
					>
						<span ref={headingRef}></span>
						{/* Cursor is now a separate element to control its blinking */}
						<span
							ref={cursorRef}
							className="bg-matrix-yellow ml-2 inline-block h-9 w-4 align-middle"
						></span>
					</h2>
	
					{/* We wrap paragraphs in a ref'd div and split the content into spans for staggered animation */}
					<div ref={bodyRef} className="text-#F4EE65/80 max-w-3xl text-lg leading-relaxed">
						<span>
							SRISTI is the annual technical festival of Jalpaiguri Government Engineering
							College (JGEC), a prestigious institution known for its excellence in
							engineering education and research.
						</span>
						<span className="mt-4 block">
							Established in 1961, SRISTI serves as a platform for students to showcase
							their talents, exchange ideas, and collaborate on cutting-edge projects.
						</span>
						<span className="mt-4 block">
							The festival aims to inspire creativity and promote technical skills among
							aspiring engineers and technologists.
						</span>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutSection;
