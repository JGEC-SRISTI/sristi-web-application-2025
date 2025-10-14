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

const OnlinePaymentPage = () => {
	const [registeredUser, setRegisteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [amount, setAmount] = useState<number>(0);
	const [selectedPlan, setSelectedPlan] = useState<string>("");
	const [showPricing, setShowPricing] = useState(true);
	const [showPaymentModal, setShowPaymentModal] = useState(false);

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

	const handlePlanSelect = (planAmount: number, planType: string) => {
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

	// if (isLoading) return <Loading />;

	return (
		<div className="min-h-screen py-12">
			<div className="container mx-auto px-4">
				{
					<>
						<PricingSection
							currentAmount={safeUser?.amount_to_be_paid ?? 0}
							onPlanSelect={handlePlanSelect}
							onRedirect={handleRedirect}
							userType="student"
						/>

						{/* Payment Modal */}
						<PaymentModal
							isOpen={showPaymentModal}
							onClose={handleCloseModal}
							amount={amount}
							planTitle={selectedPlan}
							name={safeUser?.username}
							email={safeUser?.email}
							paymentType="online"
						/>
					</>
				}
			</div>
		</div>
	);
};

export default OnlinePaymentPage;
