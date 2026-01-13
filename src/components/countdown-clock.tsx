"use client";

import { useState, useEffect } from 'react';

// Target date: May 2, 2026 (Fantastic Four movie release)
const COUNTDOWN_TARGET = new Date("2026-05-02T00:00:00");

const TimeValue = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center w-24">
    <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-accent font-headline tracking-tighter">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-xs sm:text-sm text-muted-foreground uppercase tracking-widest mt-1">{label}</span>
  </div>
);

export function CountdownClock() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const calculateTimeLeft = () => {
      const difference = +COUNTDOWN_TARGET - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return newTimeLeft;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isClient) {
    return (
        <div className="grid grid-cols-4 gap-2 md:gap-4 text-center">
            <TimeValue value={0} label="Days" />
            <TimeValue value={0} label="Hours" />
            <TimeValue value={0} label="Minutes" />
            <TimeValue value={0} label="Seconds" />
        </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4 text-center">
      <TimeValue value={timeLeft.days} label="Days" />
      <TimeValue value={timeLeft.hours} label="Hours" />
      <TimeValue value={timeLeft.minutes} label="Minutes" />
      <TimeValue value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}
