export interface RazorpayOptions {
	key: string | undefined;
	amount: number;
	currency: string;
	name: string;
	description: string;
	order_id: string;
	handler: (response: RazorpaySuccessResponse) => void;
	prefill: {
		name: { name: string | undefined };
		email: { email: string | undefined };
	};
	theme: {
		color: string;
	};
}

export interface RazorpaySuccessResponse {
	razorpay_payment_id: string;
	razorpay_order_id: string;
	razorpay_signature: string;
}

export interface RazorpayErrorResponse {
	error: {
		code: string;
		description: string;
		source: string;
		step: string;
		reason: string;
		metadata: {
			payment_id?: string;
			order_id?: string;
		};
	};
}

// Define all possible Razorpay event responses
export type RazorpayEventResponse =
	| RazorpaySuccessResponse
	| RazorpayErrorResponse
	| { action: string; [key: string]: unknown }; // For other events

// Specific event callbacks
export type RazorpayEventCallbacks = {
	"payment.failed": (response: RazorpayErrorResponse) => void;
	"payment.success": (response: RazorpaySuccessResponse) => void;
	"modal.close": (response: { reason: string; step: string }) => void;
	"otp.submit": (response: { otp: string }) => void;
};

export type RazorpayEvent = keyof RazorpayEventCallbacks;

export interface RazorpayInstance {
	open: () => void;
	close: () => void;
	on: <T extends RazorpayEvent>(event: T, callback: RazorpayEventCallbacks[T]) => void;
}

// Extend Window interface
declare global {
	interface Window {
		Razorpay: {
			new (options: RazorpayOptions): RazorpayInstance;
		};
	}
}
