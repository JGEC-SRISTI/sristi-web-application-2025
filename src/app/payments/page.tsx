"use client";

import { v4 as uuid } from "uuid";
import { useSession } from "@/contexts/SessionContext";
import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { User } from "../../types/UserTypes";

import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useSafeUser } from "@/contexts/UserContext";

const UserPaymentPage = () => {
	const [regsiteredUser, setRegsiteredUser] = useState<User | null>(null);
	const [loadingUser, setLoadingUser] = useState(true);
	const [paymentType, setPaymentType] = useState<string | null>(null);
	const [amount, setAmount] = useState<number | null>(null);
	const { user, loading } = useSession();

	const {
		isRegistered,
		user: ContextUser,
		packageType,
		paymentType: contextPaymentType,
	} = useSafeUser();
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

	//PROCESS THE PAYMENT HERE
	const handleClick = () => {
		if (!paymentType || !amount) return;
		const randomPaymentId = uuid();
		let newPaymentType = paymentType;
		if (paymentType && amount) {
			console.log(`Processing ${paymentType} payment of amount ${amount}`);
			if (paymentType === "online") {
				if (amount < 1000) {
					newPaymentType = "online-incomplete";
				} else {
					newPaymentType = "online-complete";
				}
			} else {
				if (amount < 1000) {
					newPaymentType = "offline-incomplete";
				} else {
					newPaymentType = "offline-complete";
				}
			}

			const updatePaymentType = async () => {
				const { error: paymnetError } = await supabase.from("payments").insert([
					{
						// id: randomPaymentId,
						user_id: user?.id,
						payment_id: randomPaymentId,
						amount: 1000,
						payment_status: "captured",
						email: user?.email,
						contact: regsiteredUser?.mobile_no,
						vpa: null,
						mode: paymentType.startsWith("online") ? "online" : "offline",
					},
				]);
				if (paymnetError) {
					console.log(paymnetError);
					return;
				}
				const { error } = await supabase
					.from("saved_user_data")
					.update({
						payment_type: newPaymentType,
						payment_id: randomPaymentId,
					})
					.eq("id", user?.id);
				if (error) {
					console.log(error);
					return;
				}
			};
			updatePaymentType();
		}
	};

	if (loading || loadingUser) return <div className="text-white">Loading...</div>;

	return (
		<div className="text-white">
			{regsiteredUser ? (
				<div>
					<h1 className="mb-4 text-2xl font-bold">Enter the amount you want to pay</h1>
					<div className="mb-4">
						<label className="mb-2 block">Amount:</label>
						<Input
							type="number"
							value={amount || ""}
							onChange={(e) => setAmount(parseFloat(e.target.value))}
							placeholder="Enter amount"
							className="w-full rounded border border-gray-700 bg-gray-800 p-2 text-white"
						/>
					</div>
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
					<Button
						disabled={!amount || !paymentType}
						onClick={handleClick}
						className="mt-4"
					>
						Pay {amount ? `₹${amount}` : ""}
					</Button>
				</div>
			) : (
				<div>
					<h1 className="mb-4 text-2xl font-bold">No User Data Found</h1>
					<p>Please register to see your details.</p>
				</div>
			)}
			{isRegistered && ContextUser && (
				<div className="mt-8">
					<h2 className="mb-4 text-2xl font-bold">Your Details</h2>
					<p>
						<strong>Name:</strong> {ContextUser.first_name} {ContextUser.last_name}
					</p>
					<p>
						<strong>Email:</strong> {ContextUser.email}
					</p>
					<p>
						<strong>Mobile No:</strong> {ContextUser.mobile_no}
					</p>
					<p>
						<strong>Department:</strong> {ContextUser.department}
					</p>
					<p>
						<strong>Year:</strong> {ContextUser.year}
					</p>
					<p>
						<strong>College:</strong> {ContextUser.college}
					</p>
					<p>
						<strong>Package Type:</strong> {packageType}
					</p>
					<p>
						<strong>Payment Status:</strong> {contextPaymentType ?? "Not Paid"}
					</p>
				</div>
			)}
		</div>
	);
};

export default UserPaymentPage;
