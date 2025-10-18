// components/MatrixFooter.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import useGetLocation from "@/hooks/useCheckLocation";
import SristiLogo from "@/icons/sristi-logo.png";
import Image from "next/image";

// Re-using the same navigation items from your Navbar for consistency
const navItems = [
	{ name: "Home", path: "/" },
	{ name: "About", path: "/about" },
	{ name: "Events", path: "/events" },
	{ name: "Teams", path: "/teams" },
	{ name: "Contact", path: "/contact" },
] as const;

// A small, reusable component for social media icons
const SocialIcon = ({ href, children }: { href: string; children: React.ReactNode }) => (
	<Link
		href={href}
		target="_blank"
		rel="noopener noreferrer"
		className="text-green-400 transition-all duration-300 hover:text-white hover:[filter:drop-shadow(0_0_6px_#ffffff)]"
	>
		{children}
	</Link>
);

const Footer: React.FC = () => {
	const pathname = usePathname();
	const currentYear = new Date().getFullYear();
	// const { location } = useGetLocation();
	return (
		<footer
			// Main container: black bg, mono font, green text, and a scanline effect
<<<<<<< HEAD
			className="bg-background relative overflow-hidden border-t border-green-900/30 font-[sourcecode] text-green-400 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.5)_0px,rgba(0,0,0,0.5)_1px,transparent_1px,transparent_2px)]"
=======
			className="relative overflow-hidden border-green-900/30 bg-gradient-to-t from-black/90 via-black to-transparent font-[sourcecode] text-green-400 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.5)_0px,rgba(0,0,0,0.5)_1px,transparent_1px,transparent_2px)]"
>>>>>>> 2e6712d (accomodation page)
		>
			<div className="justify-betweenpx-4 relative z-10 container mx-auto grid max-w-7xl py-2 lg:px-0">
				<div className="grid grid-cols-1 gap-12 text-left md:grid-cols-2">
					{/* Section 1: Logo and Brand */}
					<div className="grid items-center justify-items-center">
						<div className="grid justify-items-center">
							{/* <h3 className="text-2xl font-bold text-white [text-shadow:0_0_8px_#34d399,0_0_12px_#34d399]">
							SRISTI
							</h3> */}
							<Image
								src={SristiLogo}
								priority
								alt="Sristi Logo"
								className="drop-shadow-xl drop-shadow-green-800"
								height={100}
							/>
							<p className="mt-2 text-sm opacity-60">
								{"//"} System Status: ONLINE
								<br />
								{/* {"//"} {!location ? `Location: Loading...` : `Location: ${location}`} */}
								{"//"} Location: Jalpaiguri, WB
							</p>
						</div>
					</div>

					{/* Section 2: Navigation Links */}
					{/* <div>
						<h4 className="font-bold tracking-widest text-white">SYSTEM.LINKS</h4>
						<ul className="mt-4 space-y-2">
							{navItems.map((item) => {
								const isActive = pathname === item.path;
								return (
									<li key={item.path}>
										<Link
											href={item.path}
											className={`transition-colors duration-300 hover:text-white hover:underline ${
												isActive
													? "text-white [text-shadow:0_0_5px_#ffffff]"
													: "text-green-400/80"
											}`}
										>
											<span className="mr-2 opacity-50">&gt;</span>
											{item.name}
										</Link>
									</li>
								);
							})}
						</ul>
					</div> */}

					{/* Section 3: Social Connect */}
					<div className="grid grid-cols-1 items-end justify-items-center align-middle">
						<div className="">
							<h4 className="font-bold tracking-widest text-white">CONNECT.MATRIX</h4>
							<p className="mt-2 text-sm opacity-60">Follow the signal.</p>
							<p className="text-sm opacity-60">
								Contact Us :{" "}
								<a
									className="text-green-400 hover:underline"
									href="mailto:sristi@jgec.ac.in"
								>
<<<<<<< HEAD
									<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
									<rect x="2" y="9" width="4" height="12"></rect>
									<circle cx="4" cy="4" r="2"></circle>
								</svg>
							</SocialIcon>
							<SocialIcon href="https://wa.me/">
								<FaWhatsapp size={24} />
							</SocialIcon>
							<SocialIcon href="https://instagram.com">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
									<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
									<line x1="17.5" y1="6.5" x2="17.5" y2="6.5"></line>
								</svg>
							</SocialIcon>
							<SocialIcon href="https://discord.com">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M9 3q-2.5.5-5 2q-3 5-3 12q2 2.5 6 4q1-1.5 1.5-3.5M7 17q5 2 10 0m-1.5.5q.5 2 1.5 3.5q4-1.5 6-4q0-7-3-12q-2.5-1.5-5-2l-1 2q-2-.5-4 0L9 3" />
									<circle cx="8" cy="12" r="1" />
									<circle cx="16" cy="12" r="1" />
								</svg>
							</SocialIcon>
=======
									sristi@jgec.ac.in
								</a>
							</p>
							<div className="mt-4 flex gap-6 md:justify-start">
								<SocialIcon href="https://linkedin.com">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
										<rect x="2" y="9" width="4" height="12"></rect>
										<circle cx="4" cy="4" r="2"></circle>
									</svg>
								</SocialIcon>
								<SocialIcon href="https://wa.me/">
									<FaWhatsapp size={24} />
								</SocialIcon>
								<SocialIcon href="https://instagram.com">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<rect
											x="2"
											y="2"
											width="20"
											height="20"
											rx="5"
											ry="5"
										></rect>
										<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
										<line x1="17.5" y1="6.5" x2="17.5" y2="6.5"></line>
									</svg>
								</SocialIcon>
								<SocialIcon href="https://discord.com">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<path d="M17.472 4.382A13.227 13.227 0 0 0 12 3.5c-1.89 0-3.68.37-5.472 1.382C3.07 6.07 2 8.13 2 10.5c0 4.5 4.5 8.5 10 8.5s10-4 10-8.5c0-2.37-1.07-4.43-2.528-6.118z"></path>
										<circle cx="9" cy="10" r="1"></circle>
										<circle cx="15" cy="10" r="1"></circle>
									</svg>
								</SocialIcon>
							</div>
>>>>>>> 2e6712d (accomodation page)
						</div>
					</div>
				</div>

				{/* Bottom Copyright Notice */}
				<div className="mt-12 border-t border-green-900/50 pt-2 text-center text-sm opacity-70">
					<p>&copy; {currentYear} SRISTI. All rights reserved. Kernel Version 2.0.25</p>
					<p>
						TRANSMISSION ENDED...<span className="animate-pulse">_</span>
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
