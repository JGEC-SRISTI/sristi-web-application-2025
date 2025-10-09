"use client";
import dynamic from "next/dynamic";
import Loader from "@/app/loading";
import React, { memo, useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
	ssr: false,
	loading: Loader,
});

const GlassBall = () => {
	const splineRef = useRef<any>(null);
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

	useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			const x = (event.clientX / window.innerWidth) * 2 - 1;
			const y = -(event.clientY / window.innerHeight) * 2 + 1;
			setMousePosition({ x, y });
			
			// Apply mouse interaction to Spline scene
			if (splineRef.current) {
				const splineApp = splineRef.current;
				// Try to find and rotate the glass ball object
				const glassball = splineApp.findObjectByName('Sphere') || 
								 splineApp.findObjectByName('Glass') || 
								 splineApp.findObjectByName('Ball') ||
								 splineApp.scene?.children[0]; // fallback to first object
				
				if (glassball) {
					glassball.rotation.x = y * 0.5;
					glassball.rotation.y = x * 0.5;
				}
			}
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	const onLoad = (spline: any) => {
		splineRef.current = spline;
	};

	return createPortal(
		<div className="pointer-events-none fixed bottom-0 left-0 z-50 h-fit w-fit scale-60">
			<Spline 
				scene="/3d/scene-glassball.splinecode" 
				onLoad={onLoad}
			/>
		</div>,
		document.body
	);
};

export default memo(GlassBall);
