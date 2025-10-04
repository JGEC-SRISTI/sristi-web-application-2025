"use client";

import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "../../../types/UserTypes";
import PurchaseButton from "@/components/payment/CheckOutButton";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import Loading from "@/app/loading";

const OnlinePaymentPage = () => {
	const [registeredUser, setRegisteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [isRedirecting, setIsRedirecting] = useState(false);

	const { user, loading: sessionLoading } = useSession();
	const { user: safeUser, loading: userContextLoading } = useSafeUser();
	const router = useRouter();

	// Redirect if already paid
	useEffect(() => {
		if (safeUser?.paid) {
			setIsRedirecting(true);
			router.push("/users/me");
		}
	}, [safeUser, router]);

	useEffect(() => {
		const getUser = async () => {
			if (!user?.id) return;

			const { data, error } = await supabase
				.from("saved_user_data")
				.select("*")
				.eq("id", user.id)
				.single();

			if (error) {
				console.error("Error fetching user:", error);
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

						{!isRedirecting && (
							<PurchaseButton
								amount={1000}
								name={safeUser?.username}
								email={safeUser?.email}
								paymentType="online"
							/>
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
