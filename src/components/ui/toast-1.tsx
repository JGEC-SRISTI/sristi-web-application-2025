"use client";
import React, { useState, useEffect, createContext, useContext, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleCheck, AlertCircle, AlertTriangle, Info } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info";
type ToastPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";

interface Toast {
	id: number;
	message: string;
	type: ToastType;
}

interface ToastContextType {
	showToast: (message: string, type?: ToastType, position?: ToastPosition) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [toasts, setToasts] = useState<{ toast: Toast; position: ToastPosition }[]>([]);
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	const showToast = useCallback(
		(message: string, type: ToastType = "info", position: ToastPosition = "bottom-right") => {
			const id = Date.now();
			setToasts((prev) => [...prev, { toast: { id, message, type }, position }]);
			setTimeout(() => {
				setToasts((prev) => prev.filter(({ toast }) => toast.id !== id));
			}, 5000);
		},
		[]
	);

	if (!isMounted) {
		return null;
	}

	return (
		<ToastContext.Provider value={{ showToast }}>
			{children}
			{["top-left", "top-right", "bottom-left", "bottom-right", "center"].map((position) => (
				<ToastContainer
					key={position}
					toasts={toasts.filter((t) => t.position === position)}
					position={position as ToastPosition}
				/>
			))}
		</ToastContext.Provider>
	);
};

export const useToast = () => {
	const context = useContext(ToastContext);
	if (!context) {
		throw new Error("useToast must be used within a ToastProvider");
	}
	return context;
};

interface ToastContainerProps {
	toasts: { toast: Toast; position: ToastPosition }[];
	position: ToastPosition;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, position }) => {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth <= 640);
		checkMobile(); // run at mount
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	const adjustedPosition: ToastPosition | "top" | "bottom" =
		isMobile && position !== "center"
			? position.startsWith("top")
				? "top"
				: "bottom"
			: position;

	const getPositionClasses = () => {
		switch (adjustedPosition) {
			case "top-left":
				return "top-4 left-4";
			case "top-right":
				return "top-4 right-4";
			case "bottom-left":
				return "bottom-4 left-4";
			case "bottom-right":
				return "bottom-4 right-4";
			case "top":
				return "top-4 left-1/2 -translate-x-1/2 transform";
			case "bottom":
				return "bottom-4 left-1/2 -translate-x-1/2 transform";
			case "center":
				return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform";
			default:
				return "";
		}
	};

	const getInitialY = () => {
		if (adjustedPosition.startsWith("top")) return -50;
		if (adjustedPosition === "center") return 0;
		return 50;
	};

	return (
		<div
			className={`fixed ${getPositionClasses()} z-50 w-full max-w-full space-y-2 px-4 sm:max-w-sm sm:px-0`}
		>
			<AnimatePresence>
				{toasts.map(({ toast }) => (
					<motion.div
						key={toast.id}
						initial={{ opacity: 0, y: getInitialY() }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: getInitialY() }}
						transition={{ duration: 0.4, ease: "easeInOut" }}
					>
						<ToastComponent {...toast} />
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	);
};

const ToastComponent: React.FC<Toast> = ({ message, type }) => {
	const typeConfig = {
		success: {
			icon: CircleCheck,
			accentColor: "rgba(0, 255, 65, 0.8)", // Matrix green
			borderColor: "border-[#00FF41]/50",
			iconColor: "text-[#00FF41]",
			glowColor: "shadow-[0_0_20px_rgba(0,255,65,0.3)]",
		},
		error: {
			icon: AlertCircle,
			accentColor: "rgba(255, 50, 50, 0.8)", // Red
			borderColor: "border-red-500/50",
			iconColor: "text-red-400",
			glowColor: "shadow-[0_0_20px_rgba(255,50,50,0.3)]",
		},
		warning: {
			icon: AlertTriangle,
			accentColor: "rgba(255, 200, 0, 0.8)", // Yellow/Orange
			borderColor: "border-yellow-500/50",
			iconColor: "text-yellow-400",
			glowColor: "shadow-[0_0_20px_rgba(255,200,0,0.3)]",
		},
		info: {
			icon: Info,
			accentColor: "rgba(0, 200, 255, 0.8)", // Cyan
			borderColor: "border-cyan-500/50",
			iconColor: "text-cyan-400",
			glowColor: "shadow-[0_0_20px_rgba(0,200,255,0.3)]",
		},
	};

	const { icon: Icon, borderColor, iconColor, glowColor } = typeConfig[type];

	return (
		<div
			className={`glass-card ${borderColor} ${glowColor} flex max-w-full items-center justify-between space-x-3 p-4 font-mono transition-all duration-300 hover:scale-[1.02]`}
		>
			<div className="flex items-center space-x-3">
				<div className={`flex-shrink-0 ${iconColor} animate-pulse`}>
					<Icon className="h-5 w-5" strokeWidth={2.5} />
				</div>
				<p className="text-sm leading-snug font-medium text-gray-100">{message}</p>
			</div>
			{/* Animated accent line */}
			<div
				className={`absolute bottom-0 left-0 h-[2px] w-full ${
					type === "success"
						? "bg-[#00FF41]"
						: type === "error"
							? "bg-red-500"
							: type === "warning"
								? "bg-yellow-500"
								: "bg-cyan-500"
				} animate-pulse opacity-70`}
			/>
		</div>
	);
};
