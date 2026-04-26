"use client";
import React, { useState, useEffect } from "react";

const TARGET_DATE = new Date();
TARGET_DATE.setDate(TARGET_DATE.getDate() + 30); // 30 days from now

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = TARGET_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimerBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="relative group">
        <div className="absolute inset-0 bg-gharco-accent/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative w-10 h-12 flex items-center justify-center bg-white/5 backdrop-blur-md rounded-md border border-white/10 shadow-lg">
          <span className="text-xl font-display text-gharco-cream font-bold">
            {value.toString().padStart(2, '0')}
          </span>
        </div>
      </div>
      <span className="mt-2 text-[6px] tracking-[0.2em] font-bold text-gharco-cream/30 uppercase">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex gap-2 justify-center">
      <TimerBox value={timeLeft.days} label="Days" />
      <TimerBox value={timeLeft.hours} label="Hours" />
      <TimerBox value={timeLeft.minutes} label="Minutes" />
      <TimerBox value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}
