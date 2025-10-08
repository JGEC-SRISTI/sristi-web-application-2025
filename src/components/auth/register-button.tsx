import { useSession } from "@/contexts/SessionContext";
import classNames from "classnames";
import { Loader, X } from "lucide-react";
import React, { useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RotatingBorder from "../ui/rotating-border";
import GoogleLogo from "@/icons/google-logo.png";
import Image from "next/image";
import { env } from "@/constatnts/env";
import { useRouter } from "next/navigation";

// Pre-compute static values outside component to avoid recreation
const STATIC_CLASSES = {
	backdrop: classNames(
		"fixed top-0 z-[999]",
		"h-full w-dvw",
		"bg-white/10 backdrop-blur-lg",
		"grid items-center justify-center"
	),
	closeButton: classNames("absolute top-4 right-4", "h-8 w-8", "text-white", "cursor-pointer"),
	modal: classNames(
		"bg-black/50",
		"h-96 w-md p-5 pb-10",
		"rounded-md md:rounded-xl",
		"grid grid-rows-[1fr_auto_auto] gap-2",
		"place-items-center"
	),
	registerButton:
		"relative grid grid-cols-[auto_1fr] place-items-center gap-2 rounded-md border-4 border-transparent bg-black px-4 py-2 text-white transition hover:scale-[1.02] hover:border-white/10 hover:shadow-lg",
	googleIcon: "mr-2 inline h-5 w-5",
	logoContainer: "grid h-24 w-24 place-items-center rounded-full bg-white",
	title: "p-4 text-2xl font-bold text-white",
} as const;

// Pre-compute animation variants as constants
const ANIMATION_VARIANTS = {
	backdrop: {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: 0.3 },
	},
	modal: {
		initial: { opacity: 0, scale: 0.8 },
		animate: { opacity: 1, scale: 1 },
		exit: { opacity: 0, scale: 0.8 },
		transition: { duration: 0.3 },
	},
} as const;

// Memoized modal title to prevent recalculation
const ModalTitle = memo(() => (
	<h2 className={STATIC_CLASSES.title}>{env.BASE_URL} Wants to Verify Your Email</h2>
));
ModalTitle.displayName = "ModalTitle";

// Memoized Google logo component
const GoogleLogoIcon = memo(({ className }: { className?: string }) => (
	<Image
		src={GoogleLogo}
		alt="Google Logo"
		className={className}
		priority // Preload critical image
		loading="eager"
		width={20}
		height={20}
	/>
));
GoogleLogoIcon.displayName = "GoogleLogoIcon";

// Memoized register button to prevent unnecessary re-renders
const BasicRegisterButton = memo(({ onClick }: { onClick: () => void }) => (
	<RotatingBorder colour="bg-green-400">
		<button className={STATIC_CLASSES.registerButton} type="button" onClick={onClick}>
			Register Now
		</button>
	</RotatingBorder>
));
BasicRegisterButton.displayName = "BasicRegisterButton";

// Memoized modal content
const ModalContent = memo(
	({ onClose, onSignIn }: { onClose: () => void; onSignIn: () => void }) => (
		<motion.div
			className={STATIC_CLASSES.backdrop}
			{...ANIMATION_VARIANTS.backdrop}
			onClick={onClose}
		>
			<X className={STATIC_CLASSES.closeButton} onClick={onClose} />
			<motion.div
				className={STATIC_CLASSES.modal}
				{...ANIMATION_VARIANTS.modal}
				onClick={(e) => e.stopPropagation()}
			>
				<div className={STATIC_CLASSES.logoContainer}>
					<GoogleLogoIcon />
				</div>
				<div>
					<ModalTitle />
				</div>
				<RotatingBorder colour="bg-green-400">
					<button
						className={STATIC_CLASSES.registerButton}
						type="button"
						onClick={onSignIn}
					>
						<GoogleLogoIcon className={STATIC_CLASSES.googleIcon} />
						Continue with Google
					</button>
				</RotatingBorder>
			</motion.div>
		</motion.div>
	)
);
ModalContent.displayName = "ModalContent";

const RegisterButton = () => {
	const router = useRouter();
	const [isOpen, setIsOpen] = React.useState(false);
	const { signIn, loading } = useSession();

	// Memoize event handlers with stable references
	const handleOpen = useCallback(() => setIsOpen(true), []);
	const handleClose = useCallback(() => setIsOpen(false), []);
	const handleSignIn = useCallback(async () => {
		try {
			setIsOpen(false); // Close modal before sign in
			await signIn();
			// Note: OAuth will redirect to callback page, which should then redirect to register
			console.log("Sign in initiated - OAuth will handle redirect");
		} catch (error) {
			console.error("Sign in failed:", error);
			// Modal stays open to show error state if needed
			setIsOpen(true);
		}
	}, [signIn]);

	if (loading) return <Loader />;

	return (
		<>
			<BasicRegisterButton onClick={handleOpen} />
			<AnimatePresence mode="wait">
				{isOpen && <ModalContent onClose={handleClose} onSignIn={handleSignIn} />}
			</AnimatePresence>
		</>
	);
};

export default RegisterButton;
