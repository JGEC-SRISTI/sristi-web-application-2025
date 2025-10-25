"use client";

import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "../../types/UserTypes";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter, useSearchParams } from "next/navigation";
import Loading from "@/app/loading";
import IndividualPayment from "@/components/payment/IndividualPayment";
import { alreadyPaidForEvent } from "@/Utils/alreadyPaidForEvent";
import { db } from "@/constatnts/db-details";
import { Events } from "@/types/EventTypes";
import { env } from "@/constatnts/env";

const OnlinePaymentPage = () => {
	const [registeredUser, setRegisteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [checkingPayment, setCheckingPaymnet] = useState(true);
	const [hasPaid, setHasPaid] = useState<boolean>(false);
	const [isRedirecting, setIsRedirecting] = useState(false);
	const eventId = useSearchParams().get("eventId");
	const [amount, setAmount] = useState(0);
	const { user, loading: sessionLoading } = useSession();
	const { user: safeUser, loading: userContextLoading } = useSafeUser();
	const [cost, setCost] = useState(0);
	const router = useRouter();

	useEffect(() => {
		// if (isRedirecting) return;
		if (hasPaid) {
			setIsRedirecting(true);
			router.push("/events");
		}
		// if (safeUser?.paid) {
		// 	setIsRedirecting(true);
		// 	router.push("/users/me");
		// }
	}, [safeUser, hasPaid, router]);

	// useEffect(() => {
	// 	const checkForPaymnet = async () => {
	// 		if (!eventId || !user?.id) return;
	// 		const res = await alreadyPaidForEvent(eventId, user?.id);
	// 		setHasPaid(res);
	// 		setLoadingUser(false);
	// 	};
	// 	checkForPaymnet();
	// }, [eventId, user]);

	useEffect(() => {
		const fetchCost = async () => {
			const { data, error } = await supabase
				.from(db.tables.EVENT_TABLE)
				.select("*")
				.eq("id", eventId);
			if (error) {
				console.log(error);
			}
			if (!data || data[0] === 0) {
				router.push("/events");
			}
			setCost(data?.[0].cost);
			// setCost(data);
			// setEventDetail(data[);
		};
		fetchCost();
	}, [eventId, registeredUser, user, safeUser]);

	useEffect(() => {
		const checkForPaymnet = async () => {
			if (!eventId || !user?.id) return;
			const res = await alreadyPaidForEvent(eventId, user?.id);
			setHasPaid(res);
			setCheckingPaymnet(false);
		};
		const getUser = async () => {
			if (!user?.id) return;

			const { data, error } = await supabase
				.from(db.tables.SAVED_USER_TABLE)
				.select("*")
				.eq("id", user.id)
				.single();

			if (error || !data) {
				console.warn("User not found in saved_user_data");
				setRegisteredUser(null);
				setLoadingUser(false);
				return;
			}

			setRegisteredUser(data);
			setLoadingUser(false);
		};

		checkForPaymnet();
		getUser();
	}, [user, eventId]);
	console.log("Indivual poayment");

	const isLoading =
		sessionLoading ||
		loadingUser ||
		checkingPayment ||
		userContextLoading ||
		isRedirecting ||
		!safeUser;

	if (isLoading || !eventId) return <Loading />;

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

						{/* <div className="mb-4 text-center">
							<p className="text-gray-300">
								Amount Due:{" "}
								<span className="font-semibold text-emerald-400">
									₹{amount ?? 0}
								</span>
							</p>
						</div> */}

						{/* <div className="space-y-2">
							<label className="text-sm text-gray-400">Enter amount to pay (₹)</label>
							<Input
								type="number"
								value={amount || ""}
								min={1}
								max={safeUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT}
								onChange={(e) => {
									const val = Number(e.target.value);
									if (val >= 0 && val <= (safeUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT)) {
										setAmount(val);
									}
								}}
								placeholder="Enter the amount you want to pay"
							/>
							{amount > (safeUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT) && (
								<p className="text-sm text-red-500">
									⚠️ You cannot pay more than ₹
									{safeUser?.amount_to_be_paid ?? env.FULL_PACKAGE_AMOUNT}.
								</p>
							)}
						</div> */}

						<div className="mb-4 text-center">
							<p className="text-gray-300">
								Event Cost:{" "}
								<span className="font-semibold text-emerald-400">₹{cost}</span>
							</p>
						</div>

						{!isRedirecting && (
							<div className="mt-6">
								<IndividualPayment
									amount={cost}
									name={safeUser?.username}
									email={safeUser?.email}
									event_id={eventId || ""}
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
