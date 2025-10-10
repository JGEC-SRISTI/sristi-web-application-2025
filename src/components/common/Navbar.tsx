// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Menu, X } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const navItems = [
// 	{ name: "Home", path: "/" },
// 	{ name: "About", path: "/about" },
// 	{ name: "Events", path: "/events" },
// 	{ name: "Teams", path: "/teams" },
// 	{ name: "Contact", path: "/contact" },
// ] as const;

// const Navbar: React.FC = () => {
// 	const [isMenuOpen, setIsMenuOpen] = useState(false);
// 	const pathname = usePathname();

// 	const toggleMenu = () => setIsMenuOpen((prev) => !prev);

// 	return (
// 		<nav className="sticky top-0 z-50 max-h-20 bg-slate-900/80 shadow-lg backdrop-blur-md">
// 			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
// 				{/* Logo */}
// 				<Link
// 					href="/"
// 					className="text-2xl font-extrabold tracking-tight text-amber-400 transition hover:text-amber-300"
// 				>
// 					SRISTI
// 				</Link>

// 				{/* Desktop Nav */}
// 				<ul className="hidden items-center gap-8 md:flex">
// 					{navItems.map((item) => {
// 						const isActive = pathname === item.path;
// 						return (
// 							<li key={item.path}>
// 								<Link
// 									href={item.path}
// 									className={`relative font-medium transition-colors duration-300 ${
// 										isActive
// 											? "text-blue-400"
// 											: "text-slate-200 hover:text-blue-300"
// 									}`}
// 								>
// 									{item.name}
// 									{/* underline indicator for active link */}
// 									{isActive && (
// 										<motion.span
// 											layoutId="active-underline"
// 											className="absolute -bottom-1 left-0 h-[2px] w-full bg-blue-500"
// 										/>
// 									)}
// 								</Link>
// 							</li>
// 						);
// 					})}
// 				</ul>

// 				{/* Mobile menu toggle */}
// 				<button
// 					onClick={toggleMenu}
// 					aria-label="Toggle menu"
// 					className="rounded p-2 text-slate-200 transition hover:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none md:hidden"
// 				>
// 					{isMenuOpen ? <X size={28} /> : <Menu size={28} />}
// 				</button>
// 			</div>

// 			{/* Mobile Menu */}
// 			<AnimatePresence>
// 				{isMenuOpen && (
// 					<motion.div
// 						initial={{ height: 0, opacity: 0 }}
// 						animate={{ height: "auto", opacity: 1 }}
// 						exit={{ height: 0, opacity: 0 }}
// 						className="overflow-hidden bg-slate-900/95 shadow-md md:hidden"
// 					>
// 						<ul className="flex flex-col gap-4 px-6 py-4">
// 							{navItems.map((item) => {
// 								const isActive = pathname === item.path;
// 								return (
// 									<li key={item.path}>
// 										<Link
// 											href={item.path}
// 											onClick={() => setIsMenuOpen(false)}
// 											className={`block rounded px-2 py-1 font-medium transition ${
// 												isActive
// 													? "text-blue-400"
// 													: "text-slate-200 hover:bg-slate-800 hover:text-blue-300"
// 											}`}
// 										>
// 											{item.name}
// 										</Link>
// 									</li>
// 								);
// 							})}
// 						</ul>
// 					</motion.div>
// 				)}
// 			</AnimatePresence>
// 		</nav>
// 	);
// };

// export { Navbar };

// src/components/navbar.tsx

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Mountain } from "lucide-react";
import RegisterButton from "../auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import Image from "next/image";

// The navigation items are defined as a constant array of objects.
const navItems = [
	{ name: "Home", path: "/" },
	{ name: "About", path: "/about" },
	{ name: "Events", path: "/events" },
	{ name: "Teams", path: "/teams" },
	{ name: "Organizing Team", path: "/organizing_team" },
	{ name: "Sponsers", path: "/sponsors" },
	{ name: "Contact", path: "/contact" },
] as const;

export function Navbar() {
	const pathname = usePathname();
	const { user, signOut } = useSession();

	return (
		<header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 flex w-full items-center justify-center border-b shadow-sm backdrop-blur">
			<div className="container flex w-full max-w-6xl items-center space-x-4 sm:space-x-6 md:space-x-10 lg:space-x-12">
				{/* Logo and site name */}
				<div className="hidden items-center gap-4 md:flex">
					<div className="flex items-center justify-center rounded-full object-cover">
						<Image
							src="/logo/college-logo3.png"
							alt="Logo"
							className="h-full w-full"
							width={40}
							height={60}
						/>
					</div>
					<div className="flex items-center justify-center rounded-full object-cover">
						<Image
							src="/logo/sristi-logo.png"
							alt="Logo"
							className="h-full w-full"
							width={80}
							height={40}
						/>
					</div>
				</div>

				{/* Mobile Menu (Hamburger) */}
				<div className="md:hidden">
					<Sheet>
						<SheetTrigger asChild>
							<Button variant="ghost" size="icon">
								<Menu className="h-5 w-5" />
								<span className="sr-only">Toggle Menu</span>
							</Button>
						</SheetTrigger>
						<SheetContent side="left">
							<div className="grid gap-4 py-4">
								<Link href="/" className="mb-4 flex items-center space-x-2">
									<Mountain className="h-6 w-6" />
									<span className="font-bold">ACME Inc</span>
								</Link>
								{navItems.map((item) => (
									<Link
										key={item.path}
										href={item.path}
										className={cn(
											"text-muted-foreground hover:text-foreground block rounded-md border-2 border-green-500 px-3 py-2",
											pathname === item.path &&
												"bg-accent text-accent-foreground"
										)}
									>
										{item.name}
									</Link>
								))}
							</div>
						</SheetContent>
					</Sheet>
				</div>

				{/* Desktop Navigation Menu */}
				<div className="flex flex-1 justify-center md:justify-start">
					<NavigationMenu className="hidden md:flex">
						<NavigationMenuList>
							{navItems.map((item) => (
								<NavigationMenuItem key={item.path}>
									<Link href={item.path} legacyBehavior passHref>
										<NavigationMenuLink
											className={navigationMenuTriggerStyle()}
											active={pathname === item.path}
										>
											{item.name}
										</NavigationMenuLink>
									</Link>
								</NavigationMenuItem>
							))}
						</NavigationMenuList>
					</NavigationMenu>
				</div>

				{/* Optional: Add a button or other items to the right */}
				<div className="flex items-center justify-end space-x-4">
					{!user ? (
						<RegisterButton />
					) : (
						<div className="button-borders">
							<button onClick={signOut} className="primary-button">
								{" "}
								logout
							</button>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
