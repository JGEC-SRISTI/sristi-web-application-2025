"use client";

import { useRef, useEffect, useState, forwardRef } from "react";
import Cubes from "../custom/Cubes";
import { BGPattern } from "../bg-pattern";

const headingText = "> Query: About SRISTI";
const bodyParagraphs = [
	"SRISTI is the annual technical festival of Jalpaiguri Government Engineering College (JGEC), a prestigious institution known for its excellence in engineering education and research.",
	"Established in 1961, SRISTI serves as a platform for students to showcase their talents, exchange ideas, and collaborate on cutting-edge projects.",
	"The festival aims to inspire creativity and promote technical skills among aspiring engineers and technologists.",
];

// FIX: Wrap the component in `forwardRef`
// This allows the parent to pass a ref directly to the <section> inside this component.
const AboutSection = forwardRef<HTMLElement, {id: string}>(({id}, ref) => {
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

	return (
		// Apply the forwarded ref and id directly to the section
		<section
			ref={ref}
			id={id}
			// --- CRITICAL CHANGES HERE ---
			className="relative flex h-screen w-screen flex-shrink-0 flex-col items-center justify-center gap-4 overflow-hidden text-center font-[sharemono] text-white lg:flex-row lg:px-4 lg:py-20"
		>
			<BGPattern className="bg-background" variant="grid" mask="none" />
			<div className="flex w-full max-w-6xl items-center justify-center py-16 lg:px-0">
				{isDesktop && <Cubes rippleColor="#05fd42" borderStyle="1px dashed #0f0" />}
				<div className="container mx-auto flex flex-col items-center justify-center px-4 md:text-center text-left">
					<h2
						className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl"
						style={{ textShadow: "0 0 8px #F4EE65, 0 0 12px #F4EE65" }}
					>
						{/* You can set the text directly now */}
						<span ref={headingRef}>{headingText}</span>
						<span
							ref={cursorRef}
							className="blinking-cursor ml-2 inline-block h-9 w-4 bg-yellow-300 align-middle"
						></span>
					</h2>
					<div
						ref={bodyRef}
						className="max-w-3xl text-lg leading-relaxed text-yellow-300/80"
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
