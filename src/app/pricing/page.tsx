"use client";

import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "@/types/UserTypes";
import PurchaseButton from "@/components/payment/CheckOutButton";
import PricingSection from "@/components/payment/PricingSection";
import PaymentModal from "@/components/payment/PaymentModal";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import Loading from "@/app/loading";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";

const OnlinePaymentPage = () => {
	const [registeredUser, setRegisteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(false);
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [amount, setAmount] = useState<number>(0);
	const [selectedPlan, setSelectedPlan] = useState<string>("");
	const [showPricing, setShowPricing] = useState(true);
	const [showPaymentModal, setShowPaymentModal] = useState(false);
	const [hasFullAccess, setHasFullAccess] = useState(false);
	const [loading, setLoading] = useState(false);
	const { user, loading: sessionLoading } = useSession();
	const { user: safeUser, loading: userContextLoading } = useSafeUser();
	const router = useRouter();
	useEffect(() => {
		setLoading(true);
		if (!env.PAGE_ACCESS) {
			router.push("/");
		}
		setLoading(false);
	}, []);

	// Check if user has full access (paid full package amount or has paid status)
	useEffect(() => {
		if (safeUser) {
			const fullPackagePaid =
				safeUser.paid ||
				(safeUser.amount_to_be_paid !== undefined && safeUser.amount_to_be_paid <= 0);
			setHasFullAccess(fullPackagePaid);
		}
	}, [safeUser]);

	useEffect(() => {
		const getUser = async () => {
			if (!user?.id) {
				setLoadingUser(false);
				return;
			}

			setLoadingUser(true);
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

		if (user?.id) {
			getUser();
		} else {
			setLoadingUser(false);
		}
	}, [user]);

	const isLoading =
		loadingUser || isRedirecting || loading || sessionLoading || userContextLoading;

	const handlePlanSelect = (planAmount: number, planType: string) => {
		// Check if user is logged in for payment
		if (!user) {
			alert("Please log in to make a payment.");
			router.push("/auth/callback");
			return;
		}
		// if (!safeUser ) {
		// 	alert("Please complete your registration before making a payment.");
		// 	router.push("/users/register");
		// 	return;
		// }
		// Check if user has already paid full amount
		if (hasFullAccess && planAmount === env.FULL_PACKAGE_AMOUNT) {
			alert("You have already purchased the full package and have access to all events!");
			return;
		}

		setAmount(planAmount);
		setSelectedPlan(planType);
		setShowPaymentModal(true);
	};

	const handleRedirect = (path: string) => {
		router.push(path);
	};

	const handleCloseModal = () => {
		setShowPaymentModal(false);
		setSelectedPlan("");
		setAmount(0);
	};

	if (isLoading) return <Loading />;

	return (
		<div className="min-h-screen py-12">
			<div className="container mx-auto px-4">
				{/* Show pricing for everyone, but handle payment logic based on login status */}
				<>
					{/* Full Package Already Purchased Banner */}
					{hasFullAccess && user && (
						<div className="mb-8 rounded-lg border border-green-500/30 bg-green-950/50 p-4 text-center font-mono">
							<div className="mb-2 text-xl font-bold text-green-400">
								🎉 Full Package Active!
							</div>
							<p className="text-green-300">
								You have access to all SRISTI events. Visit your dashboard to manage
								your events.
							</p>
							<button
								onClick={() => router.push("/users/me")}
								className="mt-3 rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700"
							>
								Go to Dashboard
							</button>
						</div>
					)}

					{/* Login Prompt for Non-Authenticated Users */}
					{!user && (
						<div className="mb-8 rounded-lg border border-cyan-500/30 bg-cyan-950/50 p-4 text-center font-mono">
							<div className="mb-2 text-lg font-bold text-cyan-400">
								🔐 Ready to Join SRISTI?
							</div>
							<p className="mb-3 text-cyan-300">
								Log in to purchase your package and get access to amazing events and
								workshops.
							</p>
							<button
								onClick={() => router.push("/auth/callback")}
								className="rounded-lg bg-cyan-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-cyan-700"
							>
								Login to Continue
							</button>
						</div>
					)}

					<PricingSection
						currentAmount={safeUser?.amount_to_be_paid ?? 0}
						onPlanSelect={handlePlanSelect}
						onRedirect={handleRedirect}
						userType="student"
						hasFullAccess={hasFullAccess}
						isLoggedIn={!!user}
					/>

					{/* Payment Modal - Only show if user is logged in */}
					{user && (
						<PaymentModal
							isOpen={showPaymentModal}
							onClose={handleCloseModal}
							amount={amount}
							planTitle={selectedPlan}
							name={safeUser?.username}
							email={safeUser?.email}
							paymentType="online"
						/>
					)}
				</>
			</div>
		</div>
	);
};

export default OnlinePaymentPage;
