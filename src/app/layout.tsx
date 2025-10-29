import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import classNames from "classnames";
import { Providers } from "@/components/common/Providers";
import { ToastProvider } from "@/components/ui/toast-1";
import MatrixRainLetters from "@/components/common/MatrixRainLetters";
import Footer from "@/components/common/Footer";

export const metadata: Metadata = {
	title: "SRISTI | The Techfest of JGEC",
	description:
		"SRISTI is the annual tech festival of JGEC showcasing innovation, workshops, and competitions.",
};

export default function RootLayout({ children }: { children: Readonly<React.ReactNode> }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" className="dark h-full w-full">
			<head>
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes"
				/>
				<link rel="icon" href="/logo/sristi-logo.png" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
				<link
					href="https://fonts.googleapis.com/css2?family=Doto:wght,ROND@800,100&family=Grenze+Gotisch:wght@100..900&family=Metal+Mania&family=Noto+Sans+JP:wght@600&family=Rubik+Glitch&family=Rubik+Pixels&family=Saira+Stencil+One&display=swap"
					rel="stylesheet"
				/>
			</head>

			<body
				id="root"
				className={classNames(
					"inset-0 m-0 grid min-h-screen w-full max-w-[100vw] grid-cols-1 grid-rows-[auto_1fr_auto] overflow-x-hidden p-0"
				)}
			>
				<Providers>
					<ToastProvider>
						<MatrixRainLetters />
						<Navbar />
						<main className="relative min-h-[87vh] w-full overflow-x-hidden">
							{children}
						</main>
						<Footer />
					</ToastProvider>
				</Providers>
			</body>
		</html>
	);
}
