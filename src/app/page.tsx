"use client";

import RegisterButton from "@/components/auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import React, { memo } from "react";
import Loading from "./loading";
import MatrixRainLetters from "@/components/common/MatrixRainLetters";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown from "@/components/custom/MatrixCountdown";
import AboutSection from "@/components/common/About";
import PixelBlast from "@/components/custom/PixelBlast";
import Events from "@/components/common/Events";
import MagicBento from "@/components/custom/MagicBento";
import { motion, AnimatePresence } from "framer-motion";

const Text = memo(({ text }: { text: string }) => (
	<DecryptedText speed={100} maxIterations={20} text={text} />
));

function Homepage() {
	const { user, loading } = useSession();
	if (loading) {
		return <Loading />;
	}
	console.log(user);
	console.log(db.tables.EVENT_BROCHURE);
	return (
		<>
			{/* <MatrixRainLetters /> */}
			<div
				id="hero"
				className="relative flex h-screen w-full justify-center text-center text-white"
			>
				<div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div>
				<div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div>
				<div className="flex w-full max-w-6xl flex-col items-center justify-center gap-8 px-4 py-10 lg:items-start lg:gap-16 lg:px-0">
					<motion.div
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
						}}
					>
						<h1 className="text-center font-[neo] text-6xl font-bold tracking-wider text-lime-300 md:text-8xl lg:text-left">
							<Text text="SRISTI" />
							<span className="font-[sourcecode] text-5xl font-semibold text-white">
								<Text text="2k25" />
							</span>
						</h1>
						<h1 className="font-[sourcecode] md:text-3xl">
							<Text text="Jalpaiguri Government Engineering College" />
						</h1>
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
