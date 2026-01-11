'use client';

import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  eventDate: Date;
}

export default function CountdownTimer({ eventDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const eventTime = eventDate.getTime();
      const difference = eventTime - now;

      if (difference <= 0) {
        setIsLive(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
        setIsLive(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);

  if (isLive) {
    return (
      <div className="text-center">
        <div className="inline-block px-8 py-6 bg-red-600 dark:bg-red-700 text-white rounded-lg animate-pulse">
          <p className="text-2xl font-bold">🎉 EVENT IS LIVE! 🎉</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 md:p-6 text-center">
        <div className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
          {String(timeLeft.days).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-base text-gray-600 dark:text-gray-400 uppercase">Days</div>
      </div>
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 md:p-6 text-center">
        <div className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
          {String(timeLeft.hours).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-base text-gray-600 dark:text-gray-400 uppercase">Hours</div>
      </div>
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 md:p-6 text-center">
        <div className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
          {String(timeLeft.minutes).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-base text-gray-600 dark:text-gray-400 uppercase">Minutes</div>
      </div>
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 md:p-6 text-center">
        <div className="text-2xl md:text-5xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">
          {String(timeLeft.seconds).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-base text-gray-600 dark:text-gray-400 uppercase">Seconds</div>
      </div>
    </div>
  );
}
