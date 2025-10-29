"use client";

import { useRef, useEffect, useState, forwardRef } from "react";
import Cubes from "../custom/Cubes";
import { BGPattern } from "../bg-pattern";
import Image from "next/image";

// --- A simple Typewriter hook with restart capability ---
const useTypewriter = (
	text: string,
	speed: number = 50,
	start: boolean = true,
	restartKey: number = 0
) => {
	const [displayedText, setDisplayedText] = useState("");
	const [isDone, setIsDone] = useState(false);

	useEffect(() => {
		// Reset whenever inputs change (including restartKey)
		setDisplayedText("");
		setIsDone(false);

		if (!start) return;

		let i = 0;
		const typing = setInterval(() => {
			if (i < text.length) {
				setDisplayedText(text.substring(0, i + 1));
				i++;
			} else {
				clearInterval(typing);
				setIsDone(true);
			}
		}, speed);

		return () => clearInterval(typing);
	}, [text, speed, start, restartKey]);

	return { displayedText, isDone };
};

// --- Updated Content ---
const headingText = "> Query: ABOUT US";
const bodyParagraph =
	"SRISTI has been at the pinnacle of Innovation in JGEC since its inception in 2010. Since then, we have seen hordes of enthusiastic minds, geeks & scholastic masters add to its glory every year.";

const listItems = [
	"<strong class='font-bold text-yellow-300'>13</strong> Years of Excellence in Tech & Innovation",
	"<strong class='font-bold text-yellow-300'>20+</strong> unique events with attractive prizes.",
	"Above <strong class='font-bold text-yellow-300'>₹2,00,000</strong> worth prizes & gifts.",
	"<strong class='font-bold text-yellow-300'>07</strong>, A Week-long of Workshops & Pre-events",
	"<strong class='font-bold text-yellow-300'>05</strong> Days of technological grandeur.",
	"<strong class='font-bold text-yellow-300'>15+</strong> partner colleges involved.",
];

const AboutSection = forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	const [isDesktop, setIsDesktop] = useState(false);
	const [showList, setShowList] = useState(false);
	const [cycle, setCycle] = useState(0); // increments to restart the animation loop

	// --- Typewriter Animations (now restart when `cycle` changes) ---
	const { displayedText: typedHeading, isDone: headingDone } = useTypewriter(
		headingText,
		50,
		true,
		cycle
	);
	const { displayedText: typedBody, isDone: bodyDone } = useTypewriter(
		bodyParagraph,
		25,
		headingDone, // Start body typing after heading is done
		cycle
	);

	useEffect(() => {
		if (!bodyDone) return;
		const showTimer = setTimeout(() => setShowList(true), 300);

		return () => {
			clearTimeout(showTimer);
		};
	}, [bodyDone]);

	// --- Screen Size Check ---
	useEffect(() => {
		const checkScreenSize = () => setIsDesktop(window.innerWidth > 1024);
		checkScreenSize();
		window.addEventListener("resize", checkScreenSize);
		return () => window.removeEventListener("resize", checkScreenSize);
	}, []);

	// --- Blinking Cursor Logic ---
	const showHeadingCursor = !headingDone;
	const showBodyCursor = headingDone && !bodyDone;

	return (
		<section
			ref={ref}
			id={id}
			className="relative flex w-full flex-shrink-0 flex-col items-center justify-center overflow-hidden px-4 py-12 font-[sharemono] text-white sm:py-20 md:h-screen md:min-h-[700px] lg:flex-row lg:px-8 [@media(min-width:375px)]:py-14 [@media(min-width:425px)]:py-16"
		>
			<Image
				src="/logo/college-logo.png"
				alt="JGEC Logo"
				width={96}
				height={96}
				className="absolute top-16 right-16 hidden h-24 w-24 opacity-80 lg:block"
			/>

			<div className="flex w-full max-w-6xl items-center justify-center">
				{isDesktop && <Cubes rippleColor="#05fd42" borderStyle="1px dashed #0f0" />}

				<div className="container mx-auto flex flex-col justify-center text-left lg:pl-8 xl:pl-12">
					<h2
						className="mb-3 text-xl font-bold tracking-wide uppercase sm:text-4xl md:text-5xl lg:text-8xl xl:text-9xl [@media(min-width:375px)]:text-2xl [@media(min-width:375px)]:tracking-widest [@media(min-width:425px)]:text-3xl"
						style={{ textShadow: "0 0 8px #F4EE65, 0 0 12px #F4EE65" }}
					>
						<span>{typedHeading}</span>
						<span
							className={`blinking-cursor ml-0.5 inline-block h-5 w-1.5 bg-yellow-300 align-middle sm:h-8 sm:w-3 md:h-10 md:w-3.5 lg:h-16 lg:w-6 xl:h-20 xl:w-7 [@media(min-width:375px)]:ml-1 [@media(min-width:375px)]:h-6 [@media(min-width:375px)]:w-2 ${
								showHeadingCursor ? "opacity-100" : "opacity-0"
							}`}
						></span>
					</h2>

					<div className="max-w-3xl text-xs leading-relaxed text-green-400/90 sm:text-lg md:text-xl lg:max-w-4xl lg:text-3xl xl:max-w-5xl xl:text-4xl [@media(min-width:375px)]:text-sm [@media(min-width:425px)]:text-base">
						<p>
							<span>{typedBody}</span>
							<span
								className={`blinking-cursor ml-0.5 inline-block h-3.5 w-1 bg-green-400 align-middle sm:h-5 sm:w-2.5 md:h-7 md:w-3 lg:h-11 lg:w-4 xl:h-14 xl:w-5 [@media(min-width:375px)]:ml-1 [@media(min-width:375px)]:h-4 [@media(min-width:375px)]:w-1.5 ${
									showBodyCursor ? "opacity-100" : "opacity-0"
								}`}
							></span>
						</p>

						<ul
							className={`mt-4 list-none space-y-1.5 text-[11px] transition-opacity duration-1000 sm:space-y-2.5 sm:text-base md:text-lg lg:space-y-3 lg:text-2xl xl:space-y-4 xl:text-3xl [@media(min-width:375px)]:space-y-2 [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm ${
								showList ? "opacity-100" : "opacity-0"
							}`}
						>
							{listItems.map((item, index) => (
								<li
									key={index}
									className="strong:font-bold strong:text-yellow-300 relative pl-4 before:absolute before:top-0 before:left-0 before:font-bold before:text-yellow-300 before:content-['>'] sm:pl-6 lg:pl-8 xl:pl-10 [@media(min-width:375px)]:pl-5"
									dangerouslySetInnerHTML={{ __html: item }}
								/>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
});

AboutSection.displayName = "AboutSection";

export default AboutSection;
