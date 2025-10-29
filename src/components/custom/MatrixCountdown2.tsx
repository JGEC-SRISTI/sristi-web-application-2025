import React, { useEffect, useState } from "react";

interface TimeLeft {
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
}

const MatrixCountdown2 = () => {
	const targetDate = new Date("2025-11-26T00:00:00");

	const calculateTimeLeft = (): TimeLeft => {
		const difference = +targetDate - +new Date();
		let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

		if (difference > 0) {
			timeLeft = {
				days: Math.floor(difference / (1000 * 60 * 60 * 24)),
				hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
				minutes: Math.floor((difference / 1000 / 60) % 60),
				seconds: Math.floor((difference / 1000) % 60),
			};
		}

		return timeLeft;
	};

	// State to hold the calculated time left
	const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

	useEffect(() => {
		// Set up a timer to update the countdown every second
		const timer = setInterval(() => {
			setTimeLeft(calculateTimeLeft());
		}, 1000);

		// Clean up the interval when the component is unmounted
		return () => clearInterval(timer);
	}, []); // Empty dependency array ensures this effect runs only once on mount

	// Helper function to format numbers with a leading zero
	const formatNumber = (num: number) => num.toString().padStart(2, "0");

	return (
		<div className="xs:space-x-1.5 flex items-end justify-center space-x-1 font-[sharemono] text-green-500 sm:space-x-2 md:space-x-4">
			<div className="flex flex-col items-center">
				<span className="xs:text-base text-sm font-bold sm:text-lg md:text-xl lg:text-2xl">
					{formatNumber(timeLeft.days)}
				</span>
				<span className="xs:text-[9px] text-[8px] tracking-widest uppercase sm:text-[10px] md:text-xs">
					Days
				</span>
			</div>
			<span className="xs:text-3xl text-2xl sm:text-3xl md:text-4xl">:</span>
			<div className="flex flex-col items-center">
				<span className="xs:text-base text-sm font-bold sm:text-lg md:text-xl lg:text-2xl">
					{formatNumber(timeLeft.hours)}
				</span>
				<span className="xs:text-[9px] text-[8px] tracking-widest uppercase sm:text-[10px] md:text-xs">
					Hours
				</span>
			</div>
			<span className="xs:text-3xl text-2xl sm:text-3xl md:text-4xl">:</span>
			<div className="flex flex-col items-center">
				<span className="xs:text-base text-sm font-bold sm:text-lg md:text-xl lg:text-2xl">
					{formatNumber(timeLeft.minutes)}
				</span>
				<span className="xs:text-[9px] text-[8px] tracking-widest uppercase sm:text-[10px] md:text-xs">
					Minutes
				</span>
			</div>
			<span className="xs:text-3xl text-2xl sm:text-3xl md:text-4xl">:</span>
			<div className="flex flex-col items-center text-lime-300">
				<span className="xs:text-base text-sm font-bold sm:text-lg md:text-xl lg:text-2xl">
					{formatNumber(timeLeft.seconds)}
				</span>
				<span className="xs:text-[9px] text-[8px] tracking-widest uppercase sm:text-[10px] md:text-xs">
					Seconds
				</span>
			</div>
		</div>
	);
};

export default MatrixCountdown2;
