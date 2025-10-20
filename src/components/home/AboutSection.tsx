"use client";

import { useRef, useEffect, useState, forwardRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import Cubes from "../custom/Cubes";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const headingText = "> Query: About SRISTI";
const bodyParagraphs = [
	"SRISTI is the annual technical festival of Jalpaiguri Government Engineering College (JGEC), a prestigious institution known for its excellence in engineering education and research.",
	"Established in 1961, SRISTI serves as a platform for students to showcase their talents, exchange ideas, and collaborate on cutting-edge projects.",
	"The festival aims to inspire creativity and promote technical skills among aspiring engineers and technologists.",
];

// FIX: Wrap the component in `forwardRef`
// This allows the parent to pass a ref directly to the <section> inside this component.
const AboutSection = forwardRef<HTMLElement>((props, ref) => {
	const headingRef = useRef<HTMLSpanElement | null>(null);
	const bodyRef = useRef<HTMLDivElement | null>(null);
	const cursorRef = useRef<HTMLSpanElement | null>(null);
	const [isDesktop, setIsDesktop] = useState(false);

	useEffect(() => {
		const checkScreenSize = () => setIsDesktop(window.innerWidth > 1024);
		checkScreenSize();
		window.addEventListener("resize", checkScreenSize);
		return () => window.removeEventListener("resize", checkScreenSize);
	}, []);

	useEffect(() => {
        // Use the forwarded `ref` as the scope for GSAP animations
		const ctx = gsap.context(() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: ref && "current" in ref ? ref.current : null, // Use the ref for the trigger
					start: "top 70%",
					end: "bottom top",
					toggleActions: "play none none reverse",
				},
			});

			tl.to(headingRef.current, { duration: 2.5, text: headingText, ease: "none" });
			tl.to(cursorRef.current, { opacity: 0, repeat: -1, yoyo: true, duration: 0.5, ease: "steps(1)" });
			if (bodyRef.current) {
				tl.from(
					gsap.utils.toArray(bodyRef.current.children),
					{ duration: 1, opacity: 0, y: 20, ease: "power3.out", stagger: 0.4 },
					"-=2"
				);
			}
		}, ref as React.RefObject<Element>); // Scope context to the forwarded ref

		return () => ctx.revert();
	}, [ref]); // Rerun effect if the ref changes

	return (
        // Apply the forwarded ref and id directly to the section
		<section
			ref={ref}
			id="about"
			className="bg-background relative flex w-full h-screen flex-col items-center justify-center gap-4 overflow-hidden text-center font-[sharemono] text-white lg:flex-row lg:px-4 lg:py-20"
		>
			<div className="relative flex w-full max-w-6xl items-center justify-center px-4 py-16 lg:px-0">
				{isDesktop && <Cubes rippleColor="#05fd42" borderStyle="1px dashed #0f0" />}
				<div className="container mx-auto flex flex-col items-center justify-center px-4 text-center">
					<h2
						className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl"
						style={{ textShadow: "0 0 8px #F4EE65, 0 0 12px #F4EE65" }}
					>
						<span ref={headingRef}></span>
						<span
							ref={cursorRef}
							className="bg-yellow-300 ml-2 inline-block h-9 w-4 align-middle"
						></span>
					</h2>
					<div
						ref={bodyRef}
						className="text-yellow-300/80 max-w-3xl text-lg leading-relaxed"
					>
						{bodyParagraphs.map((paragraph, index) => (
							<span key={index} className={index > 0 ? "mt-4 block" : "block"}>
								{paragraph}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
});

// Add a display name for better debugging in React DevTools
AboutSection.displayName = "AboutSection";

export default AboutSection;