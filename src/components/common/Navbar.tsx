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
import {
	Calendar,
	CalendarIcon,
	Handshake,
	Home,
	HomeIcon,
	Info,
	Mail,
	MailIcon,
	Menu,
	Mountain,
	PencilIcon,
	Search,
	Settings,
	UserCheck,
	Users,
} from "lucide-react";
import RegisterButton from "../auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import Image from "next/image";
import { Dock, DockIcon } from "../ui/dock";
import { FaTeamspeak } from "react-icons/fa";

// The navigation items are defined as a constant array of objects.
const navItems = [
	{ name: "Home", path: "/", icon: Home },
	{ name: "About", path: "/about", icon: Info },
	{ name: "Events", path: "/events", icon: Calendar },
	{ name: "Teams", path: "/teams", icon: Users },
	{ name: "Organizing Team", path: "/organizing_team", icon: UserCheck },
	{ name: "Sponsers", path: "/sponsors", icon: Handshake },
	{ name: "Contact", path: "/contact", icon: Mail },
] as const;
export type IconProps = React.HTMLAttributes<SVGElement>;
const Icons = {
	calendar: (props: IconProps) => <CalendarIcon {...props} />,
	email: (props: IconProps) => <MailIcon {...props} />,
	linkedin: (props: IconProps) => (
		<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
			<title>LinkedIn</title>
			<path
				fill="currentColor"
				d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
			/>
		</svg>
	),
	x: (props: IconProps) => (
		<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
			<title>X</title>
			<path
				fill="currentColor"
				d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
			/>
		</svg>
	),
	youtube: (props: IconProps) => (
		<svg
			width="32px"
			height="32px"
			viewBox="0 0 32 32"
			fill="currentColor"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<title>youtube</title>
			<path d="M29.41,9.26a3.5,3.5,0,0,0-2.47-2.47C24.76,6.2,16,6.2,16,6.2s-8.76,0-10.94.59A3.5,3.5,0,0,0,2.59,9.26,36.13,36.13,0,0,0,2,16a36.13,36.13,0,0,0,.59,6.74,3.5,3.5,0,0,0,2.47,2.47C7.24,25.8,16,25.8,16,25.8s8.76,0,10.94-.59a3.5,3.5,0,0,0,2.47-2.47A36.13,36.13,0,0,0,30,16,36.13,36.13,0,0,0,29.41,9.26ZM13.2,20.2V11.8L20.47,16Z" />
		</svg>
	),
	github: (props: IconProps) => (
		<svg viewBox="0 0 438.549 438.549" {...props}>
			<path
				fill="currentColor"
				d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.28 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-22.559 13.988-29.41-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979-3.901-12.374-5.852-26.648-5.852-42.826 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.976-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979-6.191 7.521-13.901 13.85-23.131 18.986-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146 9.894 8.562 14.842 22.077 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049z"
			></path>
		</svg>
	),
};
const DATA = {
	navbar: [
		{ href: "#", icon: HomeIcon, label: "Home" },
		{ href: "#", icon: PencilIcon, label: "Blog" },
	],
	contact: {
		social: {
			GitHub: {
				name: "GitHub",
				url: "#",
				icon: Icons.github,
			},
			LinkedIn: {
				name: "LinkedIn",
				url: "#",
				icon: Icons.linkedin,
			},
			X: {
				name: "X",
				url: "#",
				icon: Icons.x,
			},
			email: {
				name: "Send Email",
				url: "#",
				icon: Icons.email,
			},
		},
	},
};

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

				<div className="md:hidden">
					<div className="flex flex-col items-center justify-center">
						<Dock direction="middle">
							{navItems.map((item, i) => (
								<DockIcon key={i}>
									<item.icon className="size-4" />
								</DockIcon>
							))}
						</Dock>
					</div>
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
