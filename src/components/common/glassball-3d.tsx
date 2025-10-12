"use client";

import dynamic from "next/dynamic";
import Loader from "@/app/loading";
import React, { memo } from "react";
import { createPortal } from "react-dom";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
	ssr: true,
	loading: Loader,
});

const GlassBall = () => {
	React.useEffect(() => {
		const timer = setInterval(() => {
			const canvasElements = document.getElementsByTagName("canvas");
			if (canvasElements.length > 0) {
				canvasElements[1].style.height = "110%";
			}
		}, 1000);
		setTimeout(() => clearInterval(timer), 60000);
		return () => clearInterval(timer);
	}, []);

	return (
		<Spline
			scene="https://prod.spline.design/aWaQTTjAXXO-7-oe/scene.splinecode"
			onSplineMouseHover={(e) => console.log(e)}
			className="absolute -top-[25%] right-0 hidden h-fit min-h-[150%] scale-60 md:block"
		/>
	);
};

export default memo(GlassBall);
