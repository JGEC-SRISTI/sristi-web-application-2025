"use client";
import React, { useState } from "react";
import { account } from "@/lib/appwrite/appwrite";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			await account.createEmailSession(email, password);
			router.push("/home"); // Redirect to user home on successful login
		} catch (err: any) {
			setError(err.message || "Failed to log in. Please check your credentials.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="w-full max-w-md space-y-6 rounded-2xl border border-gray-700/50 bg-gray-800/50 p-8 shadow-lg backdrop-blur-sm"
			>
				<h1 className="text-center text-3xl font-bold text-amber-400">
					Login to SRISTI 2025
				</h1>
				{error && (
					<div className="rounded-lg border border-red-400 bg-red-200 p-3 text-sm text-red-800">
						{error}
					</div>
				)}
				<form onSubmit={handleSubmit} className="space-y-6">
					<div>
						<label
							htmlFor="email"
							className="mb-2 block text-sm font-medium text-gray-300"
						>
							Email Address
						</label>
						<input
							type="email"
							id="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className="w-full rounded-lg border border-gray-600 bg-gray-700 px-4 py-2 text-white focus:border-amber-500 focus:ring-amber-500"
						/>
					</div>
					<div>
						<label
							htmlFor="password"
							className="mb-2 block text-sm font-medium text-gray-300"
						>
							Password
						</label>
						<input
							type="password"
							id="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							className="w-full rounded-lg border border-gray-600 bg-gray-700 px-4 py-2 text-white focus:border-amber-500 focus:ring-amber-500"
						/>
					</div>
					<button
						type="submit"
						disabled={loading}
						className="w-full rounded-lg bg-amber-500 px-5 py-3 text-center text-base font-medium text-black transition-all duration-300 hover:bg-amber-400 focus:ring-4 focus:ring-amber-300 disabled:bg-gray-500"
					>
						{loading ? "Logging in..." : "Login"}
					</button>
				</form>
				<p className="text-center text-sm text-gray-400">
					Don't have an account?{" "}
					<Link href="/register" className="font-medium text-amber-400 hover:underline">
						Register here
					</Link>
				</p>
			</motion.div>
		</div>
	);
};

export default LoginPage;
