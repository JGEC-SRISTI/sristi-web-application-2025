// src/components/navbar.tsx

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
	Calendar,
	Handshake,
	Home,
	Info,
	Mail,
	UserCheck,
	Users,
	Sparkles,
	Hotel,
} from "lucide-react";
import RegisterButton from "../auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import Image from "next/image";
import { Dock, DockIcon } from "../ui/dock";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { ProfileButton } from "./ProfileMenu";
import path from "path";
import { env } from "@/constatnts/env";

const navItems = [
	{ name: "Home", path: "/", icon: Home },
	// { name: "About", path: "/about", icon: Info },
	{ name: "Events", path: "/events", icon: Sparkles },
	// { name: "Teams", path: "/teams", icon: Users },
	{ name: "Organizing Team", path: "/organizing_team", icon: Users },
	// { name: "Pricing", path: "/pricing", icon: Users },
	// { name: "Sponsers", path: "/sponsors", icon: Handshak
	{ name: "Contact", path: "/contact", icon: Mail },
	{ name: "Accommodation", path: "/accomodation", icon: Hotel },
] as const;

export type IconProps = React.HTMLAttributes<SVGElement>;

export function Navbar() {
	const router = useRouter();
	const pathname = usePathname();
	const { user } = useSession();
	const [path, setPath] = React.useState("Home");
	const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);
	env.ENV_STATE === "dev" && console.log(user);
	const handleTransfer = (targetPath: string, e: React.MouseEvent) => {
		if (pathname === targetPath) {
			e.preventDefault(); // stop Next.js link navigation
			return;
		}
	};
	return (
		<>
			{/* Main Header */}
			<header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 fixed top-0 z-50 flex w-full items-center justify-center border-b shadow-sm backdrop-blur-sm transition-all duration-300">
				<div className="container flex w-full max-w-7xl items-center justify-between px-4 py-2 md:py-2.5 lg:px-6">
					{/* Logo Section - Left */}
					<div className="flex items-center gap-3 md:gap-4">
						{/* Desktop Logos */}
						<div className="hidden items-center gap-3 md:flex">
							<div className="flex items-center justify-center rounded-full object-cover transition-transform duration-300 hover:scale-110">
								<Image
									src="/logo/college-logo3.png"
									alt="Logo"
									className="h-full w-full"
									width={40}
									height={60}
									onClick={() => router.replace("jgec.ac.in")}
								/>
							</div>
							<div className="flex items-center justify-center rounded-full object-cover transition-transform duration-300 hover:scale-110">
								<Image
									src="/logo/sristi-logo.png"
									alt="Logo"
									className="h-full w-full"
									width={80}
									height={40}
								/>
							</div>
						</div>

						{/* Mobile Logo */}
						<div className="flex items-center gap-2 md:hidden">
							<div className="flex items-center justify-center rounded-full object-cover transition-transform duration-300 active:scale-95">
								<Image
									src="/logo/sristi-logo.png"
									alt="Logo"
									className="h-full w-full"
									width={60}
									height={30}
								/>
							</div>
						</div>
					</div>

					{/* Navigation Menu - Center (Desktop only) */}
					<div className="hidden flex-1 items-center justify-center md:flex">
						<NavigationMenu>
							<NavigationMenuList className="gap-1">
								{navItems.map((item, idx) => (
									<NavigationMenuItem
										key={item.path}
										onMouseEnter={() => setHoveredItem(item.path)}
										onMouseLeave={() => setHoveredItem(null)}
									>
										<NavigationMenuLink
											href={item.path}
											onClick={(e) => handleTransfer(item.path, e)}
											className={`${navigationMenuTriggerStyle()} relative overflow-hidden transition-all duration-300 ${
												pathname === item.path ? "text-green-400" : ""
											}`}
											active={pathname === path}
											aria-current={pathname === path ? "page" : undefined}
										>
											<span className="relative z-10">{item.name}</span>

											{/* Animated underline — expands only on this link's hover */}
											<span
												className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 bg-[#00FF41] transition-all duration-500 ease-out ${
													hoveredItem === item.path ? "w-[85%]" : "w-0"
												}`}
											/>
										</NavigationMenuLink>
									</NavigationMenuItem>
								))}
							</NavigationMenuList>
						</NavigationMenu>
					</div>

					{/* Register/Profile Button - Right */}
					<div className="flex items-center justify-end">
						{!user ? <RegisterButton /> : <ProfileButton />}
					</div>
				</div>
			</header>

			{/* Mobile Dock - Fixed at bottom */}
			<div className="fixed right-0 bottom-4 left-0 z-50 flex justify-center md:hidden">
				<TooltipProvider>
					<Dock className="border-green-400" direction="middle" disableMagnification>
						{navItems.map((item, i) => (
							<DockIcon className="text-green-400" key={i}>
								<Tooltip>
									<TooltipTrigger asChild>
										<Link
											href={item.path}
											onClick={(e) => handleTransfer(item.path, e)}
											className={`${pathname === item.path ? "scale-110 text-white" : ""}`}
										>
											<item.icon className="size-5" />
										</Link>
									</TooltipTrigger>
									<TooltipContent>
										<p>{item.name}</p>
									</TooltipContent>
								</Tooltip>
							</DockIcon>
						))}
					</Dock>
				</TooltipProvider>
			</div>
		</>
	);
}
