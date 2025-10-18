"use client";

import { useSession } from "@/contexts/SessionContext";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Loading from "./loading";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown from "@/components/custom/MatrixCountdown";
import AboutSection from "@/components/common/About";
import Events from "@/components/common/Events";
import MagicBento from "@/components/custom/MagicBento";
import { motion, AnimatePresence } from "framer-motion";
import Glassball3d from "@/components/common/glassball-3d";
import MatrixButton from "@/components/custom/MtxButton";
import { Button } from "@/components/ui/button";
import MatrixCountdown2 from "@/components/custom/MatrixCountdown2";
import VerticalNav from "@/components/common/VerticalNav";
import { useSafeUser } from "@/contexts/UserContext";
import RegisterButton from "@/components/auth/register-button";

const Text = React.memo(({ text }: { text: string }) => (
	<DecryptedText speed={100} maxIterations={20} text={text} />
));
Text.displayName = "Text";

export type SectionId = "hero" | "theme" | "gallery" | "about" | "events" | "contact";

export const SECTIONS: { id: SectionId; title: string }[] = [
	{ id: "hero", title: "Transmission" },
	{ id: "about", title: "About" },
	{ id: "theme", title: "Theme Reveal" },
	{ id: "gallery", title: "Gallery" },
	{ id: "events", title: "Workshops" },
	{ id: "contact", title: "Get In Touch" },
];

