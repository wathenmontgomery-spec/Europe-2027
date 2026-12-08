import React from 'react';
import { Check, Clock } from 'lucide-react';
import { computeCountdown } from '../hooks/useEstCountdown';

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
    return (
      <span className="inline-flex items-center gap-1.5 rounded-sm border border-pine/30 bg-pine-tint px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-pine">
        <Check className="h-3 w-3 stroke-[2]" />
        <span>Confirmed</span>
      </span>
    );
  }

  const cd = computeCountdown(isoTimestamp, nowMs);

  const toneClasses =
    cd.urgency === 'crimson' || cd.urgency === 'past'
      ? 'border-bordeaux/40 bg-bordeaux-tint text-bordeaux animate-subtle-pulse'
      : cd.urgency === 'amber'
      ? 'border-charcoal/25 bg-stone-soft text-charcoal'
      : 'border-stone-hairline bg-paper text-graphite';

  const dotClasses =
    cd.urgency === 'crimson' || cd.urgency === 'past'
      ? 'bg-bordeaux'
      : cd.urgency === 'amber'
      ? 'bg-charcoal'
      : 'bg-pine';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border font-normal timer-nums ${toneClasses} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-[13px]'
      }`}
      aria-live="off"
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClasses}`} />
      <Clock className="h-3.5 w-3.5 shrink-0 opacity-60 stroke-[1.5]" aria-hidden="true" />
      <span className="tracking-wide">
        {cd.isPast ? 'Deadline Passed' : cd.formatted}
      </span>
    </span>
  );
};
