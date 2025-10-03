"use client";

import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "../../types/UserTypes";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import PurchaseButton from "@/components/Payment/CheckOutButton";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";

const UserPaymentPage = () => {
	const [regsiteredUser, setRegsiteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [paymentType, setPaymentType] = useState<string | null>(null);
	const { user, loading } = useSession();
	const { user: RegisteredUser } = useSafeUser();
	const router = useRouter();

	useEffect(() => {
		if (RegisteredUser?.payment_type) {
			router.push("/users/me");
		}
	}, [RegisteredUser, router]);

	// fetch user details from supabase
	useEffect(() => {
		const getUser = async () => {
			const { data, error } = await supabase
				.from("saved_user_data")
				.select("*")
				.eq("id", user?.id);
			console.log(data);
			if (error) {
				console.log(error);
				return;
			}
			setRegsiteredUser(data[0]);
			setLoadingUser(false);
		};
		getUser();
	}, [user]);
	console.log(regsiteredUser);

	if (loading || loadingUser) return <div className="text-white">Loading...</div>;

	return (
		<div className="text-white">
			{regsiteredUser ? (
				<div>
					<h1 className="mb-4 text-2xl font-bold">Enter the amount you want to pay</h1>

					<div className="mb-4">
						<label className="mb-2 block">Payment Type:</label>
						<Select onValueChange={(val) => setPaymentType(val)}>
							<SelectTrigger>
								<SelectValue placeholder="Select payment type" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="online">Online</SelectItem>
								<SelectItem value="offline">Offline</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<PurchaseButton
						amount={1000}
						name={RegisteredUser?.username}
						email={RegisteredUser?.email}
						paymentType={paymentType ?? ""}
					/>
				</div>
			) : (
				<div>
					<h1 className="mb-4 text-2xl font-bold">No User Data Found</h1>
					<p>Please register to see your details.</p>
				</div>
			)}
		</div>
	);
};

export default UserPaymentPage;
