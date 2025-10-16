"use client";

import { useSession } from "@/contexts/SessionContext";
import React, { useEffect } from "react";
import Loading from "./loading";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown from "@/components/custom/MatrixCountdown";
import AboutSection from "@/components/common/About";
import Events from "@/components/common/Events";
import MagicBento from "@/components/custom/MagicBento";
import { motion, AnimatePresence } from "framer-motion";
import Glassball3d from "@/components/common/glassball-3d";
import MatrixButton  from "@/components/custom/MtxButton";
import { Button } from "@/components/ui/button";

const Text = React.memo(({ text }: { text: string }) => (
	<DecryptedText speed={100} maxIterations={20} text={text} />
));
Text.displayName = "Text";

function Homepage() {
	const { loading } = useSession();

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

	if (loading) {
		return <Loading />;
	}
	return (
		<>
			<div
				id="hero"
				className="relative flex h-dvh w-dvw justify-center text-center text-white"
			>
				<div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div>
				<div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div>
				<div className="flex w-full max-w-5xl flex-col items-center justify-center gap-8 px-4 py-10 lg:items-start lg:gap-16 lg:px-0">
					<motion.div
						className="flex flex-col lg:items-start space-y-3"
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
						}}
					>
						<h1 className="text-center font-[neo] text-5xl font-bold tracking-wider text-lime-300 md:text-8xl lg:text-left">
							<Text text="SRISTI" />
							<span className="font-[sourcecode] text-5xl font-semibold text-white">
								<Text text="2k25" />
							</span>
						</h1>
						<h1 className="font-[sourcecode] md:text-3xl">
							<Text text="Jalpaiguri Government Engineering College" />
						</h1>
						<Button variant="outline" size={"lg"} className="border-green-400 font-[sourcecode] text-green-300 hover:bg-green-400/20 text-lg">Register Now</Button>
					</motion.div>
					<div className="flex w-full flex-col items-center justify-end gap-4 lg:items-end lg:gap-6">
						<MatrixCountdown />
					</div>
				</div>
			</div>
			<AboutSection />
			<Events />
		</>
	);
}

export default Homepage;
