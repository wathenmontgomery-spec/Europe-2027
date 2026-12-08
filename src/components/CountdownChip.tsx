import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { computeCountdown } from '../hooks/useEstCountdown';
import { PassportStamp } from './PassportStamp';

interface CountdownChipProps {
  isoTimestamp: string;
  nowMs: number;
  completed?: boolean;
  compact?: boolean;
}

export const CountdownChip: React.FC<CountdownChipProps> = ({
  isoTimestamp,
  nowMs,
  completed = false,
  compact = false,
}) => {
  if (completed) {
    return <PassportStamp label="Locked In ✓" tone="emerald" rotate="left" size="sm" />;
  }

  const cd = computeCountdown(isoTimestamp, nowMs);

  const badgeStyle =
    cd.urgency === 'crimson' || cd.urgency === 'past'
      ? 'bg-crimson-rail text-white animate-urgent-pulse shadow-sm'
      : cd.urgency === 'amber'
      ? 'bg-brass-luggage text-white shadow-sm'
      : 'bg-emerald-york text-white shadow-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold timer-nums ${badgeStyle} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
      }`}
      aria-live="off"
    >
      {cd.urgency === 'crimson' || cd.urgency === 'past' ? (
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{cd.isPast ? 'PAST DUE · LOCK ASAP' : cd.formatted}</span>
    </span>
  );
};
