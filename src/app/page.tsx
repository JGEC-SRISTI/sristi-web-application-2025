"use client";

import { useSession } from "@/contexts/SessionContext";
import React, { useEffect } from "react";
import Loading from "./loading";
import { db } from "@/constatnts/db-details";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown from "@/components/custom/MatrixCountdown";
import AboutSection from "@/components/common/About";
import Events from "@/components/common/Events";
import { useSafeUser } from "@/contexts/UserContext";

function Homepage() {
	const { user, loading } = useSession();
	if (loading) {
		return <Loading />;
	}
	useEffect(() => {
		console.log(
			"%c                                                                               ",
			"background: #000; color:#000; padding: 5px 0"
		);
		console.log(
			"%c  S R I S T I   T E C H   E V E N T  ",
			"background: #00ff00; color: #000; font-size: 18px; font-weight: bold; padding: 10px; font-family: monospace;"
		);
		console.log(
			"%c                                                                                ",
			"background: #000; color:#000; padding: 5px 0"
		);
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
			"%c                         UTF-8                                                  ",
			"background: #000; color:#000; padding: 5px 0"
		);
	}, []);

	return (
		<>
			<div
				id="hero"
				className="relative flex h-screen w-full justify-center text-center text-white"
			>
				<div className="to-background absolute top-0 left-0 -z-1 h-full w-full bg-gradient-to-b from-transparent"></div>
				<div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div>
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
			<Events />
		</>
	);
}

export default Homepage;
