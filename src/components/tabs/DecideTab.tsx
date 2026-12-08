import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  Mail,
  MessageSquare,
  Share,
  Smartphone,
} from 'lucide-react';
import { DECISION_DEADLINES } from '../../data/tripData';
import { formatEstClock } from '../../hooks/useEstCountdown';
import { TabId, TripSelections } from '../../types';
import {
  buildShareSummary,
  getMailtoHref,
  getSmsHref,
} from '../../utils/shareSummary';
import { CountdownChip } from '../CountdownChip';
import { PassportStamp } from '../PassportStamp';

interface DecideTabProps {
  selections: TripSelections;
  nowMs: number;
  onToggleDeadline: (id: string) => void;
  onChangeNote: (note: string) => void;
  onNavigateTab: (tab: TabId) => void;
}

export const DecideTab: React.FC<DecideTabProps> = ({
  selections,
  nowMs,
  onToggleDeadline,
  onChangeNote,
  onNavigateTab,
}) => {
  const [copied, setCopied] = useState(false);

  const completedCount = DECISION_DEADLINES.filter(
    (d) => selections.completedDeadlines[d.id]
  ).length;
  const pct = Math.round((completedCount / DECISION_DEADLINES.length) * 100);
  const summaryText = buildShareSummary(selections);
  const estClock = formatEstClock(nowMs);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      // Fallback for older iOS Safari / non-HTTPS local preview
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
    window.setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-5">
      {/* ONE-TAP ZERO-BACKEND SHARE HUB */}
      <section
        id="share-hub"
        className="overflow-hidden rounded-2xl border-2 border-emerald-york bg-white shadow-elevated"
      >
        <div className="bg-emerald-york p-4 text-white sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-200">
                One-Tap Zero-Backend Sharing · Works on Cruise Wi-Fi
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold leading-tight">
                Text My Picks to Wathen
              </h1>
              <p className="mt-0.5 font-editorial text-lg italic text-emerald-100">
                “(Send the Griswold Plan!)”
              </p>
            </div>
            <PassportStamp
              label="NIKKI APPROVED"
              tone="brass"
              rotate="right"
              className="bg-white/95"
            />
          </div>
        </div>

        <div className="p-4 sm:p-5">
          {/* Optional Note Input */}
          <label
            htmlFor="nikki-note"
            className="block text-xs font-extrabold uppercase tracking-wider text-slate-600"
          >
            Optional Quick Note From the Ship (Included in Text/Email)
          </label>
          <textarea
            id="nikki-note"
            rows={2}
            value={selections.nikkiNote}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="e.g., Lock Fri Jan 8 tonight! Love St. Pancras + Track 1 — see you when we dock!"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-mist/60 px-3.5 py-2.5 text-base text-ink placeholder:text-slate-400 focus:border-emerald-york focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-york/20"
          />

          {/* Live Compiled Preview */}
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Live Summary Preview (Auto-Updated From Your Taps)
            </p>
            <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-mist p-3.5 font-sans text-xs leading-relaxed text-ink sm:text-sm">
              {summaryText}
            </pre>
          </div>

          {/* 3 Big One-Tap Share Buttons */}
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <a
              href={getSmsHref(summaryText)}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-emerald-york px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-dark active:scale-[0.98]"
            >
              <MessageSquare className="h-5 w-5 shrink-0" />
              <span>Send via iMessage</span>
            </a>

            <a
              href={getMailtoHref(summaryText)}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
            >
              <Mail className="h-5 w-5 shrink-0" />
              <span>Send via Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-extrabold transition active:scale-[0.98] ${
                copied
                  ? 'border-emerald-york bg-emerald-light text-emerald-york'
                  : 'border-brass-luggage bg-brass-light text-brass-dark hover:bg-amber-100'
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>Copied Summary ✓</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-5 w-5 shrink-0" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* MASTER STAGED DECISION DEADLINES (ALL 7 TIMED IN EST) */}
      <section className="editorial-card p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-crimson-rail">
              Live EST Timers · America/New_York
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Master Decision Deadlines
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-slate-500">
              Reference EST Clock: <span className="timer-nums">{estClock}</span>
            </p>
          </div>
          <span className="rounded-full bg-emerald-york px-3 py-1 text-xs font-extrabold text-white">
            {completedCount}/{DECISION_DEADLINES.length} Locked In ({pct}%)
          </span>
        </div>

        {/* Progress Meter */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-emerald-york transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Timer State Legend */}
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-light px-2.5 py-1 text-emerald-york">
            <span className="h-2 w-2 rounded-full bg-emerald-york" /> &gt; 24h Safe
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brass-light px-2.5 py-1 text-brass-dark">
            <span className="h-2 w-2 rounded-full bg-brass-luggage" /> &lt; 24h Soon
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-crimson-light px-2.5 py-1 text-crimson-rail">
            <span className="h-2 w-2 rounded-full bg-crimson-rail" /> &lt; 6h Urgent Pulse
          </span>
        </div>

        {/* Stacked Mobile Cards for All 7 Deadlines */}
        <div className="mt-4 space-y-3">
          {DECISION_DEADLINES.map((item) => {
            const done = Boolean(selections.completedDeadlines[item.id]);
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 transition ${
                  done
                    ? 'border-emerald-york/30 bg-emerald-light/30'
                    : item.priorityNumber === 1
                    ? 'border-crimson-rail/40 bg-white shadow-sm'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    onClick={() => onToggleDeadline(item.id)}
                    aria-label={`Mark "${item.title}" as locked in`}
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition ${
                      done
                        ? 'border-emerald-york bg-emerald-york text-white'
                        : 'border-slate-300 bg-mist text-transparent hover:border-emerald-york'
                    }`}
                  >
                    <Check className="h-5 w-5 stroke-[2.8]" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          item.priorityNumber <= 2 && !done
                            ? 'bg-crimson-light text-crimson-rail'
                            : 'bg-mist text-slate-700'
                        }`}
                      >
                        {item.priorityLabel}
                      </span>
                      <CountdownChip
                        isoTimestamp={item.isoTimestamp}
                        nowMs={nowMs}
                        completed={done}
                        compact
                      />
                    </div>

                    <h3
                      className={`mt-1.5 text-base font-extrabold text-ink ${
                        done ? 'line-through opacity-60' : ''
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-brass-dark">
                      Hard Cutoff: {item.deadlineDisplay}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.whyItMatters}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigateTab(item.targetTab)}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-mist px-3 py-1.5 text-xs font-bold text-ink hover:bg-slate-200"
                      >
                        <span>Review Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      {item.actionUrl && (
                        <a
                          href={item.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-york hover:bg-emerald-light"
                        >
                          <span>{item.actionLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* iPHONE SAFARI OFFLINE PWA TIP */}
      <section className="editorial-card border-l-4 border-l-brass-luggage p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-light text-brass-dark">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-ink">
              Cruise Ship Offline Tip (iPhone Safari)
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              In Safari, tap the{' '}
              <span className="inline-flex items-center gap-0.5 font-bold text-ink">
                <Share className="h-3.5 w-3.5" /> Share
              </span>{' '}
              button → <strong>Add to Home Screen</strong>. Every photo, timer, SVG map, and
              checklist caches automatically on your phone so it loads instantaneously even
              when satellite Wi-Fi dips!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
