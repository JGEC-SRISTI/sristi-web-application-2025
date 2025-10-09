"use client";

import RegisterButton from "@/components/auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import React from "react";
import Loading from "./loading";
import MatrixRainLetters from "@/components/common/MatrixRainLetters";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown from "@/components/custom/MatrixCountdown";
import AboutSection from "@/components/common/About";
import PixelBlast from "@/components/custom/PixelBlast";
import Events from "@/components/common/Events";

function Homepage() {
	const { user, loading } = useSession();
	if (loading) {
		return <Loading />;
	}
	console.log(user);
	return (
		<>
			{/* <MatrixRainLetters /> */}
			<div
				id="hero"
				className="relative flex h-screen w-full justify-center text-center text-white"
			>
				<div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div>
				<div className="flex w-full max-w-6xl flex-col items-center justify-center gap-8 px-4 py-10 lg:items-start lg:gap-16 lg:px-0">
					<div className="flex flex-col lg:items-start">
						<h1 className="text-center font-[neo] text-6xl font-bold tracking-wider text-lime-300 md:text-8xl lg:text-left">
							<DecryptedText speed={100} maxIterations={20} text="SRISTI" />
							<span className="font-[sourcecode] text-5xl font-semibold text-white">
								<DecryptedText speed={100} maxIterations={20} text="2k25" />
							</span>
						</h1>
						<h1 className="font-[sourcecode] md:text-3xl">
							<DecryptedText
								speed={100}
								maxIterations={20}
								text="Jalpaiguri Government Engineering College"
							/>
						</h1>
					</div>
					<div className="flex w-full flex-col items-center justify-end gap-4 lg:items-end lg:gap-6">
						<MatrixCountdown />
					</div>
				</div>
			</div>
			<AboutSection />
			<section
				id="events"
				className="relative flex w-full items-center justify-center overflow-hidden px-4 py-20 text-center font-[sharemono] text-white"
			>
				<div className="z-10 container mx-auto flex max-w-6xl flex-col items-center justify-center px-4 text-center">
					<h2 className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl">
						Upcoming Events
					</h2>
					<div className="text-lg leading-relaxed">
						<p>Stay tuned for our exciting events happening soon!</p>
					</div>
				</div>
			</section>
			<Events />
		</>
	);
}

export default Homepage;
