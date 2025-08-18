"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
	const navItems: { name: string; path: string }[] = [
		{ name: "Home", path: "/" },
		{ name: "About", path: "/about" },
		{ name: "Events", path: "/events" },
		{ name: "Contact", path: "/contact" },
	];

	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenuBarIcon = () => {
		setIsMenuOpen((prev) => !prev);
	};

	return (
		<nav className="sticky top-0 z-50 bg-white shadow-md">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
				{/* Logo */}
				<Link href="/" className="text-2xl font-bold text-blue-600">
					SRISTI
				</Link>

				{/* Desktop Nav Links */}
				<ul className="hidden space-x-6 md:flex">
					{navItems.map((item, index) => (
						<li key={index}>
							<Link
								href={item.path}
								className="text-gray-700 transition hover:text-blue-600"
							>
								{item.name}
							</Link>
						</li>
					))}
				</ul>

				{/* Mobile Menu Button */}
				<button
					className="rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none md:hidden"
					onClick={toggleMenuBarIcon}
				>
					{isMenuOpen ? <X size={28} /> : <Menu size={28} />}
				</button>
			</div>

			{/* Mobile Nav Menu */}
			{isMenuOpen && (
				<div className="bg-white shadow-lg md:hidden">
					<ul className="flex flex-col space-y-4 px-6 py-4">
						{navItems.map((nav, index) => (
							<li key={index}>
								<Link
									href={nav.path}
									className="block text-gray-700 transition hover:text-blue-600"
									onClick={() => setIsMenuOpen(false)} // closes menu after click
								>
									{nav.name}
								</Link>
							</li>
						))}
					</ul>
				</div>
			)}
		</nav>
	);
};

export default Navbar;
