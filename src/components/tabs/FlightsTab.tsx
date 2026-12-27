import React from 'react';
import { Check, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  CONFIRMED_FLIGHTS,
  DECISION_DEADLINES,
  NIKKI_SKYMILES_MASKED,
  UK_ETA_STATUS,
  VERIFIED_LINKS,
  WATHEN_III_SKYMILES_MASKED,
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
import { SeatMapVisual } from '../SeatMapVisual';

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
  onChangeWathenReturn,
  onToggleDeadline,
  onOpenShare,
}) => {
  const optimizeDeadline = DECISION_DEADLINES.find((d) => d.id === 'flight-optimize')!;
  const isOptimizeDone = Boolean(selections.completedDeadlines[optimizeDeadline.id]);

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
          eyebrow="Confirmed · Delta / Virgin Atlantic Nonstop · IAD ↔ LHR"
          caption="DL 5982 Outbound · DL 5983 Return"
        />
      </section>

      {/* Active 47-Hour Delta Risk-Free Window */}
      <section className="brochure-section">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-xl space-y-2 border-l border-pine pl-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="brochure-eyebrow text-pine">
                Flights Ticketed · {CONFIRMED_FLIGHTS.bookedDate}
              </p>
              <PassportStamp label="Confirmed" tone="emerald" />
            </div>
            <h2
              className={`font-display text-2xl font-normal text-charcoal sm:text-3xl ${
                isOptimizeDone ? 'line-through opacity-55' : ''
              }`}
            >
              {optimizeDeadline.title}
            </h2>
            <p className="text-sm font-light leading-relaxed text-graphite">
              Because tickets were issued at 12:40 AM EST on Wed, Dec 9, Delta&apos;s
              Risk-Free Cancellation window remains open until{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_FLIGHTS.riskFreeDeadlineLabel}
              </span>{' '}
              (midnight the day after purchase)—giving nearly 48 hours to compare alternate
              nonstops, select Virgin Atlantic seats, add missing SkyMiles numbers, and link
              both reservations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
            <CountdownChip
              isoTimestamp={optimizeDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={isOptimizeDone}
            />
            <button
              type="button"
              onClick={() => onToggleDeadline(optimizeDeadline.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                isOptimizeDone
                  ? 'border-pine bg-pine-tint text-pine'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              <Check className="h-3.5 w-3.5 stroke-[1.75]" />
              <span>{isOptimizeDone ? 'Optimization Complete' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Confirmed Flight Schedule & Fare Ledger */}
      <section className="brochure-section space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">01 · Confirmed Itinerary</p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Ticketed Flights &amp; Actual Fares
            </h2>
            <p className="mt-1 text-xs font-light uppercase tracking-[0.14em] text-graphite">
              {CONFIRMED_FLIGHTS.aircraft} · {CONFIRMED_FLIGHTS.cabinClass}
            </p>
          </div>
          <div className="text-right">
            <p className="brochure-eyebrow">Combined Paid (3 RT)</p>
            <p className="font-display text-3xl font-normal text-pine">
              ${CONFIRMED_FLIGHTS.combinedTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Outbound All 3 Together */}
        <div className="border-y border-stone-hairline bg-paper p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="brochure-eyebrow text-pine">
              Outbound · All Three Travelers Together
            </p>
            <span className="text-xs font-normal text-charcoal">
              {CONFIRMED_FLIGHTS.outbound.flightNumber} ·{' '}
              {CONFIRMED_FLIGHTS.outbound.operatingCarrier} ·{' '}
              {CONFIRMED_FLIGHTS.outbound.aircraft} ·{' '}
              {CONFIRMED_FLIGHTS.outbound.duration}
            </span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                Depart · {CONFIRMED_FLIGHTS.outbound.date}
              </p>
              <p className="mt-1 font-display text-2xl text-charcoal">
                {CONFIRMED_FLIGHTS.outbound.departTime}
              </p>
              <p className="text-xs font-light text-graphite">
                {CONFIRMED_FLIGHTS.outbound.departAirport}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                Arrive · Next Morning
              </p>
              <p className="mt-1 font-display text-2xl text-charcoal">
                {CONFIRMED_FLIGHTS.outbound.arriveTime}
              </p>
              <p className="text-xs font-light text-graphite">
                {CONFIRMED_FLIGHTS.outbound.arriveAirport}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                Confirmed Seats &amp; Baggage
              </p>
              <p className="mt-1 text-sm font-medium text-pine">
                {CONFIRMED_FLIGHTS.outbound.currentSeats}
              </p>
              <p className="mt-0.5 text-xs font-light text-graphite">
                Entire 3-seat Row 61 taper secured (zero strangers) · 1 free 50 lb checked
                bag + carry-on each.
              </p>
            </div>
          </div>
        </div>

        {/* Two Return Reservations Side-by-Side */}
        <div className="grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {/* Reservation 1: Nikki & Wathen III */}
          <div className="p-5 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="brochure-eyebrow">
                PNR {CONFIRMED_FLIGHTS.parentsReservation.maskedPnr} ·{' '}
                {CONFIRMED_FLIGHTS.parentsReservation.travelers}
              </p>
              <span className="font-display text-2xl text-charcoal">
                ${CONFIRMED_FLIGHTS.parentsReservation.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="font-display text-xl text-charcoal">
              Return: {CONFIRMED_FLIGHTS.parentsReservation.returnDate}
            </p>
            <p className="text-sm font-light text-graphite">
              {CONFIRMED_FLIGHTS.parentsReservation.returnFlight} (
              {CONFIRMED_FLIGHTS.parentsReservation.returnDuration}) · Depart{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_FLIGHTS.parentsReservation.departTime}
              </span>{' '}
              → Arrive{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_FLIGHTS.parentsReservation.arriveTime}
              </span>
            </p>
            <p className="pt-1 text-xs font-light text-stone-muted">
              $1,224.69 per ticket ($315 base + $627 carrier surcharges + $282.69 taxes).
              SkyMiles attached: Nikki{' '}
              <span className="font-mono text-charcoal">{NIKKI_SKYMILES_MASKED}</span> ·
              Wathen III{' '}
              <span className="font-mono text-charcoal">{WATHEN_III_SKYMILES_MASKED}</span>{' '}
              ✓
            </p>
            <p className="pt-1 text-xs font-light text-pine">
              <span className="font-medium">UK ETA Approved ✓</span> (Valid to{' '}
              {UK_ETA_STATUS.validUntilLabel}) · Nikki{' '}
              <span className="font-mono">{UK_ETA_STATUS.travelers[0].shortRef}</span>{' '}
              (Passport {UK_ETA_STATUS.travelers[0].passportEnding}) · Wathen III{' '}
              <span className="font-mono">{UK_ETA_STATUS.travelers[1].shortRef}</span>{' '}
              (Passport {UK_ETA_STATUS.travelers[1].passportEnding})
            </p>
          </div>

          {/* Reservation 2: Wathen IV */}
          <div className="p-5 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="brochure-eyebrow text-pine">
                PNR {CONFIRMED_FLIGHTS.wathenIVReservation.maskedPnr} ·{' '}
                {CONFIRMED_FLIGHTS.wathenIVReservation.traveler}
              </p>
              <span className="font-display text-2xl text-charcoal">
                ${CONFIRMED_FLIGHTS.wathenIVReservation.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="font-display text-xl text-charcoal">
              Return: {CONFIRMED_FLIGHTS.wathenIVReservation.returnDate}
            </p>
            <p className="text-sm font-light text-graphite">
              {CONFIRMED_FLIGHTS.wathenIVReservation.returnFlight} (
              {CONFIRMED_FLIGHTS.wathenIVReservation.returnDuration}) · Depart{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_FLIGHTS.wathenIVReservation.departTime}
              </span>{' '}
              → Arrive{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_FLIGHTS.wathenIVReservation.arriveTime}
              </span>
            </p>
            <p className="pt-1 text-xs font-light text-stone-muted">
              $402 base + $667 carrier surcharges + $287.09 taxes · $0 Delta change fee ·{' '}
              <span className="font-medium text-bordeaux">
                Wathen IV SkyMiles missing
              </span>
            </p>
            <p
              className={`pt-1 text-xs ${
                selections.completedDeadlines['uk-etas']
                  ? 'font-light text-pine'
                  : 'font-medium text-bordeaux'
              }`}
            >
              {selections.completedDeadlines['uk-etas']
                ? 'UK ETA Approved ✓ (3 of 3 Travelers Ready)'
                : 'UK ETA Pending (£20.00 GBP · Apply via GOV.UK before Fri, Jan 8)'}
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3">
          <a
            href={VERIFIED_LINKS.virginMyBooking}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-pine px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-pine-dark sm:flex-none"
          >
            <span>Virgin Atlantic Seat Map</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={VERIFIED_LINKS.deltaMyTrips}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm border border-charcoal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:bg-charcoal hover:text-white sm:flex-none"
          >
            <span>Delta My Trips</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={VERIFIED_LINKS.googleFlights}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm border border-stone-hairline bg-paper px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:border-charcoal sm:flex-none"
          >
            <span>Track Fare Drops</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
        </div>
      </section>

      {/* Architectural Confirmed Cabin Seating Visual */}
      <section className="brochure-section">
        <SeatMapVisual />
      </section>

      {/* Why It Priced Higher & 5 Immediate Optimizations */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="brochure-eyebrow text-pine">
              02 · Fare Audit &amp; Immediate Optimizations
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Five Actions to Maximize Value Now
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-stone-hairline pb-1 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-pine stroke-[1.5]" />
              <span className="font-light text-graphite">Nikki:</span>
              <span className="font-mono font-medium tracking-wider text-charcoal">
                {NIKKI_SKYMILES_MASKED}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="font-light text-graphite">Wathen III:</span>
              <span className="font-mono font-medium tracking-wider text-charcoal">
                {WATHEN_III_SKYMILES_MASKED}
              </span>
            </span>
          </div>
        </div>

        <p className="mt-3 border-l border-pine pl-5 text-sm font-light leading-relaxed text-graphite">
          <span className="font-medium text-charcoal">Why it was ~$500 above the $1,949 quote:</span>{' '}
          You booked <span className="font-normal text-charcoal">Economy Classic (V)</span>{' '}
          rather than Main Basic—which automatically includes{' '}
          <span className="font-normal text-charcoal">$450 worth of free checked bags</span>{' '}
          ($75/way × 3 travelers), advance seat selection, and $0 change fees—plus ticketing
          at 12:40 AM Dec 9 rolled past midnight into V-class ($627–$667/ticket in Virgin
          carrier surcharges).
        </p>

        <ol className="mt-6 divide-y divide-stone-hairline border-t border-stone-hairline">
          {[
            {
              step: '01',
              title: 'Re-Shop United, British Airways & Virgin Direct Before Midnight Thu Dec 10',
              body: 'Dulles (IAD) is United’s flagship London hub—check United nonstop, BA nonstop, and VirginAtlantic.com direct for Jan 8–15 & Jan 8–Jun 7. If a comparable nonstop with bags is $300–$600+ cheaper across all three tickets, cancel Delta for a 100% cash refund before 11:59 PM EST Thu Dec 10.',
            },
            {
              step: '02',
              title: 'Outbound Row 61 (61D · 61F · 61G) Locked ✓ — Confirm Return Side Pairs',
              body: 'All three outbound seats now occupy the entire 3-seat Row 61 taper on the A330-300 (zero strangers, both 6’3" aisles!). On the Jan 15 return (DL 5983), ensure Nikki & Wathen III are saved in a private 2-seat side pair (62H & 62K or 61A & 61C — avoiding bulkhead Row 51), and Wathen IV in 61C / 61H (or 50C) on June 7.',
            },
            {
              step: '03',
              title: 'Enroll Wathen IV in Free SkyMiles (Nikki & Wathen III Both Attached ✓)',
              body: `Nikki (${NIKKI_SKYMILES_MASKED}) and Wathen III (${WATHEN_III_SKYMILES_MASKED}) are both attached! Create a free Delta SkyMiles account for Wathen IV and attach it to PNR ••••IH before Jan 8 to capture miles on his $1,356.09 round-trip.`,
            },
            {
              step: '04',
              title: 'Link Both Reservations (TCP) & Set a Google Flights Price-Drop Alert',
              body: 'Message Delta to cross-reference PNR ••••BZ and PNR ••••IH so all three stay grouped on DL 5982. Set a Google Flights price alert on DL 5982/5983—because you hold Economy Classic ($0 change fee), if fares dip later in December, chat with Delta to reprice and collect the difference as a Delta eCredit.',
            },
            {
              step: '05',
              title: 'Free 3-Bag Strategy ($100 Saved) & Skip Redundant Allianz Add-Ons ($299 Total)',
              body: 'Each ticket includes 1 free 50 lb checked bag—check Wathen IV’s second bag under Mom/Dad on Jan 8 to save $100. Skip Wathen IV’s $106.45 Allianz offer (his mandatory ISEP insurance already covers international medical/evacuation, and Economy Classic gives $0-fee eCredit), and check your Delta Amex tier before paying $192.28 for Mom & Dad.',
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
      </section>

      {/* Wathen IV Return Date Flexibility Reference */}
      <section className="brochure-section">
        <p className="brochure-eyebrow text-pine">
          03 · Wathen IV Return Track · Currently Booked Mon, Jun 7 (+1 Week)
        </p>
        <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
          Flexible Post-Semester Return ($0 Change Fee)
        </h2>
        <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
          Wathen IV is ticketed to return{' '}
          <span className="font-normal text-charcoal">Monday, June 7, 2027</span> (one full
          week after ISEP housing concludes May 31). Because Economy Classic carries a $0
          Delta change fee, he can shift to another June date later if his post-term plans
          grow (pay/credit only fare difference).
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
                className={`flex min-h-[104px] flex-col justify-between p-4 text-left transition ${
                  idx >= 2 ? 'sm:border-t sm:border-stone-hairline' : ''
                } ${
                  active
                    ? 'bg-paper ring-1 ring-inset ring-pine/30'
                    : 'bg-transparent hover:bg-paper/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-pine">
                      {opt.label}
                      {opt.id === 'jun-7' ? ' · Ticketed' : ` · ${opt.extraDays}`}
                    </span>
                    <p className="mt-1 font-display text-xl font-normal text-charcoal">
                      {opt.dateLabel}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active ? 'border-pine bg-pine text-white' : 'border-stone-muted'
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
