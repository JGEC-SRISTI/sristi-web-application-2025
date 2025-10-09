"use client";
// import Spline from "@splinetool/react-spline/next";
import dynamic from "next/dynamic";
import CanvasResizer from "./CanvasResizer";
import Loader from "@/app/loading";
import { memo } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
	ssr: false,
	loading: () => <Loader />,
});

function DataTransferBackground() {
	return (
		<div className="fixed top-0 left-0 -z-20 h-dvh w-dvw overflow-hidden">
			<Spline scene="https://prod.spline.design/yGsp9UsS-QON0wz0/scene.splinecode" />
			<CanvasResizer />
		</div>
	);
}

const Background = memo(() => <DataTransferBackground />);

export default Background;
