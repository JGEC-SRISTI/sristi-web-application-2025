"use client";

import React, { memo, use, useMemo } from "react";
import { ClassNameValue } from "tailwind-merge";

interface RotatingBorderProps {
	children: React.ReactNode;
	width?: number;
	colour?: ClassNameValue;
}

// Pre-compute static container class

const RotatingBorder = memo<RotatingBorderProps>(
	({ children, width = 2, colour = "bg-gray-600" }) => {
		const CONTAINER_CLASS = useMemo(
			() => `relative inline-block overflow-hidden rounded-md border-gray-300  w-fit h-fit  `,
			[]
		);

		// Memoize rotating element classes only when dependencies change
		const rotatingElementClasses = useMemo(
			() =>
				`absolute inset-0 ${colour} -z-1 h-[calc(100%-theme(spacing.5))] w-[calc(110%)] top-[calc(theme(spacing.5)/2)] -left-[calc(10%/2)] animate-[spin_5s_linear_infinite]`,
			[colour]
		);

		return (
			<div className={CONTAINER_CLASS} style={{ padding: width }}>
				<div className={rotatingElementClasses}></div>
				{children}
			</div>
		);
	}
);

RotatingBorder.displayName = "RotatingBorder";

export default RotatingBorder;
