"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

interface ParticipationKeyModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (key: string) => Promise<void>;
	isLoading?: boolean;
}

export const ParticipationKeyModal: React.FC<ParticipationKeyModalProps> = ({
	isOpen,
	onClose,
	onSubmit,
	isLoading = false,
}) => {
	const [participationKey, setParticipationKey] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");

		if (!participationKey.trim()) {
			setError("Please enter a participation key");
			return;
		}

		try {
			await onSubmit(participationKey.trim());
			setParticipationKey("");
			router.push("/");
		} catch (err) {
			console.log(err);
			// setError("Invalid or already used participation key");
		}
	};

	const handleClose = () => {
		setParticipationKey("");
		setError("");
		onClose();
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
						onClick={handleClose}
					/>

					{/* Modal */}
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
						<motion.div
							initial={{ opacity: 0, scale: 0.95, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.95, y: 20 }}
							transition={{ duration: 0.2 }}
							className="relative w-full max-w-md rounded-2xl border border-green-500 bg-black/95 p-6 shadow-2xl shadow-green-500/20 backdrop-blur-md"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Close button */}
							<button
								onClick={handleClose}
								className="absolute top-4 right-4 text-green-400 transition-colors hover:text-green-300"
								disabled={isLoading}
								title="Close modal"
								aria-label="Close modal"
							>
								<X className="h-5 w-5" />
							</button>

							{/* Header */}
							<div className="mb-6">
								<h2 className="font-mono text-2xl font-bold text-green-400">
									&gt; PARTICIPATION_KEY
								</h2>
								<p className="mt-2 font-mono text-sm text-green-300/80">
									Enter your participation key to proceed with registration
								</p>
							</div>

							{/* Form */}
							<form onSubmit={handleSubmit} className="space-y-4">
								<div>
									<Input
										type="text"
										placeholder="ENTER KEY..."
										value={participationKey}
										onChange={(e) => {
											setParticipationKey(e.target.value.toUpperCase());
											setError("");
										}}
										disabled={isLoading}
										className="w-full border-green-500 bg-black/50 font-mono text-green-400 placeholder:text-green-600 focus:border-green-400 focus:ring-green-400"
										autoFocus
									/>
									{error && (
										<motion.p
											initial={{ opacity: 0, y: -10 }}
											animate={{ opacity: 1, y: 0 }}
											className="mt-2 font-mono text-sm text-red-400"
										>
											&gt; ERROR: {error}
										</motion.p>
									)}
								</div>

								<Button
									type="submit"
									disabled={isLoading || !participationKey.trim()}
									className="w-full border border-green-500 bg-green-950/50 font-mono font-bold text-green-400 transition-all hover:bg-green-900/50 hover:shadow-lg hover:shadow-green-500/20 disabled:opacity-50"
								>
									{isLoading ? (
										<span className="flex items-center justify-center gap-2">
											<span className="h-4 w-4 animate-spin rounded-full border-2 border-green-400 border-t-transparent" />
											VERIFYING...
										</span>
									) : (
										"SUBMIT KEY"
									)}
								</Button>
							</form>

							{/* Footer note */}
							<div className="mt-6 rounded-lg border border-green-500/30 bg-green-950/20 p-4">
								<p className="font-mono text-xs text-green-400/80">
									<span className="text-green-500">&gt;</span> Don't have a
									participation key?
								</p>
								<p className="mt-1 font-mono text-xs text-green-300/70">
									Contact organizers at:{" "}
									<a
										href="mailto:support@sristi.tech"
										className="text-green-400 underline hover:text-green-300"
									>
										support@sristi.tech
									</a>
								</p>
							</div>
						</motion.div>
					</div>
				</>
			)}
		</AnimatePresence>
	);
};
