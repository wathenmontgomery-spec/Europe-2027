import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { DECISION_DEADLINES } from '../data/tripData';
import { computeCountdown, formatEstClock } from '../hooks/useEstCountdown';
import { TabId } from '../types';

interface UrgencyBannerProps {
  nowMs: number;
  completedDeadlines: Record<string, boolean>;
  onNavigateTab: (tab: TabId) => void;
  onOpenShare: () => void;
}

export const UrgencyBanner: React.FC<UrgencyBannerProps> = ({
  nowMs,
  completedDeadlines,
  onNavigateTab,
  onOpenShare,
}) => {
  const nextDeadline = DECISION_DEADLINES.find((d) => !completedDeadlines[d.id]);
  const estClock = formatEstClock(nowMs);

  if (!nextDeadline) {
    return (
      <header className="sticky top-0 z-40 safe-top border-b border-white/10 bg-charcoal text-linen">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Check className="h-4 w-4 shrink-0 text-emerald-300 stroke-[1.75]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-medium tracking-wide sm:text-sm">
                All {DECISION_DEADLINES.length} Trip Milestones Confirmed
              </p>
              <p className="text-[11px] font-light text-linen/65">
                EST Reference · {estClock}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-sm border border-linen/30 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-linen transition hover:bg-linen hover:text-charcoal"
          >
            Share Picks
          </button>
        </div>
      </header>
    );
  }

  const cd = computeCountdown(nextDeadline.isoTimestamp, nowMs);
  const dotColor =
    cd.urgency === 'crimson' || cd.urgency === 'past'
      ? 'bg-rose-400 animate-subtle-pulse'
      : cd.urgency === 'amber'
      ? 'bg-amber-200'
      : 'bg-emerald-300';

  return (
    <header className="sticky top-0 z-40 safe-top border-b border-white/10 bg-charcoal text-linen">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigateTab(nextDeadline.targetTab)}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none"
        >
          <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-linen/65">
                Next Milestone
              </span>
              <span className="truncate text-xs font-normal tracking-wide text-linen sm:text-[13px]">
                {nextDeadline.shortTitle}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] font-light text-linen/80">
              <span className="font-normal tracking-wider text-white timer-nums">
                {cd.isPast ? 'Deadline Passed' : cd.formatted}
              </span>
              <span className="hidden text-linen/40 sm:inline">·</span>
              <span className="hidden text-linen/70 sm:inline">
                {nextDeadline.deadlineDisplay}
              </span>
              <span className="hidden text-linen/40 md:inline">·</span>
              <span className="hidden text-linen/60 md:inline">{estClock}</span>
            </div>
          </div>
          <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-linen/60 stroke-[1.5] sm:block" />
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          className="inline-flex min-h-[38px] shrink-0 items-center rounded-sm border border-linen/30 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-linen transition hover:bg-linen hover:text-charcoal sm:px-3.5 sm:text-[11px]"
          aria-label="Share My Picks with Wathen"
        >
          Share Picks
        </button>
      </div>
    </header>
  );
};
