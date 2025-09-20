import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "../Components/index";
import Background from "@/components/background/background";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "SRISTI | The Techfest of JGEC",
	description:
		"SRISTI is the annual tech festival of JGEC showcasing innovation, workshops, and competitions.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="min-h-screen grid-cols-1 scroll-smooth">
			<body
				className={`${geistSans.variable} ${geistMono.variable} bg-gradient-to-br from-gray-900 via-black to-gray-950 antialiased`}
			>
				<Background>
					<Navbar />
					{children}
					<Footer />
				</Background>
			</body>
		</html>
	);
}
