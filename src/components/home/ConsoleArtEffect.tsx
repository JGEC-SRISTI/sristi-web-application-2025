"use client";

import { useEffect } from "react";

const ConsoleArtEffect = () => {
    useEffect(() => {
        console.log(
			"%c                                                                               ",
			"background: #000; color:#000; padding: 5px 0"
		);
		// --- ASCII ART FOR SRISTI 2K25 ---
		const green = "\x1b[32m";
		const orange = "\x1b[38;5;208m";
		const reset = "\x1b[0m";
		const sristiArt = `
███████╗ ██████╗  ██╗ ███████╗ ████████╗ ██╗
██╔════╝ ██╔══██╗ ██║ ██╔════╝ ╚══██╔══╝ ██║
███████╗ ██████╔╝ ██║ ███████╗    ██║    ██║
╚════██║ ██╔══██╗ ██║ ╚════██║    ██║    ██║
███████║ ██║  ██║ ██║ ███████║    ██║    ██║
╚══════╝ ╚═╝  ╚═╝ ╚═╝ ╚══════╝    ╚═╝    ╚═╝`;
		const _2k25Art = `
 ██████╗  ██╗  ██╗  ██████╗  ███████╗
██╔═══██╗ ██║ ██╔╝ ██╔═══██╗ ██╔════╝
╚════██╔╝ █████╔╝  ╚════██╔╝ ██████╗
 █████╔╝  ██╔═██╗   █████╔╝  ╚════██╗
██╔═══╝   ██║  ██╗ ██╔═══╝   ██████╔╝
████████╗ ╚═╝  ╚═╝ ████████╗ ╚═════╝ `;
		console.log(green + sristiArt + reset);
		console.log(orange + _2k25Art + reset);
		console.log("%c [SYSTEM] Initializing ...", "color: #00ff00; font-family: monospace;");
		console.log("%c [JP] ウ エ ル カ ム", "color: #00cc00; font-family: monospace;");
		console.log("%c [DEC] 84 79", "color: #00cc00; font-family: monospace;");
		console.log(
			"%c [BIN] 01010011 01010010 01001001 01010011 01010100 01001001",
			"color: #00cc00; font-family: monospace;"
		);
		console.log(
			"%c [STATUS] System Online | Event Active | Matrix Connected",
			"color: #00ff00; font-family: monospace;"
		);
		console.log(
			"%c [ALERT] Choose your path: Red pill or Blue pill?",
			"color: #ffff00; font-family: monospace;"
		);
		console.log(
			"%c     							UTF-8                    		                                                  ",
			"background: #000; color:#000; padding: 5px 0"
		);
    }, []);

    return null;
};

export default ConsoleArtEffect;