function Homepage() {
	const { user: AuthenticatedUser, signIn, loading } = useSession();
	const { user: SafeUser } = useSafeUser();
	useEffect(() => {
		// ! DO NOT HIDE IT IN PROD
		console.log(
			"%c                                                                               ",
			"background: #000; color:#000; padding: 5px 0"
		);
		// --- ASCII ART FOR SRISTI 2K25 ---

		// Color codes for the terminal
		const green = "\x1b[32m";
		const orange = "\x1b[38;5;208m"; // A true orange for modern terminals
		const reset = "\x1b[0m"; // Resets the color back to default

		// The ASCII art for "SRISTI"
		const sristiArt = `
███████╗ ██████╗  ██╗ ███████╗ ████████╗ ██╗
██╔════╝ ██╔══██╗ ██║ ██╔════╝ ╚══██╔══╝ ██║
███████╗ ██████╔╝ ██║ ███████╗    ██║    ██║
╚════██║ ██╔══██╗ ██║ ╚════██║    ██║    ██║
███████║ ██║  ██║ ██║ ███████║    ██║    ██║
╚══════╝ ╚═╝  ╚═╝ ╚═╝ ╚══════╝    ╚═╝    ╚═╝`;

		// The ASCII art for "2K25"
		const _2k25Art = `
 ██████╗  ██╗  ██╗  ██████╗  ███████╗
██╔═══██╗ ██║ ██╔╝ ██╔═══██╗ ██╔════╝
╚════██╔╝ █████╔╝  ╚════██╔╝ ██████╗
 █████╔╝  ██╔═██╗   █████╔╝  ╚════██╗
██╔═══╝   ██║  ██╗ ██╔═══╝   ██████╔╝
████████╗ ╚═╝  ╚═╝ ████████╗ ╚═════╝ `;

		// Print the colored art to the console
		console.log(green + sristiArt + reset);
		console.log(orange + _2k25Art + reset);
		// console.log(
		// 	"%c                                                                                ",
		// 	"background: #000; color:#000; padding: 5px 0"
		// );
		console.log("%c [SYSTEM] Initializing ...", "color: #00ff00; font-family: monospace;");
		console.log("%c [JP] ウ エ ル カ ム", "color: #00cc00; font-family: monospace;");
		console.log("%c [DEC] 84 79", "color: #00cc00; font-family: monospace;");
		console.log(
			"%c [BIN] 01010011 01010010 01001001 01010011 01010100 01001001",
			"color: #00cc00; font-family: monospace;"
		);
		// console.log("%c [DECODE] S R I S T I", "color: #00ff00; font-family: monospace;");
		console.log(
			"%c [STATUS] System Online | Event Active | Matrix Connected",
			"color: #00ff00; font-family: monospace;"
		);
		// console.log(
		// 	"%c [ACCESS] Welcome to the SRISTI Mainframe",
		// 	"color: #00ff00; font-family: monospace; font-weight: bold;"
		// );
		console.log(
			"%c [ALERT] Choose your path: Red pill or Blue pill?",
			"color: #ffff00; font-family: monospace;"
		);
		console.log(
			"%c     							UTF-8                    		                                                  ",
			"background: #000; color:#000; padding: 5px 0"
		);
	}, []);

	const [activeSection, setActiveSection] = useState<SectionId>("hero");

	// Create refs for each section using a map for cleaner access
	const sectionRefs = {
		hero: useRef<HTMLElement | null>(null),
		theme: useRef<HTMLElement | null>(null),
		gallery: useRef<HTMLElement | null>(null),
		about: useRef<HTMLElement | null>(null),
		events: useRef<HTMLElement | null>(null),
		contact: useRef<HTMLElement | null>(null),
	};

	// Function to handle smooth scrolling
	const scrollToSection = (sectionId: SectionId) => {
		sectionRefs[sectionId].current?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});
	};

	// Effect to set up the Intersection Observer
	useEffect(() => {
		const observerOptions: IntersectionObserverInit = {
			root: null, // relative to the viewport
			rootMargin: "0px",
			threshold: 0.6, // Fire when 60% of the section is visible
		};

		const observerCallback: IntersectionObserverCallback = (entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setActiveSection(entry.target.id as SectionId);
				}
			});
		};

		const observer = new IntersectionObserver(observerCallback, observerOptions);

		Object.values(sectionRefs).forEach((ref) => {
			if (ref.current) {
				observer.observe(ref.current);
			}
		});

		// Cleanup function
		return () => {
			Object.values(sectionRefs).forEach((ref) => {
				if (ref.current) {
					// eslint-disable-next-line react-hooks/exhaustive-deps
					observer.unobserve(ref.current);
				}
			});
		};
	}, []); // Empty dependency array ensures this runs only once
	const callRegister = useCallback(async () => {
		try {
			await signIn();
		} catch (error) {
			console.error("Sign in failed:", error);
		}
	}, [signIn]);
	if (loading) {
		return <Loading />;
	}
	return (
		<div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-x-hidden">
			<VerticalNav activeSection={activeSection} onNavClick={scrollToSection} />
			<section
				id="hero"
<<<<<<< HEAD
				ref={sectionRefs.hero}
				className="relative flex h-dvh w-dvw justify-center text-center text-white"
			>
				{/* Background Layers */}
				{/* <div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div> */}
				<div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div>
				{/*clip-path div*/}
				<div className="absolute top-0 left-0 -z-1 h-full w-full">
					<div
						style={{
							clipPath:
								"polygon(42% 75%, 47% 91%, 100% 91%, 100% 100%, 0 100%, 0 75%)",
=======
				className="relative flex h-full w-dvw justify-center text-center text-white"
			>
				{/* <div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div>
				<div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div> */}
				<div className="flex w-full max-w-6xl flex-col items-center justify-center gap-8 px-4 py-10 lg:items-start lg:gap-16 lg:px-0">
					{/* <motion.div
						className="flex flex-col lg:items-start"
						initial={{
							opacity: 0,
							x: -20,
						}}
						animate={{
							x: 0,
							opacity: 1,
						}}
						transition={{
							duration: 2,
>>>>>>> 2e6712d (accomodation page)
						}}
						className="relative h-full w-full bg-green-600"
					>
						<div
							style={{
								clipPath:
									"polygon(41% 75%, 46% 91%, 100% 91%, 100% 100%, 0 100%, 0 75%)",
							}}
							className="bg-background absolute top-[1px] right-0 bottom-0 left-[0px] h-full w-full"
						>
							<div className="absolute bottom-3 left-10 space-y-6 text-left font-[bbh] text-3xl tracking-wider text-lime-400">
								<h1>North Bengal&apos;s</h1>
								<h1>Biggest Techno-management Fest</h1>
							</div>
						</div>
					</div>
				</div>
				{/* Counter */}
				<div className="absolute top-[75%] left-[47%] flex h-[16%] w-1/2 items-center justify-center gap-3">
					<div className="text-left font-[sourcecode]">
						<h1>Transmission Incoming</h1>
						<h1>Event Horizon 26 NOV</h1>
					</div>
					<MatrixCountdown2 />
				</div>
				{/* Main Content */}
				<div className="flex w-full max-w-6xl flex-col items-center justify-center px-4 lg:items-start lg:px-0">
					<div className="flex flex-col space-y-2 lg:items-start">
						<h1 className="text-left font-[sourcecode] md:text-3xl">
							<Text text="Jalpaiguri Government Engineering College" />
						</h1>
						<h1 className="font-[bbh] text-zinc-300/75 md:text-3xl">
							<Text text="Presents" />
						</h1>
						<h1 className="text-center font-[neo] text-5xl font-bold tracking-wider text-lime-300 md:text-8xl lg:text-left">
							<Text text="SRISTI" />
							<span className="font-[bbh] text-5xl font-semibold text-white">
								<Text text="2k25" />
							</span>
						</h1>
<<<<<<< HEAD
						{(!AuthenticatedUser || !SafeUser) && (
							<Button
								onClick={callRegister}
								variant="outline"
								size={"lg"}
								className="cursor-pointer border-green-400 font-[sourcecode] text-lg text-green-300 hover:bg-green-400/20"
							>
								Register Now
							</Button>
						)}
					</div>
					{/* <div className="flex w-full flex-col items-center justify-end gap-4 lg:items-end">
						<MatrixCountdown />
					</div> */}
				</div>
			</section>
			<section className="h-full w-full" id="about" ref={sectionRefs.about}>
				<AboutSection />
			</section>
			<Events />
		</div>
=======
						<h1 className="font-[sourcecode] md:text-3xl">
							<Text text="Jalpaiguri Government Engineering College" />
						</h1>
					</motion.div> */}
					<div className="grid w-full place-items-center lg:gap-6">
						<MatrixCountdown />
					</div>
					{/* <Glassball3d /> */}
				</div>
			</div>
			{/* <AboutSection />
			<Events /> */}
		</>
>>>>>>> 2e6712d (accomodation page)
	);
}

export default Homepage;
