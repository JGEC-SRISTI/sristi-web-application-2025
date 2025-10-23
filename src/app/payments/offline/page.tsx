"use client";

import Loading from "@/app/loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { supabase } from "@/lib/supabase/client";
import { OfflinePayment } from "@/types/OfflinePayment";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const OfflinePaymentPage = () => {
	const [gigaNigga, setGigaNigga] = useState(false);
	const [loading, setLoading] = useState(false);
	const [file, setFile] = useState<File[] | null>(null);
	const [formData, setFormData] = useState<OfflinePayment>({
		receiptNumber: "",
		receiptURL: "",
		amountPaid: 0,
	});
	const router = useRouter();
	const { user: registerdUser } = useSafeUser();
	const { user: AuthUser } = useSession();
	console.log(registerdUser?.token);
	useEffect(() => {
		if (!env.PAGE_ACCESS) {
			setLoading(true);
			// console.log("called");
			router.push("/payments/online");
		}
	}, []);
	useEffect(() => {
		if (!registerdUser) {
			setGigaNigga(true);
		} else {
			setGigaNigga(false);
		}
		if (registerdUser?.paid) {
			env.ENV_STATE === "dev" && console.log("Part 2 eexecuted");
			setLoading(true);

			router.push("/users/me");
		}
		if (registerdUser?.token) {
			setLoading(true);
			alert(
				"You have already submitted the offline payment details. Redirecting to your dashboard."
			);
			router.push("/users/me");
		}
	}, [registerdUser]);

	async function isUniquereciptNumber() {
		if (!formData.receiptNumber) {
			throw new Error("No recipt number provided");
		}
		const { data, error: fetchError } = await supabase
			.from("payments_offline")
			.select("*")
			.eq("recipt_number", formData.receiptNumber);
		if (fetchError) {
			throw fetchError;
		}

		return data.length === 0;
	}

	async function uploadFile() {
		if (!file) {
			return null;
		}
		const filePath = `sristi-offline-payments/${registerdUser?.email}-${formData.receiptNumber}`;
		const { error } = await supabase.storage
			.from("recipt_images")
			.upload(`${filePath}/front.png`, file[0], { upsert: true });
		if (error) {
			console.log("Error uploading front images", error);
			throw error;
		}
		const { error: backError } = await supabase.storage
			.from("recipt_images")
			.upload(`${filePath}/back.png`, file[1], { upsert: true });
		if (backError) {
			console.log("Error uploading back images", backError);
			throw backError;
		}
		const { data: frontData } = supabase.storage
			.from("recipt_images")
			.getPublicUrl(`${filePath}/front.png`);

		const { data: backData } = supabase.storage
			.from("recipt_images")
			.getPublicUrl(`${filePath}/back.png`);
		return { frontUrl: frontData.publicUrl, backUrl: backData.publicUrl };
	}
	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		try {
			if (!formData.amountPaid || !formData.receiptNumber || !file) {
				alert("Please Provide the details ");
				return;
			}
			if (!file[0]) throw new Error("Front image missing");
			if (!file[1]) throw new Error("Back image missing");

			const PUBLIC_URL = await uploadFile();
			if (!PUBLIC_URL) {
				alert("Failed to upload receipt image.");
				throw new Error("Error Uplaoding image");
			}
			const checkNull = await isUniquereciptNumber();
			if (!checkNull) {
				alert("Recipt Number already exist contact admun");
				return;
				// throw new Error("Recipt Number Already Exists Contact Admin");
			}
			const { error } = await supabase.from("payments_offline").insert([
				{
					user_id: AuthUser?.id,
					recipt_front: PUBLIC_URL.frontUrl,
					recipt_back: PUBLIC_URL.backUrl,
					recipt_number: formData.receiptNumber,
					amount_paid: formData.amountPaid,
				},
			]);

			const { error: updateError } = await supabase
				.from("saved_user_data")
				.update({
					payment_type: "offline",
					token: formData.receiptNumber,
					// amount_to_be_paid:
					// 	(registerdUser?.amount_to_be_paid ?? 1000) - formData.amountPaid,
				})
				.eq("id", AuthUser?.id);

			if (error || updateError) console.log(error || updateError);

			setFormData({
				receiptNumber: "",
				receiptURL: "",
				amountPaid: 0,
			});
			setFile(null);
			router.push("/users/me");
		} catch (error) {
			console.error(error);
		}
	}

	if (gigaNigga || loading) return <Loading />;

	return (
		<div className="mt-20 flex min-h-[80vh] items-center justify-center px-4 py-12">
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
						required
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
				</div>

				{/* Receipt URL */}
				<div className="mt-4 space-y-2">
					<label className="text-sm font-medium text-gray-300">
						Upload Front Side of the Recipt
					</label>
					{/* <label className="text-sm font-medium text-gray-300">Receipt Image URL</label> */}
					<Input
						type="file"
						accept="image/*"
						onChange={(e) =>
							setFile(
								e.target.files?.[0] ? [...(file || []), e.target.files[0]] : file
							)
						}
						disabled={loading}
						required
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
					{file?.[0] && (
						<p className="text-xs text-gray-400">
							Selected: {file[0].name} ({(file[0].size / 1024).toFixed(1)} KB)
						</p>
					)}
				</div>
				<div className="mt-4 space-y-2">
					<label className="text-sm font-medium text-gray-300">
						Upload Back Side of the Recipt
					</label>
					{/* <label className="text-sm font-medium text-gray-300">Receipt Image URL</label> */}
					<Input
						type="file"
						accept="image/*"
						onChange={(e) =>
							setFile(
								e.target.files?.[0] ? [...(file || []), e.target.files[0]] : file
							)
						}
						disabled={loading}
						required
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
					{file?.[1] && (
						<p className="text-xs text-gray-400">
							Selected: {file[1].name} ({(file[1].size / 1024).toFixed(1)} KB)
						</p>
					)}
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
						required
						className="border-gray-700 bg-gray-800 text-white focus-visible:ring-emerald-500"
					/>
					{registerdUser?.amount_to_be_paid !== undefined && (
						<p
							className={`text-xs ${
								formData.amountPaid > (registerdUser?.amount_to_be_paid ?? 0)
									? "text-red-400"
									: "text-gray-400"
							}`}
						>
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

				<div className="mt-4 rounded-lg border border-yellow-400 bg-yellow-50/10 p-3 text-center text-xs text-yellow-400">
					⚠️ After submission, your payment will be reviewed by an admin. Verification may
					take <span className="font-semibold">48–72 hours</span>.
				</div>
			</form>
		</div>
	);
};

export default OfflinePaymentPage;
