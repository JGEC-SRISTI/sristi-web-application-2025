"use client";

import Loading from "@/app/loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { supabase } from "@/lib/supabase/client";
import { OfflinePayment } from "@/types/OfflinePayment";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const OfflinePaymentPage = () => {
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState<OfflinePayment>({
		receiptNumber: "",
		receiptURL: "",
		amountPaid: 0,
	});

	const router = useRouter();
	const { user: registerdUser } = useSafeUser();
	const { user: AuthUser } = useSession();

	useEffect(() => {
		if (registerdUser?.paid) {
			setIsRedirecting(true);
			const transition = setTimeout(() => {
				router.push("/users/me");
			}, 600);
			return () => clearTimeout(transition);
		}
	}, [registerdUser, router]);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		try {
			const { error } = await supabase.from("payments_offline").insert([
				{
					user_id: AuthUser?.id,
					recipt_url: formData.receiptURL,
					recipt_number: formData.receiptNumber,
					amount_paid: formData.amountPaid,
				},
			]);

			const { error: updateError } = await supabase
				.from("saved_user_data")
				.update({
					payment_type: "offline",

					amount_to_be_paid:
						(registerdUser?.amount_to_be_paid ?? 1000) - formData.amountPaid,
				})
				.eq("id", AuthUser?.id);

			if (error || updateError) console.log(error || updateError);

			setFormData({
				receiptNumber: "",
				receiptURL: "",
				amountPaid: 0,
			});
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
			router.push("/users/me");
		}
	}

	if (isRedirecting) return <Loading />;

	return (
		<div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
			<form
				onSubmit={handleSubmit}
				className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900/60 p-8 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-emerald-700/20"
			>
				<h1 className="mb-2 text-center text-3xl font-bold text-emerald-400">
					Offline Payment
				</h1>
				<p className="mb-8 text-center text-sm text-gray-400">
					Submit your payment receipt details below to confirm your registration.
				</p>

				{/* Receipt Number */}
				<div className="space-y-2">
					<label className="text-sm font-medium text-gray-300">Receipt Number</label>
					<Input
						type="text"
						value={formData.receiptNumber}
						onChange={(e) =>
							setFormData({ ...formData, receiptNumber: e.target.value })
						}
						placeholder="Enter receipt number"
						disabled={loading}
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
				</div>

				{/* Receipt URL */}
				<div className="mt-4 space-y-2">
					<label className="text-sm font-medium text-gray-300">Receipt Image URL</label>
					<Input
						type="url"
						value={formData.receiptURL}
						onChange={(e) => setFormData({ ...formData, receiptURL: e.target.value })}
						placeholder="Enter receipt image link"
						disabled={loading}
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
					<p className="text-xs text-gray-500">
						Upload your receipt to any cloud drive and paste the public link.
					</p>
				</div>

				{/* Amount */}
				<div className="mt-4 space-y-2">
					<label className="text-sm font-medium text-gray-300">Amount Paid (₹)</label>
					<Input
						type="number"
						value={formData.amountPaid || ""}
						onChange={(e) =>
							setFormData({
								...formData,
								amountPaid: Number(e.target.value) || 0,
							})
						}
						min={1}
						max={registerdUser?.amount_to_be_paid}
						placeholder="Enter amount paid"
						disabled={loading}
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
					{registerdUser?.amount_to_be_paid !== undefined && (
						<p className="text-xs text-gray-400">
							Remaining: ₹{registerdUser?.amount_to_be_paid}
						</p>
					)}
				</div>

				{/* Button */}
				<Button
					disabled={loading}
					type="submit"
					className="mt-8 w-full bg-emerald-600 font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-emerald-500 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
				>
					{loading ? "Processing..." : "Submit Payment"}
				</Button>

				<p className="mt-4 text-center text-xs text-gray-500">
					After submission, your payment will be verified by an admin.
				</p>
			</form>
		</div>
	);
};

export default OfflinePaymentPage;
