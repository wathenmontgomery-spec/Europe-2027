import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Send } from 'lucide-react';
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
      <header className="sticky top-0 z-40 safe-top bg-emerald-york text-white shadow-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-200" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold leading-tight">
                All 7 Milestones Locked In — Wheels Up Ready!
              </p>
              <p className="text-[11px] text-emerald-100/90">
                EST Clock: {estClock}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-emerald-york shadow-sm transition hover:bg-emerald-50 active:scale-95"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Text Picks</span>
          </button>
        </div>
      </header>
    );
  }

  const cd = computeCountdown(nextDeadline.isoTimestamp, nowMs);
  const bgClass =
    cd.urgency === 'crimson' || cd.urgency === 'past'
      ? 'bg-crimson-rail'
      : cd.urgency === 'amber'
      ? 'bg-brass-luggage'
      : 'bg-emerald-york';

  return (
    <header className={`sticky top-0 z-40 safe-top text-white shadow-md transition-colors ${bgClass}`}>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3.5 py-2 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigateTab(nextDeadline.targetTab)}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none"
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 ${
              cd.urgency === 'crimson' || cd.urgency === 'past' ? 'animate-urgent-pulse' : ''
            }`}
          >
            <Clock className="h-4 w-4 text-white" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="rounded bg-black/25 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                {nextDeadline.priorityLabel}
              </span>
              <span className="truncate text-xs font-bold sm:text-sm">
                {nextDeadline.shortTitle}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-white/95">
              <span className="font-extrabold tracking-tight timer-nums sm:text-xs">
                {cd.isPast ? 'DEADLINE PASSED — LOCK ASAP' : cd.formatted}
              </span>
              <span className="hidden text-white/75 sm:inline">•</span>
              <span className="hidden text-white/90 sm:inline">
                Due {nextDeadline.deadlineDisplay}
              </span>
              <span className="hidden text-white/75 md:inline">•</span>
              <span className="hidden text-white/80 md:inline">
                Now: {estClock}
              </span>
            </div>
          </div>
          <ArrowRight className="hidden h-4 w-4 shrink-0 text-white/80 sm:block" />
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-ink shadow-sm transition hover:bg-slate-100 active:scale-95"
          aria-label="Text My Picks to Wathen"
        >
          <Send className="h-3.5 w-3.5 text-emerald-york" />
          <span className="sm:hidden">Send</span>
          <span className="hidden sm:inline">Text My Picks</span>
        </button>
      </div>
    </header>
  );
};
