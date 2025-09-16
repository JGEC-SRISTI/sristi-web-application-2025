import React, { useId, useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/lib/register-user";
import { debounce } from "@/lib/debounce";
import OTPInput from "./otp"; // Assuming otp.tsx is in the same directory
import classNames from "classnames";
import { sendOTPEmail } from "@/lib/appwrite/mailer";
import { generateOtp } from "@/lib/generate-otp";

export default function SignupModal() {
	const id = useId();
	const [step, setStep] = useState<"register" | "otp">("register");
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [otp, setOtp] = useState<string | null>(null);

	const [userInput, dispatch] = React.useReducer(
		(
			state: { name: string; email: string; password: string },
			action: { field: "name" | "email" | "password"; value: string; reset?: boolean }
		) => {
			if (action.reset === true) {
				return { name: "", email: "", password: "" };
			}
			return { ...state, [action.field]: action.value };
		},
		{ name: "", email: "", password: "" }
	);

	const handleRegisterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setErrorMessage(null);
		try {
			console.log("Requesting OTP for:", userInput.email);
			const generatedOtp = generateOtp();
			const otpWithDashes = generatedOtp.replace(/(.{4})/g, "$1-").slice(0, -1);
			await sendOTPEmail(userInput.email, otpWithDashes);
			setOtp(generatedOtp);
			setStep("otp");
		} catch (error) {
			console.error("Failed to send OTP:", error);
			setErrorMessage("Failed to send OTP. Please try again.");
		}
	};

	const handleOtpSubmit = async (inputOtp: string) => {
		setErrorMessage(null);
		try {
			console.log("Verifying OTP:", inputOtp, "for user:", userInput);

			if (otp !== inputOtp) {
				console.log(otp);
				console.log(inputOtp);
				throw new Error("Invalid OTP");
			} else {
				// Here you would call the final registration endpoint
				// with all the user data and the OTP.
				await registerUser({
					name: userInput.name,
					email: userInput.email,
					password: userInput.password,
				});
				console.log("Registration successful!");
			}
			// Optionally close the dialog or redirect the user
		} catch (error) {
			console.error("OTP verification failed:", error);
			setErrorMessage("Invalid or expired OTP. Please try again.");
		}
	};

	const handleResendOtp = async () => {
		setErrorMessage(null);
		try {
			console.log("Resending OTP to:", userInput.email);
			const generatedOtp = generateOtp();
			await sendOTPEmail(userInput.email, generatedOtp);
			setOtp(generatedOtp);
			return true; // Indicate success to reset the timer in the child
		} catch (error) {
			console.error("Failed to resend OTP:", error);
			setErrorMessage("Failed to resend OTP. Please try again.");
			return false; // Indicate failure
		}
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="secondary" className="bg-amber-300 bg-top-right">
					Register Now
				</Button>
			</DialogTrigger>
			<DialogContent className="grid w-md max-w-[90%] grid-rows-[auto_1fr_auto_auto_auto_auto] place-content-center gap-4 md:w-lg">
				<div className="flex w-full flex-col items-center gap-2">
					<div
						className="flex size-11 shrink-0 items-center justify-center rounded-full border"
						aria-hidden="true"
					>
						<img src="/image.png" alt="logo" className="h-8 w-8 rounded-full" />
					</div>
					<DialogHeader>
						<DialogTitle className="sm:text-center">
							{step === "register" ? "Register for SRISTI 2025" : "Verify Your Email"}
						</DialogTitle>
						<DialogDescription className="sm:text-center">
							{step === "register"
								? "We just need a few details to get you started."
								: `An OTP has been sent to ${userInput.email}.`}
						</DialogDescription>
					</DialogHeader>
				</div>

				{/* {errorMessage && <p className="text-center text-sm text-red-500">{errorMessage}</p>} */}

				{step === "register" && (
					<form
						className={classNames(
							"space-y-5",
							"grid w-[calc(100%)] grid-cols-[1fr] grid-rows-[1fr_auto] place-content-center"
						)}
						onSubmit={handleRegisterSubmit}
					>
						<div className="grid w-full grid-rows-3 gap-y-3">
							<div className="min-w-full *:not-first:mt-2">
								<Label htmlFor={`${id}-name`}>Full name</Label>
								<Input
									className="w-full min-w-full"
									id={`${id}-name`}
									placeholder="Your name"
									type="text"
									required
									onChange={(e) => {
										debounce(() => {
											dispatch({ field: "name", value: e.target.value });
										}, 300)();
									}}
								/>
							</div>
							<div className="*:not-first:mt-2">
								<Label htmlFor={`${id}-email`}>Email</Label>
								<Input
									id={`${id}-email`}
									placeholder="yourmail@example.com"
									type="email"
									required
									onChange={(e) => {
										debounce(() => {
											dispatch({ field: "email", value: e.target.value });
										}, 300)();
									}}
								/>
							</div>
							<div className="*:not-first:mt-2">
								<Label htmlFor={`${id}-password`}>Password</Label>
								<Input
									id={`${id}-password`}
									placeholder="Enter your password"
									type="password"
									required
									onChange={(e) => {
										debounce(() => {
											dispatch({ field: "password", value: e.target.value });
										}, 300)();
									}}
								/>
							</div>
						</div>
						<Button type="submit" className="w-full">
							Register
						</Button>
					</form>
				)}

				{step === "otp" && (
					<OTPInput onOtpSubmit={handleOtpSubmit} onResend={handleResendOtp} />
				)}

				{step === "register" && (
					<>
						<div className="before:bg-border after:bg-border flex items-center gap-3 before:h-px before:flex-1 after:h-px after:flex-1">
							<span className="text-muted-foreground text-xs">Or</span>
						</div>

						<Button variant="outline">Continue with Google</Button>

						<p className="text-muted-foreground text-center text-xs">
							By signing up you agree to our{" "}
							<a className="underline hover:no-underline" href="#">
								Terms
							</a>
							.
						</p>
					</>
				)}

				{step === "otp" && (
					<Button variant="outline" onClick={() => setStep("register")}>
						Cancel
					</Button>
				)}
			</DialogContent>
		</Dialog>
	);
}
