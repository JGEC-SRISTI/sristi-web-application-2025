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
import { Calendar, Handshake, Home, Info, Mail, UserCheck, Users } from "lucide-react";
import RegisterButton from "../auth/register-button";
import { useSession } from "@/contexts/SessionContext";
import Image from "next/image";
import { Dock, DockIcon } from "../ui/dock";
import { FaTeamspeak } from "react-icons/fa";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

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

export function Navbar() {
	const pathname = usePathname();
	const { user, signOut } = useSession();

	return (
		<>
			{/* Main Header */}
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

					{/* Mobile Logo (simplified) */}
					<div className="flex items-center gap-2 md:hidden">
						<div className="flex items-center justify-center rounded-full object-cover">
							<Image
								src="/logo/sristi-logo.png"
								alt="Logo"
								className="h-full w-full"
								width={60}
								height={30}
							/>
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

					{/* Auth buttons */}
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

			{/* Mobile Dock - Fixed at bottom */}
			<div className="fixed right-0 bottom-4 left-0 z-50 flex justify-center md:hidden">
				<TooltipProvider>
					<Dock direction="middle">
						{navItems.map((item, i) => (
							<DockIcon key={i}>
								<Tooltip>
									<TooltipTrigger asChild>
										<Link href={item.path}>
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
