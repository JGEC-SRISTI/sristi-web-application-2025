"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { X } from "lucide-react";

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

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");

		if (participationKey.length !== 6) {
			setError("Please enter all 6 characters");
			return;
		}

		const keyPattern = /^[A-Z0-9]{6}$/;
		if (!keyPattern.test(participationKey)) {
			setError("Key must contain only letters and numbers");
			return;
		}

		try {
			const formattedKey = `${participationKey.slice(0, 3)}-${participationKey.slice(3)}`;
			await onSubmit(formattedKey);
			setParticipationKey("");
		} catch (err) {
			setError("Invalid or already used participation key");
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
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
						onClick={handleClose}
					/>
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
						<motion.div
							initial={{ opacity: 0, scale: 0.95, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.95, y: 20 }}
							transition={{ duration: 0.2 }}
							className="relative w-full max-w-md border border-green-500 bg-black/95 p-6 shadow-2xl shadow-green-500/20 backdrop-blur-md"
							onClick={(e) => e.stopPropagation()}
						>
							<button
								onClick={handleClose}
								className="absolute top-4 right-4 text-green-400 transition-colors hover:text-green-300"
								disabled={isLoading}
								aria-label="Close modal"
								title="Close"
							>
								<X className="h-5 w-5" />
							</button>
							<div className="mb-6">
								<h2 className="font-mono text-2xl font-bold text-green-400">
									&gt; PARTICIPATION_KEY
								</h2>
								<p className="mt-2 font-mono text-sm text-green-300/80">
									Enter your participation key
								</p>
							</div>
							<form onSubmit={handleSubmit} className="space-y-6">
								<div>
									<div className="flex items-center justify-center gap-2">
										{[0, 1, 2].map((index) => (
											<input
												key={index}
												type="text"
												maxLength={1}
												value={participationKey[index] || ""}
												aria-label={`Character ${index + 1} of participation key`}
												title={`Character ${index + 1}`}
												onChange={(e) => {
													const value = e.target.value.toUpperCase();
													if (/^[A-Z0-9]$/.test(value) || value === "") {
														const newKey =
															participationKey.substring(0, index) +
															value +
															participationKey.substring(index + 1);
														setParticipationKey(newKey);
														setError("");
														if (value && index < 2) {
															document
																.getElementById(
																	`key-input-${index + 1}`
																)
																?.focus();
														} else if (value && index === 2) {
															document
																.getElementById(`key-input-3`)
																?.focus();
														}
													}
												}}
												onKeyDown={(e) => {
													if (
														e.key === "Backspace" &&
														!participationKey[index] &&
														index > 0
													) {
														document
															.getElementById(
																`key-input-${index - 1}`
															)
															?.focus();
													}
												}}
												disabled={isLoading}
												id={`key-input-${index}`}
												className="h-14 w-12 border-2 border-green-500 bg-black/50 text-center font-mono text-2xl font-bold text-green-400 focus:border-green-400 focus:ring-2 focus:ring-green-400 focus:outline-none"
												autoFocus={index === 0}
											/>
										))}
										<span className="font-mono text-2xl font-bold text-green-400">
											-
										</span>
										{[3, 4, 5].map((index) => (
											<input
												key={index}
												type="text"
												maxLength={1}
												value={participationKey[index] || ""}
												aria-label={`Character ${index + 1} of participation key`}
												title={`Character ${index + 1}`}
												onChange={(e) => {
													const value = e.target.value.toUpperCase();
													if (/^[A-Z0-9]$/.test(value) || value === "") {
														const newKey =
															participationKey.substring(0, index) +
															value +
															participationKey.substring(index + 1);
														setParticipationKey(newKey);
														setError("");
														if (value && index < 5) {
															document
																.getElementById(
																	`key-input-${index + 1}`
																)
																?.focus();
														}
													}
												}}
												onKeyDown={(e) => {
													if (
														e.key === "Backspace" &&
														!participationKey[index]
													) {
														if (index > 3) {
															document
																.getElementById(
																	`key-input-${index - 1}`
																)
																?.focus();
														} else if (index === 3) {
															document
																.getElementById(`key-input-2`)
																?.focus();
														}
													}
												}}
												disabled={isLoading}
												id={`key-input-${index}`}
												className="h-14 w-12 border-2 border-green-500 bg-black/50 text-center font-mono text-2xl font-bold text-green-400 focus:border-green-400 focus:ring-2 focus:ring-green-400 focus:outline-none"
											/>
										))}
									</div>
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
									disabled={isLoading || participationKey.length !== 6}
									className="matrix-button relative w-full overflow-hidden rounded-none border-2 border-green-500 bg-black px-8 py-4 font-mono text-green-400 transition-all duration-300 hover:border-green-300 hover:text-black hover:shadow-lg hover:shadow-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
								>
									<span className="text-sm font-bold tracking-wider">
										{isLoading ? "VERIFYING KEY..." : "SUBMIT KEY"}
									</span>
									<div className="matrix-button-glitch"></div>
								</Button>
							</form>
							<div className="mt-6 rounded-lg border border-green-500/30 bg-green-950/20 p-4">
								<p className="font-mono text-xs text-green-400/80">
									<span className="text-green-500">&gt;</span> Don't have a key?
								</p>
								<p className="mt-1 font-mono text-xs text-green-300/70">
									Contact:{" "}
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
					<style jsx>{`
						.matrix-button {
							background: linear-gradient(45deg, #003300, #006600);
							border: 2px solid #00ff00;
							color: #00ff00;
							font-family: "Courier New", monospace;
							padding: 12px 24px;
							transition: all 0.3s ease;
							position: relative;
						}
						.matrix-button:hover:not(:disabled) {
							background: linear-gradient(45deg, #004400, #008800);
							box-shadow: 0 0 20px #00ff00;
							transform: translateY(-2px);
						}
						.matrix-button:disabled {
							opacity: 0.6;
							cursor: not-allowed;
						}
						.matrix-button-glitch {
							position: absolute;
							top: 0;
							left: 0;
							width: 100%;
							height: 100%;
							background: linear-gradient(
								45deg,
								transparent 30%,
								rgba(0, 255, 0, 0.1) 50%,
								transparent 70%
							);
							opacity: 0;
							animation: glitch 2s infinite;
						}
						@keyframes glitch {
							0%,
							100% {
								opacity: 0;
							}
							50% {
								opacity: 1;
							}
						}
					`}</style>
				</>
			)}
		</AnimatePresence>
	);
};
