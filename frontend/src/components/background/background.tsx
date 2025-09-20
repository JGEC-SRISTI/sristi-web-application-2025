"use client";

import { motion } from "framer-motion";
import classNames from "classnames";
import React, { memo, useState, useEffect } from "react";

const Loader: React.FunctionComponent = () => (
	<div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60">
		<div className="h-16 w-16 animate-spin rounded-full border-4 border-green-400 border-t-transparent border-b-transparent"></div>
	</div>
);

interface BackgroundProps {
	children: React.ReactNode;
	className?: string;
}

const Background: React.FunctionComponent<BackgroundProps> = ({ children, className }) => {
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	const [dimensions, setDimensions] = useState({ rows: 10, cols: 10 });
	const [loading, setLoading] = useState(true);
	
	const Cell = memo(({ row, col }: { row: number; col: number }) => {
		const [glowIntensity, setGlowIntensity] = useState(0);

		useEffect(() => {
			// Calculate cell position based on grid layout instead of getBoundingClientRect
			const cellSize = 80; // px
			const gap = 4; // px (gap-1)
			
			const cellCenterX = col * (cellSize + gap) + cellSize / 2;
			const cellCenterY = row * (cellSize + gap) + cellSize / 2;
			
			const distance = Math.sqrt(
				Math.pow(mousePosition.x - cellCenterX, 2) + 
				Math.pow(mousePosition.y - cellCenterY, 2)
			);
			
			const maxDistance = 150; // pixels
			const intensity = Math.max(0, 1 - distance / maxDistance);
			setGlowIntensity(intensity);
		}, [mousePosition, row, col]);

		return (
			<motion.div
				className="aspect-square h-[80px] bg-white/10 pointer-events-none"
				style={{
					boxShadow: glowIntensity > 0 
						? `0 0 ${64 * glowIntensity}px ${2 * glowIntensity}px rgba(0, 255, 65, ${glowIntensity * 0.8}), 0 0 ${32 * glowIntensity}px ${2 * glowIntensity}px rgba(0, 255, 65, ${glowIntensity * 0.4})`
						: 'none'
				}}
				transition={{
					boxShadow: { duration: 0.1, ease: "easeOut" }
				}}
			/>
		);
	});

	const [Columns, setColumns] = useState<React.ComponentType<{ rowIndex: number }>>(() => () => <></>);
	const [Rows, setRows] = useState<React.ComponentType>(() => () => <></>);

	// Mouse position tracking with throttling
	useEffect(() => {
		let animationFrame: number;
		
		const handleMouseMove = (e: MouseEvent) => {
			cancelAnimationFrame(animationFrame);
			animationFrame = requestAnimationFrame(() => {
				setMousePosition({ x: e.clientX, y: e.clientY });
			});
		};

		window.addEventListener('mousemove', handleMouseMove);
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			cancelAnimationFrame(animationFrame);
		};
	}, []);

	useEffect(() => {
		let timer: NodeJS.Timeout;

		function updateGrid() {
			clearTimeout(timer);
			timer = setTimeout(() => {
				if (typeof window !== "undefined") {
					const minBoxSize = 80; // px, minimum size for a box
					const gap = 4; // px, adjust if your gap-2 is different
					const cols = Math.ceil((window.innerWidth + gap) / (minBoxSize + gap));
					const rows = Math.ceil((window.innerHeight + gap) / (minBoxSize + gap));
					setDimensions({ rows: Math.max(rows, 1), cols: Math.max(cols, 1) });
				}
			}, 100);
		}
		updateGrid();
		window.addEventListener("resize", updateGrid);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("resize", updateGrid);
		};
	}, []);

	useEffect(() => {
		setLoading(true);
		const ColumnsComponent = memo(({ rowIndex }: { rowIndex: number }) => (
			<div
				className="grid gap-x-1"
				style={{ gridTemplateColumns: `repeat(${dimensions.cols}, 1fr)` }}
			>
				{Array.from({ length: dimensions.cols }).map((_, colIdx) => (
					<Cell key={`${rowIndex}-${colIdx}`} row={rowIndex} col={colIdx} />
				))}
			</div>
		));
		setColumns(() => ColumnsComponent);
		setTimeout(() => {
			setLoading(false);
		}, 300);
	}, [dimensions.cols]);

	useEffect(() => {
		setLoading(true);
		const RowsComponent = memo(() => (
			<div
				className="grid gap-y-1"
				style={{ gridTemplateRows: `repeat(${dimensions.rows}, 1fr)` }}
			>
				{Array.from({ length: dimensions.rows }).map((_, rowIdx) => (
					<Columns key={`${rowIdx}`} rowIndex={rowIdx} />
				))}
			</div>
		));
		setRows(() => RowsComponent);
		setTimeout(() => {
			setLoading(false);
		}, 300);
	}, [dimensions.rows, Columns]);

	return (
		<div className={classNames("fixed inset-0 -z-10 h-full w-full", className)}>
			{loading && <Loader />}
			<div
				className="fixed grid h-screen max-h-screen w-screen gap-y-1 pointer-events-none"
				style={{ gridTemplateRows: `repeat(${dimensions.rows}, 1fr)` }}
			>
				<Rows />
			</div>
			<div className="relative z-20 w-full min-h-screen">{children}</div>
		</div>
	);
};

export default Background;
