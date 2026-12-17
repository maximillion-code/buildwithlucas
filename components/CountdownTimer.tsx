'use client';

import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetDate: string | Date;
  className?: string;
  dark?: boolean;
  precision?: number;
}

export default function CountdownTimer({
  targetDate,
  className = '',
  dark = false,
  precision = 0,
}: CountdownTimerProps) {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const target = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        clearInterval(interval);
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        setIsExpired(true);
        return;
      }

      const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hoursTotal = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutesTotal = Math.floor((diff / (1000 * 60)) % 60);
      const secondsTotal = Math.floor((diff / 1000) % 60);

      setDays(daysTotal);
      setHours(hoursTotal);
      setMinutes(minutesTotal);
      setSeconds(secondsTotal);
      setIsExpired(false);
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  if (isExpired) {
    return (
      <div className={`countdown-pill ${dark ? 'countdown-pill-dark' : ''} ${className}`}>
        <div className="flex justify-center gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gold">COMPLETED</div>
          </div>
        </div>
      </div>
    );
  }

  const pillClass = dark
    ? 'countdown-pill-dark'
    : 'countdown-pill';

  if (precision === 1) {
    return (
      <div className={`countdown-pill ${pillClass} ${className}`}>
        <div className="flex justify-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold">{days}</div>
            <div className="text-sm text-slate-600">Days</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{formatNumber(hours)}</div>
            <div className="text-sm text-slate-600">Hours</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{formatNumber(minutes)}</div>
            <div className="text-sm text-slate-600">Minutes</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`countdown-pill ${pillClass} ${className}`}>
      <div className="flex justify-center gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{days}</div>
          <div className="text-sm text-slate-600">Days</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{formatNumber(hours)}</div>
          <div className="text-sm text-slate-600">Hours</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{formatNumber(minutes)}</div>
          <div className="text-sm text-slate-600">Minutes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{formatNumber(seconds)}</div>
          <div className="text-sm text-slate-600">Seconds</div>
        </div>
      </div>
    </div>
  );
}