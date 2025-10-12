"use client";

import { useEffect, memo } from "react";

const CanvasResizer = memo(() => {
	useEffect(() => {
		// This code will only run on the client side
		const timer = setTimeout(() => {
			const canvasElements = document.getElementsByTagName("canvas");
			if (canvasElements.length > 0) {
				canvasElements[0].style.height = "120%";
			}
		}, 1000); // Delay to ensure canvas is rendered

		return () => clearTimeout(timer);
	}, []);

	return null; // This component doesn't render anything
});

CanvasResizer.displayName = "CanvasResizer";

export default CanvasResizer;
