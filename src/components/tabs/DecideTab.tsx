import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ClipboardCopy,
  ExternalLink,
  Mail,
  MessageSquare,
  Share,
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
    <div>
      {/* One-Tap Share Summary */}
      <section id="share-hub" className="pb-9 border-b border-stone-hairline">
        <div className="max-w-2xl">
          <p className="brochure-eyebrow text-pine">
            Direct Share · Works Over Ship Wi-Fi
          </p>
          <h1 className="mt-2 font-display text-4xl font-light text-charcoal sm:text-5xl">
            Share Your Selections
          </h1>
          <p className="mt-2 font-editorial text-lg font-light italic text-graphite">
            Review your compiled flight, hotel, London itinerary, and dining choices, then
            send them directly to Wathen in a single tap.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="nikki-note"
              className="brochure-eyebrow block"
            >
              Optional Personal Note (Appended to Message)
            </label>
            <textarea
              id="nikki-note"
              rows={2}
              value={selections.nikkiNote}
              onChange={(e) => onChangeNote(e.target.value)}
              placeholder="Add any preference or timing note before sending..."
              className="mt-2 w-full rounded-sm border border-stone-hairline bg-paper px-4 py-3 text-base font-light text-charcoal placeholder:text-stone-muted focus:border-pine focus:outline-none"
            />
          </div>

          <div>
            <p className="brochure-eyebrow mb-2">Compiled Itinerary Summary</p>
            <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words border-y border-stone-hairline bg-paper p-5 font-sans text-xs font-light leading-relaxed text-charcoal sm:text-sm">
              {summaryText}
            </pre>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <a
              href={getSmsHref(summaryText)}
              className="flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-pine px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-pine-dark"
            >
              <MessageSquare className="h-4 w-4 shrink-0 stroke-[1.5]" />
              <span>Send via iMessage</span>
            </a>

            <a
              href={getMailtoHref(summaryText)}
              className="flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-charcoal px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-linen transition hover:bg-pine"
            >
              <Mail className="h-4 w-4 shrink-0 stroke-[1.5]" />
              <span>Send via Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={`flex min-h-[50px] items-center justify-center gap-2 rounded-sm border px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] transition ${
                copied
                  ? 'border-pine bg-pine-tint text-pine'
                  : 'border-charcoal bg-paper text-charcoal hover:bg-stone-soft'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0 stroke-[1.75]" />
                  <span>Copied Summary ✓</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-4 w-4 shrink-0 stroke-[1.5]" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Master Decision Schedule */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Live EST Timers · America/New_York
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Booking Schedule &amp; Deadlines
            </h2>
            <p className="mt-1 text-xs font-light text-stone-muted">
              Current EST Reference · <span className="timer-nums">{estClock}</span>
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.16em] text-pine">
            {completedCount}/{DECISION_DEADLINES.length} Confirmed ({pct}%)
          </span>
        </div>

        <div className="mt-4 h-[2px] w-full bg-stone-hairline">
          <div
            className="h-full bg-pine transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 divide-y divide-stone-hairline border-b border-stone-hairline">
          {DECISION_DEADLINES.map((item) => {
            const done = Boolean(selections.completedDeadlines[item.id]);
            return (
              <div key={item.id} className="flex items-start gap-4 py-5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  onClick={() => onToggleDeadline(item.id)}
                  aria-label={`Mark "${item.title}" as confirmed`}
                  className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition ${
                    done
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-hairline bg-paper text-transparent hover:border-pine'
                  }`}
                >
                  <Check className="h-4 w-4 stroke-[2]" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-medium uppercase tracking-[0.18em] ${
                        (item.priorityNumber <= 2 ||
                          item.priorityLabel.includes('Mandatory') ||
                          item.priorityLabel.includes('Alert')) &&
                        !done
                          ? 'text-bordeaux'
                          : 'text-stone-muted'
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
                    className={`mt-1.5 font-display text-2xl font-normal text-charcoal ${
                      done ? 'line-through opacity-50' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-normal tracking-wide text-pine">
                    Cutoff · {item.deadlineDisplay}
                  </p>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
                    {item.whyItMatters}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-5 text-xs">
                    <button
                      type="button"
                      onClick={() => onNavigateTab(item.targetTab)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-charcoal underline underline-offset-4 hover:text-pine"
                    >
                      <span>View Section</span>
                      <ArrowRight className="h-3 w-3 stroke-[1.5]" />
                    </button>
                    {item.actionUrl && (
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 font-normal uppercase tracking-[0.14em] text-graphite underline underline-offset-4 hover:text-charcoal"
                      >
                        <span>{item.actionLabel}</span>
                        <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet iOS Offline Tip */}
      <section className="brochure-section">
        <div className="border-l border-pine pl-5">
          <p className="brochure-eyebrow text-pine">Offline Reading on iPhone Safari</p>
          <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
            Tap Safari&apos;s{' '}
            <span className="inline-flex items-center gap-1 font-normal text-charcoal">
              <Share className="h-3.5 w-3.5 stroke-[1.5]" /> Share
            </span>{' '}
            icon and choose <strong className="font-medium text-charcoal">Add to Home Screen</strong>.
            All editorial imagery, timetables, maps, and countdowns cache automatically so
            this brochure opens seamlessly even without ship Wi-Fi.
          </p>
        </div>
      </section>
    </div>
  );
};
