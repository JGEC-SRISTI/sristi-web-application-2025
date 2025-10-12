"use client";

import React, { useEffect, useState } from "react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Loading from "../loading";
// import useCheckLocation from "@/hooks/useCheckLocation";

const PaymentPage = () => {
	const [paymentType, setPaymentType] = useState<string | null>("online");
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [clicked, setClicked] = useState(false);
	const router = useRouter();
	const { user: safeUser, loading: userContextLoading } = useSafeUser();
	// const { distance, error, coords } = useCheckLocation();
	const isLoading = userContextLoading || isRedirecting;

	// router.push("/payments/online");
	useEffect(() => {
		setIsRedirecting(true);
		router.push("/payments/online");
	}, [router]);
	// useEffect(() => {
	// 	if (safeUser?.paid) {
	// 		setIsRedirecting(true);
	// 		router.push("/users/me");
	// 	}
	// }, [safeUser, router]);

	// useEffect(() => {
	// 	if (distance !== null && distance / 1000 > 3 && paymentType === "offline") {
	// 		alert("Offline payments are allowed only within 3 km radius.");
	// 		setPaymentType(null);
	// 	}
	// }, [distance, paymentType]);

	useEffect(() => {
		if (!paymentType) return;
		if (clicked) {
			if (paymentType === "online") router.push("/payments/online");
			else if (paymentType === "offline") router.push("/payments/offline");
		}
	}, [paymentType, router, clicked, setClicked]);

	if (isLoading) return <Loading />;
	// if (error) return <p>Error fetching location: {error}</p>;
	// if (!coords) return <p>Fetching location...</p>;

	// const limitDistance = (distance! / 1000).toFixed(2);

	return (
		<div className="flex min-h-[70vh] items-center justify-center px-4">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4 }}
				className="w-full max-w-md"
			>
				<Card className="rounded-2xl border-gray-800 bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white shadow-xl">
					<CardHeader className="space-y-2 text-center">
						<CardTitle className="text-2xl font-bold tracking-tight text-white">
							Select Payment Method
						</CardTitle>
						<p className="text-sm text-gray-400">
							Choose your preferred payment option to proceed
						</p>
					</CardHeader>
					{/* <CardContent>
						<div className="space-y-6">
							<div>
								<label className="mb-2 block text-sm font-medium text-gray-300">
									Payment Type
								</label>
								<Select onValueChange={(val) => setPaymentType(val)}>
									<SelectTrigger className="w-full border-gray-700 bg-gray-900/60 text-white focus:ring-gray-600">
										<SelectValue placeholder="Select payment type" />
									</SelectTrigger>
									<SelectContent className="border-gray-700 bg-gray-900 text-white">
										<SelectItem value="online">Online Payment</SelectItem>
										{Number(limitDistance) <= 3 && (
											<SelectItem value="offline">Offline Payment</SelectItem>
										)}
									</SelectContent>
								</Select>
							</div>
							{paymentType === "offline" && (
								<div className="mt-3 rounded-lg border border-gray-700 bg-gray-900/60 px-4 py-3 text-sm text-gray-300">
									⚠️ <span className="font-medium text-gray-200">Note:</span>{" "}
									Offline payments may take additional time for processing and
									verification.
								</div>
							)}

							<Button
								className="w-full rounded-xl bg-blue-600 py-2 font-medium text-white shadow-md transition-all hover:bg-blue-700"
								disabled={!paymentType}
								onClick={() => setClicked(true)}
							>
								Proceed
							</Button>
						</div>
					</CardContent> */}
					{/* <CardContent>Online</CardContent> */}
				</Card>
			</motion.div>
		</div>
	);
};

export default PaymentPage;
