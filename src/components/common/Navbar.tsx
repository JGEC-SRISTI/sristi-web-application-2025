// src/components/navbar.tsx

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Calendar, Handshake, Home, Info, Mail, UserCheck, Users } from "lucide-react";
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
	{ name: "Events", path: "/events", icon: Calendar },
	// { name: "Teams", path: "/teams", icon: Users },
	{ name: "Organizing Team", path: "/organizing_team", icon: UserCheck },
	// { name: "Pricing", path: "/pricing", icon: Users },
	// { name: "Sponsers", path: "/sponsors", icon: Handshak
	{ name: "Contact", path: "/contact", icon: Mail },
	{ name: "Accommodation", path: "/accomodation", icon: Users },
] as const;

export type IconProps = React.HTMLAttributes<SVGElement>;

export function Navbar() {
	const pathname = usePathname();
	const { user } = useSession();
	env.ENV_STATE === "dev" && console.log(user);

	return (
		<>
			{/* Main Header */}
			<header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 fixed top-0 z-50 flex w-full items-center justify-center border-b shadow-sm backdrop-blur">
				<div className="container flex w-full max-w-6xl items-center space-x-4 px-4 sm:space-x-6 md:space-x-10 lg:space-x-12 lg:px-0">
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
										<NavigationMenuLink
											className={navigationMenuTriggerStyle()}
											active={pathname === item.path}
											href={item.path}
											aria-current={
												pathname === item.path ? "page" : undefined
											}
										>
											{item.name}
										</NavigationMenuLink>
									</NavigationMenuItem>
								))}
							</NavigationMenuList>
						</NavigationMenu>
					</div>

					<div className="flex items-center justify-end space-x-4">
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
