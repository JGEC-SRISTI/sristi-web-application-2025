import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const MatrixCountdown2 = () => {
    const targetDate = new Date('2025-11-26T00:00:00');
    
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
      const formatNumber = (num: number) => num.toString().padStart(2, '0');
    
	return (
		<div className="flex items-end justify-center space-x-2 md:space-x-4 font-[sharemono] text-green-500">
			<div className="flex flex-col items-center">
				<span className="md:text2xl text-xl font-bold">{formatNumber(timeLeft.days)}</span>
				<span className="text-sm tracking-widest uppercase">Days</span>
			</div>
			<span className="text-4xl">:</span>
			<div className="flex flex-col items-center">
				<span className="md:text2xl text-xl font-bold">{formatNumber(timeLeft.hours)}</span>
				<span className="text-sm tracking-widest uppercase">Hours</span>
			</div>
			<span className="text-4xl">:</span>
			<div className="flex flex-col items-center">
				<span className="md:text2xl text-xl font-bold">{formatNumber(timeLeft.minutes)}</span>
				<span className="text-sm tracking-widest uppercase">Minutes</span>
			</div>
			<span className="text-4xl">:</span>
			<div className="flex flex-col items-center text-lime-300">
				<span className="md:text2xl text-xl font-bold">{formatNumber(timeLeft.seconds)}</span>
				<span className="text-sm tracking-widest uppercase">Seconds</span>
			</div>
		</div>
	);
};

export default MatrixCountdown2;
