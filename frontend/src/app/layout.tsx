import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "../components/index";
import classNames from "classnames";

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
		<html lang="en">
			<body
				className={classNames(
					`${geistSans.variable} ${geistMono.variable} bg-gradient-to-br from-gray-900 via-black to-gray-950 antialiased`,
					"grid h-[100dvh] grid-rows-[auto,1fr,auto]"
				)}
			>
				<Navbar />
				<main>{children}</main>
				<Footer />
			</body>
		</html>
	);
}
