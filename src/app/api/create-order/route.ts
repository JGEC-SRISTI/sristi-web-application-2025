import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

export type OrderBody = {
	amount: number;
	currency: string;
};

export async function POST(request: NextRequest) {
	const key_id = process.env.RAZORPAY_KEY_ID;
	const key_secret = process.env.RAZORPAY_KEY_SECRET;

	if (!key_id || !key_secret) {
		console.error("Razorpay keys not configured");
		return NextResponse.json(
			{ error: "Payment service temporarily unavailable" },
			{ status: 503 }
		);
	}

	const razorpay = new Razorpay({
		key_id,
		key_secret,
	});

	try {
		const { amount, currency }: OrderBody = await request.json();
		if (!amount) {
			return NextResponse.json({ message: `Amount is required` }, { status: 400 });
		}

		const options = {
			amount,
			currency: currency || "INR",
			receipt: `Sristi#${Date.now()}`,
		};

		const order = await razorpay.orders.create(options);
		console.log("Order Created Successfully");

		return NextResponse.json({ orderId: order.id }, { status: 200 });
	} catch (error) {
		return NextResponse.json({ message: "Server Error", error }, { status: 500 });
	}
}
