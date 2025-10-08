"use client";

import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
	return (
		<footer className="mt-10 w-full bg-background py-6 text-gray-300">
			<div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 md:flex-row">
				{/* Left side - Brand */}
				<p className="text-sm">
					&copy; {new Date().getFullYear()} SRISTI. All rights reserved.
				</p>

				{/* Right side - Nav links */}
				<div className="mt-4 flex space-x-6 md:mt-0">
					<Link href="/about" className="transition hover:text-white">
						About
					</Link>
					<Link href="/services" className="transition hover:text-white">
						Services
					</Link>
					<Link href="/contact" className="transition hover:text-white">
						Contact
					</Link>
				</div>
			</div>
		</footer>
	);
};

export { Footer };
