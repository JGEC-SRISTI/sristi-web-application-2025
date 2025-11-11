"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Progress } from "@/components/ui/progress"; // Adjust import path if needed
// import { MatrixBackground } from "@/components/events/MatrixBackground";
import MatrixRainLetters from "@/components/common/MatrixRainLetters";

const katakana =
	"アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン";
const latin = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const smallLatin = "abcdefghijklmnopqrstuvwxyz";
const nums = "0123456789";
const alphabet = latin + smallLatin + nums;

const MatrixRain = React.memo(() => <MatrixRainLetters alphabet={alphabet} />);
MatrixRain.displayName = "MatrixRain";

const Loading = () => {
	// const canvasRef = useRef<HTMLCanvasElement>(null);
	const [progress, setProgress] = useState(13);
	const [loadingText, setLoadingText] = useState("Initializing System...");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Effect to simulate loading progress - FASTER timing
	useEffect(() => {
		const texts = [
			"Connecting to the Matrix...",
			"Compiling Kernels...",
			"Waking up...",
			"System Ready.",
		];
		let textIndex = 0;

		const timer = setTimeout(() => {
			setProgress(66);
			setLoadingText(texts[textIndex++]);
			const interval = setInterval(() => {
				setLoadingText(texts[textIndex++]);
				if (textIndex === texts.length) {
					setProgress(100);
					clearInterval(interval);
				}
			}, 800); // Reduced from 1500ms to 800ms
		}, 300); // Reduced from 500ms to 300ms
		return () => clearTimeout(timer);
	}, []);

	const loaderContent = (
		<div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black">
			<MatrixRain />
			<div className="glass-card relative flex max-w-md flex-col items-center space-y-8 rounded-none border-2 border-[#00FF41] bg-[#0D0D0D]/80 p-10 py-16 font-mono text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
				<h1 className="animate-pulse-fast font-[sharemono] text-xl tracking-widest text-green-500 md:text-3xl">
					{loadingText}
				</h1>
				<Progress value={progress} className="w-[60vw] max-w-sm" />
			</div>
		</div>
	);

	// Only render portal on client-side after mount
	if (!mounted) {
		return (
			<div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black">
				<MatrixRain />
				<div className="glass-card relative flex max-w-md flex-col items-center space-y-8 rounded-none border-2 border-[#00FF41] bg-[#0D0D0D]/80 p-10 py-16 font-mono text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm">
					<h1 className="animate-pulse-fast font-[sharemono] text-xl tracking-widest text-green-500 md:text-3xl">
						{loadingText}
					</h1>
					<Progress value={progress} className="w-[60vw] max-w-sm" />
				</div>
			</div>
		);
	}

	return createPortal(loaderContent, document.body);
};

export default Loading;
