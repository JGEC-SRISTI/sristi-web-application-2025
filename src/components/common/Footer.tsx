// components/MatrixFooter.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-400 transition-all duration-300 hover:text-white hover:[filter:drop-shadow(0_0_6px_#ffffff)]"
    >
        {children}
    </a>
);

 const Footer: React.FC = () => {
    const pathname = usePathname();
    const currentYear = new Date().getFullYear();

    return (
        <footer
            // Main container: black bg, mono font, green text, and a scanline effect
            className="relative overflow-hidden border-t border-green-900/50 bg-black font-mono text-green-400
                       before:pointer-events-none before:absolute before:inset-0 before:z-0
                       before:bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.5)_0px,rgba(0,0,0,0.5)_1px,transparent_1px,transparent_2px)]"
        >
            <div className="container relative z-10 mx-auto px-6 py-12">
                <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3 md:text-left">
                    
                    {/* Section 1: Logo and Brand */}
                    <div>
                        <h3 className="text-2xl font-bold text-white [text-shadow:0_0_8px_#34d399,0_0_12px_#34d399]">
                            SRISTI
                        </h3>
                        <p className="mt-2 text-sm opacity-60">
                            {'//'} System Status: ONLINE
                            <br />
                            {'//'} Location: Berhampore, WB
                        </p>
                    </div>

                    {/* Section 2: Navigation Links */}
                    <div>
                        <h4 className="font-bold tracking-widest text-white">SYSTEM.LINKS</h4>
                        <ul className="mt-4 space-y-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.path;
                                return (
                                    <li key={item.path}>
                                        <Link
                                            href={item.path}
                                            className={`transition-colors duration-300 hover:text-white hover:underline ${
                                                isActive ? "text-white [text-shadow:0_0_5px_#ffffff]" : "text-green-400/80"
                                            }`}
                                        >
                                           <span className="mr-2 opacity-50">&gt;</span>{item.name}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Section 3: Social Connect */}
                    <div>
                        <h4 className="font-bold tracking-widest text-white">CONNECT.MATRIX</h4>
                        <p className="mt-2 text-sm opacity-60">
                            Follow the signal.
                        </p>
                        <div className="mt-4 flex justify-center gap-6 md:justify-start">
                           <SocialIcon href="https://github.com">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                           </SocialIcon>
                           <SocialIcon href="https://x.com">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                           </SocialIcon>
                           <SocialIcon href="https://linkedin.com">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                           </SocialIcon>
                        </div>
                    </div>

                </div>

                {/* Bottom Copyright Notice */}
                <div className="mt-12 border-t border-green-900/50 pt-8 text-center text-sm opacity-70">
                    <p>&copy; {currentYear} SRISTI. All rights reserved. Kernel Version 2.0.25</p>
                    <p>TRANSMISSION ENDED...<span className="animate-pulse">_</span></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;