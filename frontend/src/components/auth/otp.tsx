"use client";

import classNames from "classnames";
import React, { useRef, useState, useEffect } from "react";

const InputBox = React.forwardRef<
	HTMLInputElement,
	{
		value: string;
		onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
		onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
		onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
	}
>(({ value, onChange, onKeyDown, onPaste }, ref) => {
	return (
		<input
			ref={ref}
			type="text"
			maxLength={1}
			value={value}
			onChange={onChange}
			onKeyDown={onKeyDown}
			onPaste={onPaste}
			className="h-10 w-10 rounded-md border-2 border-gray-300 text-center text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	);
});

InputBox.displayName = "InputBox";

interface OTPInputProps {
	onOtpSubmit: (otp: string) => Promise<void>;
	onResend: () => Promise<boolean>;
}

const OTPInput = ({ onOtpSubmit, onResend }: OTPInputProps) => {
	const [otp, setOtp] = useState(new Array(9).fill(""));
	const [timer, setTimer] = useState(5); // 5 minutes in seconds
	const [isTimerActive, setIsTimerActive] = useState(true);
	const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

	useEffect(() => {
		let interval: NodeJS.Timeout;
		if (isTimerActive && timer > 0) {
			interval = setInterval(() => {
				setTimer((prevTimer) => prevTimer - 1);
			}, 1000);
		} else if (timer === 0) {
			setIsTimerActive(false);
		}
		return () => clearInterval(interval);
	}, [isTimerActive, timer]);

	const handleChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^[a-zA-Z0-9]?$/.test(value)) {
			const newOtp = [...otp];
			newOtp[index] = value.toUpperCase();
			setOtp(newOtp);

			// Move to next input if a character is entered
			if (value && index < 7) {
				inputRefs.current[index + 1]?.focus();
			}
		}
	};

	const handleKeyDown = (index: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Backspace" && !otp[index] && index > 0) {
			// Move to previous input on backspace if current is empty
			inputRefs.current[index - 1]?.focus();
		}
	};

	const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
		e.preventDefault();
		const paste = e.clipboardData.getData("text");
		const pasteChars = paste.replace(/[^a-zA-Z0-9]/g, "").split("");
		if (pasteChars.length > 0) {
			const newOtp = [...otp];
			let currentFocus = 0;
			for (let i = 0; i < Math.min(pasteChars.length, 8); i++) {
				newOtp[i] = pasteChars[i].toUpperCase();
				currentFocus = i;
			}
			setOtp(newOtp);
			if (currentFocus < 7) {
				inputRefs.current[currentFocus + 1]?.focus();
			} else {
				inputRefs.current[currentFocus]?.focus();
			}
		}
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const enteredOtp = otp.join("");
		if (enteredOtp.length === 8) {
			onOtpSubmit(enteredOtp);
		} else {
			console.log("Please fill all OTP fields.");
		}
	};

	const handleResend = async () => {
		const success = await onResend();
		if (success) {
			setTimer(300);
			setIsTimerActive(true);
		}
	};

	const formatTime = (seconds: number) => {
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = seconds % 60;
		return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
			.toString()
			.padStart(2, "0")}`;
	};

	const isSubmitDisabled = otp.join("").length !== 8;

	return (
		<div
			className={classNames(
				"grid w-full grid-rows-[auto_1fr_auto_auto] place-content-center"
			)}
		>
			<p className="my-2 text-center text-gray-600">
				Please enter the 9-character OTP sent to your email.
			</p>
			<form onSubmit={handleSubmit} className="flex flex-col items-center">
				<div className="my-3 flex items-center justify-center space-x-2">
					{[0, 1].map((group) => (
						<React.Fragment key={group}>
							<div className="flex space-x-1">
								{[0, 1, 2, 3].map((box) => {
									const index = group * 4 + box;
									return (
										<InputBox
											key={index}
											ref={(el) => {
												inputRefs.current[index] = el;
											}}
											value={otp[index]}
											onChange={handleChange(index)}
											onKeyDown={handleKeyDown(index)}
											onPaste={handlePaste}
										/>
									);
								})}
							</div>
							{group < 1 && (
								<span className="text-xl font-semibold text-gray-500">-</span>
							)}
						</React.Fragment>
					))}
				</div>

				<div className="my-2 text-center text-sm text-gray-600">
					{isTimerActive ? (
						<p>
							Resend OTP in <span className="font-semibold">{formatTime(timer)}</span>
						</p>
					) : (
						<button type="button" onClick={handleResend} className="hover:underline">
							Resend OTP
						</button>
					)}
				</div>
				<button
					type="submit"
					disabled={isSubmitDisabled}
					className={classNames(
						"w-full rounded-md px-4 py-2 text-white transition-colors",
						{
							"bg-blue-500 hover:bg-blue-600": !isSubmitDisabled,
							"cursor-not-allowed bg-black bg-blend-color-burn": isSubmitDisabled,
						}
					)}
				>
					Submit
				</button>
			</form>
		</div>
	);
};

export default OTPInput;
