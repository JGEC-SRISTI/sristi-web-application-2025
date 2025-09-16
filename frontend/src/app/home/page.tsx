"use client";
import React, { useEffect, useState } from "react";
import { account } from "@/lib/appwrite/appwrite";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Models } from "appwrite";

interface Event {
	id: string;
	name: string;
	description: string;
	fee: number;
	image: string;
}

// Mock event data
const events: Event[] = [
	{
		id: "coding-challenge",
		name: "Clash of Codes",
		description: "A competitive programming contest to test your algorithmic skills.",
		fee: 100,
		image: "/Events/coding.jpg",
	},
	{
		id: "robotics-workshop",
		name: "Robo-Wars",
		description: "Build and battle your own robot in this hands-on workshop and competition.",
		fee: 250,
		image: "/Events/robotics.webp",
	},
	{
		id: "tedx-talk",
		name: "TEDxJGEC",
		description: "Inspiring talks from leaders and innovators in technology and beyond.",
		fee: 0,
		image: "/Events/TEDxJGEC.png",
	},
];

const UserHomePage = () => {
	const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
	const router = useRouter();

	useEffect(() => {
		const checkSession = async () => {
			try {
				const session = await account.get();
				setUser(session);
			} catch (error) {
				router.push("/login"); // Redirect to login if not logged in
			}
		};
		checkSession();
	}, [router]);

	const handleRegister = (event: Event) => {
		// Placeholder for registration and payment logic
		alert(`Registering for ${event.name} with a fee of ₹${event.fee}`);
		// Here you would typically integrate a payment gateway like Razorpay or Stripe
	};

	if (!user) {
		return (
			<div className="flex min-h-screen items-center justify-center text-white">
				Loading...
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 p-8 text-white">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				className="mx-auto max-w-6xl"
			>
				<h1 className="mb-4 text-4xl font-bold text-amber-400">Welcome, {user.name}!</h1>
				<p className="mb-8 text-lg text-gray-300">
					Explore the events and register to participate.
				</p>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
					{events.map((event, idx) => (
						<motion.div
							key={event.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: idx * 0.2 }}
							className="overflow-hidden rounded-xl border border-gray-700/50 bg-gray-800/50 shadow-lg backdrop-blur-sm"
						>
							<img
								src={event.image}
								alt={event.name}
								className="h-48 w-full object-cover"
							/>
							<div className="p-6">
								<h2 className="mb-2 text-2xl font-bold text-amber-300">
									{event.name}
								</h2>
								<p className="mb-4 text-gray-300">{event.description}</p>
								<div className="flex items-center justify-between">
									<span className="text-xl font-semibold">Fee: ₹{event.fee}</span>
									<button
										onClick={() => handleRegister(event)}
										className="rounded-lg bg-amber-500 px-6 py-2 font-bold text-black transition-all hover:bg-amber-400"
									>
										Register
									</button>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</motion.div>
		</div>
	);
};

export default UserHomePage;
