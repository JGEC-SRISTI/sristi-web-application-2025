"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import useGetLocation from "@/hooks/useCheckLocation";
import SristiLogo from "@/icons/sristi-logo.png";
import Image from "next/image";
import Glassball3d from "./glassball-3d";

// Re-using the same navigation items from your Navbar for consistency
const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Teams", path: "/teams" },
  { name: "Contact", path: "/contact" },
] as const;

// A small, reusable component for social media icons
const SocialIcon = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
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
      className="bg-background relative hidden overflow-hidden border-t border-green-900/30 font-[sourcecode] text-green-400 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.5)_0px,rgba(0,0,0,0.5)_1px,transparent_1px,transparent_2px)] md:block"
    >
      <div className="relative z-10 container mx-auto max-w-7xl px-4 py-6 lg:px-0">
        {/* Bottom Copyright Notice & Socials */}
        <div className="border-t border-green-900/50 pt-8 text-sm opacity-70 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright Info (Left) */}
          <div className="text-center md:text-left">
            <p>
              &copy; {currentYear} SRISTI. All rights reserved. Kernel Version
              2.0.25
            </p>
            <p>
              TRANSMISSION ENDED...<span className="animate-pulse">_</span>
            </p>
          </div>

          {/* Social Icons (Right) */}
          <div className="flex gap-6">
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
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;