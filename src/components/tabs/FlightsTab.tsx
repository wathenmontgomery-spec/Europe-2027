import React from 'react';
import { Check, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  DECISION_DEADLINES,
  FLIGHT_PRICING,
  NIKKI_SKYMILES_MASKED,
  VERIFIED_LINKS,
  WATHEN_RETURN_OPTIONS,
} from '../../data/tripData';
import {
  FlightDateOption,
  SeatingOption,
  TripSelections,
  WathenReturnOption,
} from '../../types';
import { CountdownChip } from '../CountdownChip';
import { EditorialImage } from '../EditorialImage';
import { PassportStamp } from '../PassportStamp';

interface FlightsTabProps {
  selections: TripSelections;
  nowMs: number;
  onChangeFlightDate: (date: FlightDateOption) => void;
  onChangeSeating: (seating: SeatingOption) => void;
  onChangeWathenReturn: (ret: WathenReturnOption) => void;
  onToggleDeadline: (id: string) => void;
  onOpenShare: () => void;
}

export const FlightsTab: React.FC<FlightsTabProps> = ({
  selections,
  nowMs,
  onChangeFlightDate,
  onChangeSeating,
  onChangeWathenReturn,
  onToggleDeadline,
  onOpenShare,
}) => {
  const flightDeadline = DECISION_DEADLINES[0];
  const isFlightLocked = Boolean(selections.completedDeadlines[flightDeadline.id]);
  const pricing =
    FLIGHT_PRICING.matrix[selections.flightDate][selections.seatingTier];
  const isFriRecommended = selections.flightDate === 'fri-jan-8';
  const selectedReturn =
    WATHEN_RETURN_OPTIONS.find((r) => r.id === selections.wathenReturn) ??
    WATHEN_RETURN_OPTIONS[0];

  return (
    <div>
      {/* Brochure Masthead & Hero */}
      <section className="pb-8 border-b border-stone-hairline">
        <div className="mb-5 text-center sm:mb-7">
          <p className="brochure-eyebrow">
            Montgomery Family · January 8–15, 2027
          </p>
          <h1 className="mt-2 font-display text-4xl font-light tracking-tight text-charcoal sm:text-6xl">
            Yorkshire &amp; London
          </h1>
          <p className="mx-auto mt-2 max-w-xl font-editorial text-lg font-light italic text-graphite sm:text-2xl">
            University of Bradford spring arrival, a three-night Leeds base, and a winter
            sojourn in London.
          </p>
        </div>

        <EditorialImage
          slug="westminster-twilight"
          alt="Palace of Westminster, Big Ben, and the River Thames illuminated at crisp winter twilight"
          eager
          aspectClass="aspect-[16/10] sm:aspect-[16/8]"
          eyebrow="Washington Dulles (IAD) — London Heathrow (LHR)"
          caption="Nonstop Transatlantic Crossing"
        />
      </section>

      {/* Editorial Pull-Note & Tonight's Milestone */}
      <section className="brochure-section">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-xl space-y-2 border-l border-pine pl-5">
            <p className="brochure-eyebrow text-pine">
              {flightDeadline.priorityLabel} · {flightDeadline.deadlineDisplay}
            </p>
            <h2
              className={`font-display text-2xl font-normal text-charcoal sm:text-3xl ${
                isFlightLocked ? 'line-through opacity-55' : ''
              }`}
            >
              {flightDeadline.title}
            </h2>
            <p className="text-sm font-light leading-relaxed text-graphite">
              {flightDeadline.whyItMatters}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
            <CountdownChip
              isoTimestamp={flightDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={isFlightLocked}
            />
            <button
              type="button"
              onClick={() => onToggleDeadline(flightDeadline.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                isFlightLocked
                  ? 'border-pine bg-pine-tint text-pine'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              <Check className="h-3.5 w-3.5 stroke-[1.75]" />
              <span>{isFlightLocked ? 'Flights Confirmed' : 'Mark Confirmed'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Flight Configuration: Date & Cabin */}
      <section className="brochure-section space-y-8" aria-labelledby="outbound-heading">
        <div>
          <p className="brochure-eyebrow">01 · Departure Date</p>
          <h2
            id="outbound-heading"
            className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl"
          >
            Select Outbound Crossing
          </h2>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <button
              type="button"
              onClick={() => onChangeFlightDate('fri-jan-8')}
              aria-pressed={selections.flightDate === 'fri-jan-8'}
              className={`flex min-h-[124px] flex-col justify-between p-5 text-left transition ${
                selections.flightDate === 'fri-jan-8'
                  ? 'bg-paper ring-1 ring-inset ring-pine/30'
                  : 'bg-transparent hover:bg-paper/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-pine">
                    Recommended · Save $610
                  </span>
                  <p className="mt-1 font-display text-2xl font-normal text-charcoal">
                    Fri, Jan 8 — Fri, Jan 15
                  </p>
                </div>
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selections.flightDate === 'fri-jan-8'
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-muted'
                  }`}
                >
                  {selections.flightDate === 'fri-jan-8' && (
                    <Check className="h-3 w-3 stroke-[2.2]" />
                  )}
                </span>
              </div>
              <p className="mt-3 text-sm font-light text-graphite">
                Nikki &amp; Wathen two round-trips at{' '}
                <span className="font-medium text-charcoal">$1,949</span>, paired with
                Wathen IV&apos;s Main Cabin Classic round-trip. Adds a calm Sunday in
                Yorkshire before Monday campus arrival.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onChangeFlightDate('sat-jan-9')}
              aria-pressed={selections.flightDate === 'sat-jan-9'}
              className={`flex min-h-[124px] flex-col justify-between p-5 text-left transition ${
                selections.flightDate === 'sat-jan-9'
                  ? 'bg-paper ring-1 ring-inset ring-pine/30'
                  : 'bg-transparent hover:bg-paper/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-graphite">
                    +$610 vs. Friday
                  </span>
                  <p className="mt-1 font-display text-2xl font-normal text-charcoal">
                    Sat, Jan 9 — Fri, Jan 15
                  </p>
                </div>
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selections.flightDate === 'sat-jan-9'
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-muted'
                  }`}
                >
                  {selections.flightDate === 'sat-jan-9' && (
                    <Check className="h-3 w-3 stroke-[2.2]" />
                  )}
                </span>
              </div>
              <p className="mt-3 text-sm font-light text-graphite">
                Nikki &amp; Wathen two round-trips at{' '}
                <span className="font-medium text-charcoal">$2,559</span>, paired with
                Wathen IV&apos;s Main Cabin Classic round-trip. Arrives Sunday morning with
                a tighter turnaround into Monday arrival.
              </p>
            </button>
          </div>
        </div>

        <div>
          <p className="brochure-eyebrow">02 · Cabin Comfort</p>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Select Seating Class
          </h2>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <button
              type="button"
              onClick={() => onChangeSeating('econ-delight')}
              aria-pressed={selections.seatingTier === 'econ-delight'}
              className={`flex min-h-[112px] flex-col justify-between p-5 text-left transition ${
                selections.seatingTier === 'econ-delight'
                  ? 'bg-paper ring-1 ring-inset ring-pine/30'
                  : 'bg-transparent hover:bg-paper/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-pine">
                    Balanced Value · 34&quot; Pitch
                  </span>
                  <p className="mt-1 font-display text-2xl font-normal text-charcoal">
                    Economy + Economy Delight
                  </p>
                </div>
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selections.seatingTier === 'econ-delight'
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-muted'
                  }`}
                >
                  {selections.seatingTier === 'econ-delight' && (
                    <Check className="h-3 w-3 stroke-[2.2]" />
                  )}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-light text-graphite">
                Up to 34&quot; Virgin Atlantic legroom (comfortable for 6&apos;3&quot;
                height) with priority check-in and boarding.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onChangeSeating('premium-econ')}
              aria-pressed={selections.seatingTier === 'premium-econ'}
              className={`flex min-h-[112px] flex-col justify-between p-5 text-left transition ${
                selections.seatingTier === 'premium-econ'
                  ? 'bg-paper ring-1 ring-inset ring-pine/30'
                  : 'bg-transparent hover:bg-paper/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-graphite">
                    Dedicated Cabin · 38&quot; Pitch
                  </span>
                  <p className="mt-1 font-display text-2xl font-normal text-charcoal">
                    Full Premium Economy
                  </p>
                </div>
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selections.seatingTier === 'premium-econ'
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-muted'
                  }`}
                >
                  {selections.seatingTier === 'premium-econ' && (
                    <Check className="h-3 w-3 stroke-[2.2]" />
                  )}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-light text-graphite">
                Wider leather seating, elevated dining, and dedicated cabin ($4,642 for two
                round-trips on Fri Jan 8).
              </p>
            </button>
          </div>
        </div>

        {/* 03 · Wathen IV Round-Trip Return & Post-Semester Extension */}
        <div>
          <p className="brochure-eyebrow text-pine">
            03 · Wathen IV Round-Trip Return (Delta Main Cabin Classic · $0 Change Fee)
          </p>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Post-Semester Travel Extension
          </h2>
          <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
            Booking Wathen IV a round-trip ticket satisfies Heathrow Border Force &amp;
            Dulles check-in proof of return instantly—and often costs less than two
            one-ways. ISEP housing ends{' '}
            <span className="font-normal text-charcoal">May 31, 2027</span>; his 6-month UK
            visitor stay allows returning anytime in June (with $0 Delta change fees if
            plans evolve).
          </p>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {WATHEN_RETURN_OPTIONS.map((opt, idx) => {
              const active = selections.wathenReturn === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeWathenReturn(opt.id)}
                  aria-pressed={active}
                  className={`flex min-h-[112px] flex-col justify-between p-4 text-left transition ${
                    idx >= 2 ? 'sm:border-t sm:border-stone-hairline' : ''
                  } ${
                    active
                      ? 'bg-paper ring-1 ring-inset ring-pine/30'
                      : 'bg-transparent hover:bg-paper/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-pine">
                        {opt.label} · {opt.extraDays}
                      </span>
                      <p className="mt-1 font-display text-xl font-normal text-charcoal">
                        {opt.dateLabel}
                      </p>
                    </div>
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? 'border-pine bg-pine text-white'
                          : 'border-stone-muted'
                      }`}
                    >
                      {active && <Check className="h-3 w-3 stroke-[2.2]" />}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-light leading-relaxed text-graphite">
                    {opt.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Fare Ledger (Open Architectural Grid, No Heavy Card Box) */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow">Live Airfare Summary · Nonstop IAD ↔ LHR</p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              {pricing.headline}
            </h2>
          </div>
          <PassportStamp
            label={
              pricing.deltaVsPrior2RT < 0
                ? `Saves $${Math.abs(pricing.deltaVsPrior2RT).toLocaleString()}`
                : 'Premium Cabin'
            }
            tone={pricing.deltaVsPrior2RT < 0 ? 'emerald' : 'ink'}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="brochure-eyebrow">Nikki &amp; Wathen (2 RT)</p>
            <p className="mt-2 font-display text-4xl font-light text-charcoal">
              ${pricing.twoRT.toLocaleString()}
              {pricing.estimated && (
                <span className="ml-1.5 font-sans text-xs font-light text-graphite">
                  est.
                </span>
              )}
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              {pricing.deltaVsPrior2RT < 0
                ? `−$${Math.abs(pricing.deltaVsPrior2RT).toLocaleString()} vs. prior $3,040 quote`
                : `+$${pricing.deltaVsPrior2RT.toLocaleString()} vs. prior $3,040 economy quote`}
            </p>
          </div>

          <div className="p-5">
            <p className="brochure-eyebrow">Wathen IV (Round-Trip · PNR #2)</p>
            <p className="mt-2 font-display text-3xl font-light text-charcoal">
              Main Cabin Classic
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              Outbound {isFriRecommended ? 'Jan 8' : 'Jan 9'} → Return{' '}
              <span className="font-normal text-charcoal">{selectedReturn.dateLabel}</span>{' '}
              ($0 change fee · check live fare on Delta.com; prior 1-way ref $544)
            </p>
          </div>

          <div className="bg-pine-tint/55 p-5">
            <p className="brochure-eyebrow text-pine">Nikki &amp; Wathen 2-RT Base</p>
            <p className="mt-2 font-display text-4xl font-normal text-pine">
              ${pricing.twoRT.toLocaleString()}
            </p>
            <p className="mt-1 text-xs font-light text-pine">
              + Wathen IV Main Cabin Classic RT ({selectedReturn.label})
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm font-light leading-relaxed text-graphite">
          {pricing.cabinNote}
        </p>

        {/* Quiet 3-Option Reference Strip */}
        <div className="mt-6 grid gap-4 border-t border-stone-hairline pt-5 text-xs sm:grid-cols-3">
          <div>
            <p className="font-medium text-charcoal">Fri Jan 8 · Economy Delight (2 RT)</p>
            <p className="mt-0.5 font-light text-pine">$1,949 (−$1,091 vs. prior quote)</p>
          </div>
          <div>
            <p className="font-medium text-charcoal">Sat Jan 9 · Economy Delight (2 RT)</p>
            <p className="mt-0.5 font-light text-graphite">$2,559 (−$481 vs. prior quote)</p>
          </div>
          <div>
            <p className="font-medium text-charcoal">Fri Jan 8 · Premium Economy (2 RT)</p>
            <p className="mt-0.5 font-light text-graphite">$4,642 (38&quot; dedicated cabin)</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={VERIFIED_LINKS.googleFlights}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-pine px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-pine-dark sm:flex-none"
          >
            <span>Google Flights</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={VERIFIED_LINKS.virginAtlantic}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm border border-charcoal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:bg-charcoal hover:text-white sm:flex-none"
          >
            <span>Virgin Economy Delight</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
        </div>
      </section>

      {/* SkyMiles & Two-Reservation Booking Protocol */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="brochure-eyebrow">Booking Protocol · Delta.com</p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              SkyMiles &amp; Two-PNR Linking Guide
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 border-b border-stone-hairline pb-1 text-xs">
            <ShieldCheck className="h-4 w-4 text-pine stroke-[1.5]" />
            <span className="font-light text-graphite">Nikki&apos;s SkyMiles:</span>
            <span className="font-mono font-medium tracking-wider text-charcoal">
              {NIKKI_SKYMILES_MASKED}
            </span>
          </div>
        </div>

        <ol className="mt-6 divide-y divide-stone-hairline border-t border-stone-hairline">
          {[
            {
              step: '01',
              title: 'Ticket Two Separate Round-Trip Reservations on Delta.com',
              body: `Book using the Delta SkyMiles Amex with Nikki’s SkyMiles (${NIKKI_SKYMILES_MASKED}). Reservation 1 covers Nikki & Wathen round-trip (Jan 8–15); Reservation 2 covers Wathen IV as a Delta Main Cabin Classic round-trip (same outbound Jan 8 flight, returning ${selectedReturn.dateLabel} with $0 change fee—avoid Main Basic).`,
            },
            {
              step: '02',
              title: 'Select Virgin Atlantic Economy Delight Seating',
              body: 'Provides up to 34" pitch for comfortable overnight rest without the $2,693 jump to full Premium Economy.',
            },
            {
              step: '03',
              title: 'Request a Reservation Link (TCP) via Delta Messaging',
              body: 'Immediately after ticketing, message or call Delta to cross-reference both confirmation numbers so seats remain grouped during any schedule adjustments.',
            },
            {
              step: '04',
              title: 'Protected by Delta’s 24-Hour Risk-Free Cancellation',
              body: 'Target evening of Dec 8 ahead of the Wed, Dec 9 · 6:00 AM EST hard cutoff—retaining a full 24-hour refund grace period if Wathen IV adjusts his June return preference.',
            },
          ].map((item) => (
            <li key={item.step} className="grid gap-2 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-display text-xl font-light text-pine">{item.step}</span>
              <div>
                <h3 className="font-sans text-sm font-medium text-charcoal">{item.title}</h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-charcoal px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-linen transition hover:bg-pine sm:w-auto"
          >
            Share My Selections with Wathen
          </button>
        </div>
      </section>
    </div>
  );
};
