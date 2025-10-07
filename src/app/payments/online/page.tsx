"use client";

import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "../../../types/UserTypes";
import PurchaseButton from "@/components/payment/CheckOutButton";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import Loading from "@/app/loading";
import { db } from "@/constatnts/db-details";

const OnlinePaymentPage = () => {
	const [registeredUser, setRegisteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [amount, setAmount] = useState<number>(0);

	const { user, loading: sessionLoading } = useSession();
	const { user: safeUser, loading: userContextLoading } = useSafeUser();
	const router = useRouter();

	// Redirect if already paid
	useEffect(() => {
		if (safeUser?.paid || safeUser?.amount_to_be_paid === 0) {
			setIsRedirecting(true);
			router.push("/users/me");
		}
	}, [safeUser, router]);

	useEffect(() => {
		const getUser = async () => {
			if (!user?.id) return;

			const { data, error } = await supabase
				.from(db.tables.SAVED_USER_TABLE)
				.select("*")
				.eq("id", user.id)
				.single();

			if (error) {
				console.error("Error fetching user in payments:", error);
				setLoadingUser(false);
				return;
			}

			setRegisteredUser(data);
			setLoadingUser(false);
		};

		getUser();
	}, [user]);

	const isLoading = sessionLoading || loadingUser || userContextLoading || isRedirecting;

	if (isLoading) return <Loading />;

	return (
		<div className="flex min-h-[70vh] items-center justify-center px-4">
			<div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-8 text-white shadow-lg">
				{registeredUser ? (
					<>
						<h1 className="mb-2 text-center text-2xl font-semibold">
							Complete Your Payment
						</h1>

						<p className="mb-6 text-center text-sm text-gray-400">
							Please complete your online payment to confirm your registration.
						</p>

						<div className="mb-4 text-center">
							<p className="text-gray-300">
								Amount Due:{" "}
								<span className="font-semibold text-emerald-400">
									₹{safeUser?.amount_to_be_paid ?? 0}
								</span>
							</p>
						</div>

						{/* <div className="space-y-2">
							<label className="text-sm text-gray-400">Enter amount to pay (₹)</label>
							<Input
								type="number"
								value={amount || ""}
								min={1}
								max={safeUser?.amount_to_be_paid ?? 1000}
								onChange={(e) => {
									const val = Number(e.target.value);
									if (val >= 0 && val <= (safeUser?.amount_to_be_paid ?? 1000)) {
										setAmount(val);
									}
								}}
								placeholder="Enter the amount you want to pay"
							/>
							{amount > (safeUser?.amount_to_be_paid ?? 1000) && (
								<p className="text-sm text-red-500">
									⚠️ You cannot pay more than ₹
									{safeUser?.amount_to_be_paid ?? 1000}.
								</p>
							)}
						</div> */}

						{!isRedirecting && (
							<div className="mt-6">
								<PurchaseButton
									amount={safeUser?.amount_to_be_paid ?? 0}
									name={safeUser?.username}
									email={safeUser?.email}
									paymentType="online"
								/>
							</div>
						)}
					</>
				) : (
					<div className="text-center">
						<h1 className="mb-3 text-2xl font-bold">No User Data Found</h1>
						<p className="text-gray-400">
							Please complete your registration to proceed with payment.
						</p>
					</div>
				)}
			</div>
		</div>
	);
};

export default OnlinePaymentPage;
