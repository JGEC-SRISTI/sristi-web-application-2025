"use client";
import dynamic from "next/dynamic";
import Loader from "@/app/loading";
import React, { memo } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
	// ssr: false,
	loading: Loader,
});

const DataTransferBackground = () => {
	React.useEffect(() => {
		const timer = setInterval(() => {
			const canvasElements = document.getElementsByTagName("canvas");
			if (canvasElements.length > 0) {
				canvasElements[0].style.height = "110%";
			}
		}, 1000);
		setTimeout(() => clearInterval(timer), 60000);
		return () => clearInterval(timer);
	}, []);

	return (
		<>
			<Spline
				scene={"/3d/scene-demo.splinecode"}
				className="fixed top-0 left-0 -z-20 h-dvh w-full overflow-hidden"
			/>
		</>
	);
};

export default memo(DataTransferBackground);
