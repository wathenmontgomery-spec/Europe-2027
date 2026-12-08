import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isPast: boolean;
  urgency: 'emerald' | 'amber' | 'crimson' | 'past';
  formatted: string;
}

const pad2 = (n: number): string => String(Math.max(0, Math.floor(n))).padStart(2, '0');

export function computeCountdown(isoTimestamp: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(isoTimestamp);
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: diff,
      isPast: true,
      urgency: 'past',
      formatted: '00d 00h 00m 00s',
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hoursRemaining = diff / (1000 * 60 * 60);
  let urgency: CountdownParts['urgency'] = 'emerald';
  if (hoursRemaining < 6) {
    urgency = 'crimson';
  } else if (hoursRemaining < 24) {
    urgency = 'amber';
  }

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isPast: false,
    urgency,
    formatted: `${pad2(days)}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`,
  };
}

export function formatEstClock(nowMs: number): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    }).format(new Date(nowMs));
  } catch {
    return new Date(nowMs).toUTCString();
  }
}

export function useLiveNow(): number {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return nowMs;
}
