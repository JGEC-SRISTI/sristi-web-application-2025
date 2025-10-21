import { env } from "@/constatnts/env";
import axios from "axios";

export async function createOrderId(amount: number, currency: string) {
	try {
		const response = await axios.post("/api/create-order", {
			amount: amount * 100, // Convert to paise
			currency: "INR",
		});

		env.ENV_STATE==="dev"&& console.log("Order Response:", response.data);
		return response.data.orderId;
	} catch (error) {
		env.ENV_STATE==="dev"&& console.error(error);
		throw new Error("Failed to create order");
	}
}
