"use client";

import React, { useState, useRef, useCallback } from "react";
import { useSession } from "@/contexts/SessionContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

// GSAP for animation
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { TextPlugin } from "gsap/TextPlugin";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from "@/components/ui/dialog";

// Lucide Icons
import { Binary, LogIn, X } from "lucide-react";

// Assets
import GoogleLogo from "@/icons/google-logo.png";
import { env } from "@/constatnts/env";

// Register GSAP plugins
gsap.registerPlugin(TextPlugin);

// --- Memoized Sub-components for Performance ---

const GoogleLogoIcon = React.memo(() => (
	<Image src={GoogleLogo} alt="Google Logo" width={20} height={20} className="mr-3" priority />
));
GoogleLogoIcon.displayName = "GoogleLogoIcon";

// --- Main Component ---

const RegisterButton = () => {
	const { signIn } = useSession();
	const [open, setOpen] = useState(false);
	const modalRef = useRef<HTMLDivElement>(null);

	// --- GSAP Animation Hook ---
	useGSAP(
		() => {
			if (open) {
				// Animate modal entrance
				gsap.from(modalRef.current, {
					duration: 0.5,
					opacity: 0,
					y: -50,
					scale: 0.95,
					ease: "power3.out",
				});

				// Animate title with a "typing" effect
				gsap.fromTo(
					".matrix-title",
					{ text: { value: "" } },
					{
						duration: 2,
						text: { value: `${env.BASE_URL} requires system access...` },
						ease: "none",
					}
				);
			}
		},
		{ scope: modalRef, dependencies: [open] }
	);

	// --- Event Handlers with Animation ---

	const handleSignIn = useCallback(async () => {
		try {
			await handleClose(); // Await the close animation before proceeding
			await signIn();
			// OAuth will handle the redirect from here
		} catch (error) {
			env.ENV_STATE === "dev" && console.error("Sign in failed:", error);
			setOpen(true); // Re-open modal on error
		}
	}, [signIn]);

	const handleClose = useCallback(() => {
		return new Promise<void>((resolve) => {
			gsap.to(modalRef.current, {
				duration: 0.3,
				opacity: 0,
				y: 50,
				scale: 0.95,
				ease: "power3.in",
				onComplete: () => {
					setOpen(false);
					resolve();
				},
			});
		});
	}, []);

	const onOpenChange = (isOpen: boolean) => {
		if (!isOpen) {
			handleClose();
		} else {
			setOpen(true);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
				className="group relative h-9 rounded-none border-[#00FF41] bg-transparent px-3 font-[sharemono] text-sm text-[#00FF41] transition-all duration-300 hover:scale-105 hover:bg-[#00FF41]/10 hover:text-white hover:shadow-[0_0_15px_rgba(0,255,65,0.6)] sm:h-10 sm:px-4 sm:text-base md:h-11 md:px-5 md:text-lg"
			>
				<Binary className="mr-1.5 h-4 w-4 animate-pulse sm:mr-2 sm:h-5 sm:w-5" />
				<span className="hidden sm:inline">Register</span>
				<span className="sm:hidden">Join</span>
				
				{/* Glow effect on hover */}
				<span className="absolute inset-0 -z-10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 bg-[#00FF41]/20"></span>
			</Button>

			<DialogContent
				ref={modalRef}
				className="rounded-none border-2 border-[#00FF41] bg-[#0D0D0D]/80 font-mono text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm"
				onInteractOutside={(e) => e.preventDefault()} // Prevent closing on outside click
			>
				<DialogHeader>
					<DialogTitle className="matrix-title h-8 text-2xl text-[#00FF41]"></DialogTitle>
					<DialogDescription className="pt-2 text-gray-400">
						Identity verification required. Authenticate via secure channel.
					</DialogDescription>
				</DialogHeader>

				<div className="grid gap-4 py-4">
					<Button
						onClick={handleSignIn}
						className="group bg-background text-foreground relative h-12 w-full overflow-hidden rounded-none border border-[#008F11] transition-all duration-300 hover:border-[#00FF41] hover:text-[#008F11] hover:shadow-[0_0_15px_rgba(0,255,65,0.6)]"
					>
						{/* Scan line effect on hover */}
						<span className="absolute top-0 left-0 h-[2px] w-full -translate-x-full transform bg-[#00FF41] transition-transform duration-500 group-hover:translate-x-0"></span>

						<div className="flex items-center justify-center">
							<GoogleLogoIcon />
							<span className="md:text-lg">Authenticate with Google</span>
						</div>
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default RegisterButton;
