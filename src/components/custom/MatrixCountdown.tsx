"use client"; // This directive makes it a client-side component

import { useState, useEffect } from 'react';

// Define the structure for our time left object
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const MatrixCountdown = () => {
  // Set the target date: November 26, 2025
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
    <div className="flex flex-col items-center justify-center text-green-500 font-[sharemono] p-4">
       
      <div className="z-10 text-center" style={{ textShadow: '0 0 8px #0f0' }}>
        <h1 className="text-2xl md:text-3xl uppercase tracking-widest mb-4 animate-pulse">
          Transmission Incoming
        </h1>
        <h2 className="text-xl md:text-2xl uppercase tracking-wider mb-4">
          Event Horizon: 26 NOV 2025
        </h2>
        
        <div className="flex justify-center items-end space-x-2 md:space-x-4">
          {/* Days */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-6xl font-bold">
              {formatNumber(timeLeft.days)}
            </span>
            <span className="text-sm md:text-lg uppercase tracking-widest">Days</span>
          </div>

          <span className="text-4xl md:text-6xl">:</span>

          {/* Hours */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-6xl font-bold">
              {formatNumber(timeLeft.hours)}
            </span>
            <span className="text-sm md:text-lg uppercase tracking-widest">Hours</span>
          </div>

          <span className="text-4xl md:text-6xl">:</span>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-6xl font-bold">
              {formatNumber(timeLeft.minutes)}
            </span>
            <span className="text-sm md:text-lg uppercase tracking-widest">Minutes</span>
          </div>

          <span className="text-3xl md:text-5xl">:</span>

          {/* Seconds */}
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-bold text-lime-400" style={{ textShadow: '0 0 10px #65a30d' }}>
              {formatNumber(timeLeft.seconds)}
            </span>
            <span className="text-sm uppercase tracking-widest">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatrixCountdown;