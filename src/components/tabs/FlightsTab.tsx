import React from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Plane,
  ShieldCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';
import {
  DECISION_DEADLINES,
  FLIGHT_PRICING,
  NIKKI_SKYMILES_MASKED,
  VERIFIED_LINKS,
} from '../../data/tripData';
import { FlightDateOption, SeatingOption, TripSelections } from '../../types';
import { CountdownChip } from '../CountdownChip';
import { EditorialImage } from '../EditorialImage';
import { PassportStamp } from '../PassportStamp';

interface FlightsTabProps {
  selections: TripSelections;
  nowMs: number;
  onChangeFlightDate: (date: FlightDateOption) => void;
  onChangeSeating: (seating: SeatingOption) => void;
  onToggleDeadline: (id: string) => void;
  onOpenShare: () => void;
}

export const FlightsTab: React.FC<FlightsTabProps> = ({
  selections,
  nowMs,
  onChangeFlightDate,
  onChangeSeating,
  onToggleDeadline,
  onOpenShare,
}) => {
  const flightDeadline = DECISION_DEADLINES[0];
  const isFlightLocked = Boolean(selections.completedDeadlines[flightDeadline.id]);
  const pricing =
    FLIGHT_PRICING.matrix[selections.flightDate][selections.seatingTier];

  const isFriRecommended = selections.flightDate === 'fri-jan-8';

  return (
    <div className="space-y-5">
      {/* Editorial Hero */}
      <EditorialImage
        slug="westminster-twilight"
        alt="Palace of Westminster, Big Ben, and the River Thames illuminated at crisp winter twilight"
        eager
        aspectClass="aspect-[16/10] sm:aspect-[16/8]"
      >
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="rounded-full bg-emerald-york/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow">
            Jan 8–15, 2027 · Operation Drop Off Wathen IV
          </span>
        </div>
        <h1 className="font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
          Montgomery Family European Vacation
        </h1>
        <p className="mt-1.5 font-editorial text-lg italic leading-snug text-amber-100 sm:text-2xl">
          “Look Kids, Big Ben! Parliament! (And The Green at University of Bradford!)”
        </p>
      </EditorialImage>

      {/* Griswold Flights Callout */}
      <div className="editorial-card border-l-4 border-l-emerald-york p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              Griswold Flight Directive
            </p>
            <p className="mt-1 font-editorial text-xl font-semibold italic leading-snug text-ink sm:text-2xl">
              “Skip the Family Truckster — Fly Nonstop IAD → LHR in Economy Delight
              (6&apos;3&quot; Legroom Approved).”
            </p>
          </div>
          <PassportStamp
            label={`6'3" APPROVED`}
            sublabel="IAD → LHR"
            tone="emerald"
            rotate="right"
          />
        </div>
      </div>

      {/* Urgent Flight Decision Countdown Card */}
      <div className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-crimson-light px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-crimson-rail">
                {flightDeadline.priorityLabel}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                Due {flightDeadline.deadlineDisplay}
              </span>
            </div>
            <h2
              className={`mt-1.5 font-display text-lg font-bold text-ink sm:text-xl ${
                isFlightLocked ? 'line-through opacity-60' : ''
              }`}
            >
              {flightDeadline.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{flightDeadline.whyItMatters}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <CountdownChip
              isoTimestamp={flightDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={isFlightLocked}
            />
            <button
              type="button"
              onClick={() => onToggleDeadline(flightDeadline.id)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                isFlightLocked
                  ? 'border-emerald-york bg-emerald-light text-emerald-york'
                  : 'border-slate-300 bg-white text-ink hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isFlightLocked ? 'Booked & Locked' : 'Mark Flights Booked'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 1: Outbound Date Picker */}
      <section className="editorial-card p-4 sm:p-5" aria-labelledby="outbound-heading">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brass-luggage">
              Decision 1A · Pick Outbound Date
            </p>
            <h2 id="outbound-heading" className="font-display text-lg font-bold text-ink">
              Friday Jan 8 vs. Saturday Jan 9
            </h2>
          </div>
          <Plane className="h-5 w-5 text-emerald-york" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {/* Option 1: Fri Jan 8 */}
          <button
            type="button"
            onClick={() => onChangeFlightDate('fri-jan-8')}
            aria-pressed={selections.flightDate === 'fri-jan-8'}
            className={`relative flex min-h-[108px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
              selections.flightDate === 'fri-jan-8'
                ? 'border-emerald-york bg-emerald-light/45 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-emerald-york px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Recommended · Save $610
                </span>
                <p className="mt-1.5 text-base font-extrabold text-ink">
                  Fri, Jan 8 → Fri, Jan 15
                </p>
              </div>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                  selections.flightDate === 'fri-jan-8'
                    ? 'border-emerald-york bg-emerald-york text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {selections.flightDate === 'fri-jan-8' && <Check className="h-3.5 w-3.5" />}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-700">
              2 RT: <strong className="text-emerald-york">$1,949</strong> + Wathen IV 1-Way{' '}
              <strong>$544</strong>. Extra jet-lag buffer day in Leeds before Mon move-in!
            </p>
          </button>

          {/* Option 2: Sat Jan 9 */}
          <button
            type="button"
            onClick={() => onChangeFlightDate('sat-jan-9')}
            aria-pressed={selections.flightDate === 'sat-jan-9'}
            className={`relative flex min-h-[108px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
              selections.flightDate === 'sat-jan-9'
                ? 'border-emerald-york bg-emerald-light/45 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-brass-light px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brass-dark">
                  +$610 vs. Friday
                </span>
                <p className="mt-1.5 text-base font-extrabold text-ink">
                  Sat, Jan 9 → Fri, Jan 15
                </p>
              </div>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                  selections.flightDate === 'sat-jan-9'
                    ? 'border-emerald-york bg-emerald-york text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {selections.flightDate === 'sat-jan-9' && <Check className="h-3.5 w-3.5" />}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-700">
              2 RT: <strong>$2,559</strong> + Wathen IV 1-Way <strong>$544</strong>. Lands Sun
              morning, tighter sprint into Mon Jan 11 Bradford move-in.
            </p>
          </button>
        </div>

        {/* Step 2: Seating Tier Picker */}
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-brass-luggage">
            Decision 1B · Pick Cabin & Legroom
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onChangeSeating('econ-delight')}
              aria-pressed={selections.seatingTier === 'econ-delight'}
              className={`flex min-h-[96px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
                selections.seatingTier === 'econ-delight'
                  ? 'border-emerald-york bg-emerald-light/45 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-york px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" /> Smart Pick
                  </span>
                  <p className="mt-1 text-base font-extrabold text-ink">
                    Economy + Economy Delight
                  </p>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    selections.seatingTier === 'econ-delight'
                      ? 'border-emerald-york bg-emerald-york text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {selections.seatingTier === 'econ-delight' && (
                    <Check className="h-3.5 w-3.5" />
                  )}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-700">
                Up to <strong>34&quot; pitch</strong> on Virgin Atlantic (3&quot; extra legroom +
                priority check-in & boarding).
              </p>
            </button>

            <button
              type="button"
              onClick={() => onChangeSeating('premium-econ')}
              aria-pressed={selections.seatingTier === 'premium-econ'}
              className={`flex min-h-[96px] flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
                selections.seatingTier === 'premium-econ'
                  ? 'border-emerald-york bg-emerald-light/45 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                    Splurge Cabin
                  </span>
                  <p className="mt-1 text-base font-extrabold text-ink">
                    Full Premium Economy
                  </p>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    selections.seatingTier === 'premium-econ'
                      ? 'border-emerald-york bg-emerald-york text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {selections.seatingTier === 'premium-econ' && (
                    <Check className="h-3.5 w-3.5" />
                  )}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-700">
                <strong>38&quot; pitch</strong>, wider leather seat, prosecco welcome & dedicated
                cabin ($4,642 2-RT on Fri Jan 8).
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Boarding-Pass Live Total Summary Card */}
      <section className="editorial-card overflow-hidden p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-crimson-rail" />
            <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-crimson-rail">
              Live Boarding Pass Quote · Nonstop IAD ↔ LHR
            </span>
          </div>
          <PassportStamp
            label={
              pricing.deltaVsPrior2RT < 0
                ? `SAVE $${Math.abs(pricing.deltaVsPrior2RT).toLocaleString()}`
                : 'PREMIUM CABIN'
            }
            tone={pricing.deltaVsPrior2RT < 0 ? 'emerald' : 'brass'}
            rotate="right"
          />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-mist p-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Nikki & Wathen (2 RT)
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">
              ${pricing.twoRT.toLocaleString()}
              {pricing.estimated && (
                <span className="ml-1 text-xs font-semibold text-brass-luggage">est.</span>
              )}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {pricing.deltaVsPrior2RT < 0 ? (
                <span className="font-bold text-emerald-york">
                  −${Math.abs(pricing.deltaVsPrior2RT).toLocaleString()} vs. prior $3,040 quote
                </span>
              ) : (
                <span className="font-semibold text-brass-dark">
                  +${pricing.deltaVsPrior2RT.toLocaleString()} vs. prior $3,040 Econ quote
                </span>
              )}
            </p>
          </div>

          <div className="rounded-xl bg-mist p-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Wathen IV (1-Way Nonstop)
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">
              ${pricing.wathenOneWay.toLocaleString()}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Direct IAD → LHR (never via Ireland!)
            </p>
          </div>

          <div className="rounded-xl border-2 border-emerald-york/25 bg-emerald-light/45 p-3.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-york">
              All-In Family Airfare
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-emerald-york">
              ${pricing.total.toLocaleString()}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-dark">
              {isFriRecommended ? 'Fri Jan 8 – Fri Jan 15' : 'Sat Jan 9 – Fri Jan 15'}
            </p>
          </div>
        </div>

        {/* Perforated Boarding Pass Divider */}
        <div className="boarding-divider" />

        <p className="text-sm font-semibold text-ink">{pricing.headline}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{pricing.cabinNote}</p>

        {/* Quick Comparison Reference Table -> Stacked Mobile Cards */}
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-500">Fri Jan 8 + Econ Delight</p>
            <p className="mt-0.5 font-extrabold text-emerald-york">
              $1,949 + $544 = $2,493
            </p>
            <p className="text-[11px] text-slate-600">−$1,091 vs. prior $3,040 2-RT</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-500">Sat Jan 9 + Econ Delight</p>
            <p className="mt-0.5 font-extrabold text-ink">$2,559 + $544 = $3,103</p>
            <p className="text-[11px] text-slate-600">−$481 vs. prior $3,040 2-RT</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-500">Fri Jan 8 + Premium Econ</p>
            <p className="mt-0.5 font-extrabold text-ink">$4,642 + $544 = $5,186</p>
            <p className="text-[11px] text-slate-600">38&quot; full Premium cabin</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={VERIFIED_LINKS.googleFlights}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-york px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-dark"
          >
            <span>Verify on Google Flights</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={VERIFIED_LINKS.virginAtlantic}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-slate-50"
          >
            <span>Virgin Economy Delight</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* SkyMiles & PNR Linking Playbook */}
      <section className="editorial-card p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              Booking Playbook · Zero Hassle
            </p>
            <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
              SkyMiles &amp; Two-PNR Linking Guide
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-york/25 bg-emerald-light/60 px-3 py-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-york" />
            <div className="text-xs leading-tight">
              <span className="block font-semibold text-slate-600">Nikki&apos;s SkyMiles</span>
              <span className="font-mono text-sm font-extrabold tracking-wider text-ink">
                {NIKKI_SKYMILES_MASKED}
              </span>
            </div>
          </div>
        </div>

        <ol className="mt-4 space-y-3">
          {[
            {
              step: '01',
              title: 'Book 2 Separate Reservations (PNRs) on Delta.com',
              body: `Pay with the Delta SkyMiles Amex and attach Nikki’s SkyMiles (${NIKKI_SKYMILES_MASKED}). PNR #1 = Nikki & Wathen Round-Trip (IAD ↔ LHR); PNR #2 = Wathen IV One-Way (IAD → LHR) on the exact same outbound flight.`,
            },
            {
              step: '02',
              title: 'Select Virgin Atlantic Economy Delight Seats',
              body: 'Up to 34" pitch keeps Wathen (6\'3") and Wathen IV comfortable overnight without paying the $2,693 Premium Economy leap.',
            },
            {
              step: '03',
              title: 'Message or Call Delta to Link Both PNRs (TCP)',
              body: 'Right after checkout, open Delta Chat or call to add a “To Complete Party” link between both confirmation codes so seats stay grouped and disruption rebooking keeps all 3 together.',
            },
            {
              step: '04',
              title: 'Backed by Delta’s 24-Hour Risk-Free Cancellation',
              body: 'Locking before tonight’s 8:00 PM EST cutoff protects the $1,949 fare ahead of the Dec 10 30-day advance cliff—with full 24-hour refund safety if Nikki tweaks dates!',
            },
          ].map((item) => (
            <li
              key={item.step}
              className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-mist/60 p-3.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink font-mono text-xs font-extrabold text-white">
                {item.step}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-ink">{item.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onOpenShare}
          className="mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99]"
        >
          <span>Text My Flight Pick to Wathen (Send the Griswold Plan!)</span>
        </button>
      </section>
    </div>
  );
};
