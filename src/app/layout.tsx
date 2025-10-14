import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
// import { Footer } from "@/components/common/Footer";
import classNames from "classnames";
import { SessionProvider } from "@/contexts/SessionContext";
import { UserProvider } from "@/contexts/UserContext";
import { Providers } from "@/components/common/Providers";
import { Footer7 } from "@/components/common/minimal-footer";
import Logo from "@/icons/google-logo.png";
import Image from "next/image";
// import { FacebookIcon, TwitterIcon } from "lucide-react";
import { ToastProvider } from "@/components/ui/toast-1";
import MatrixRainLetters from "@/components/common/MatrixRainLetters";
import Background from "@/components/common/bg-data-transfer";
import Footer from "@/components/common/Footer";
import Glassball3d from "@/components/common/glassball-3d";

// const geistSans = Geist({
// 	variable: "--font-geist-sans",
// 	subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
// 	variable: "--font-geist-mono",
// 	subsets: ["latin"],
// });

export const metadata: Metadata = {
	title: "SRISTI | The Techfest of JGEC",
	description:
		"SRISTI is the annual tech festival of JGEC showcasing innovation, workshops, and competitions.",
};

export default function RootLayout({ children }: { children: Readonly<React.ReactNode> }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" className="dark h-full w-full">
			<head>
				<link rel="icon" href="/logo/sristi-logo.png" />
			</head>
			<body
				id="root"
				className={classNames(
					// `${geistSans.variable} ${geistMono.variable}`,
					// `bg-gradient-to-br from-gray-900 via-black to-gray-950 antialiased`,
					"inset-0 m-0 grid min-h-screen grid-cols-1 grid-rows-[auto_1fr_auto] overflow-x-hidden p-0"
				)}
			>
				<Providers>
					<ToastProvider>
						{/* <Background /> */}
						<MatrixRainLetters />
						<Navbar />
						<main className="h-full w-full">{children}</main>
						<Footer />
					</ToastProvider>
				</Providers>
			</body>
		</html>
	);
}
