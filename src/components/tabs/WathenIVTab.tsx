import React from 'react';
import {
  Check,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
} from 'lucide-react';
import {
  BRADFORD_PREARRIVAL,
  DECISION_DEADLINES,
  UK_ETA_STATUS,
  VERIFIED_LINKS,
  WATHEN_CHECKLIST,
  WATHEN_RETURN_OPTIONS,
} from '../../data/tripData';
import {
  IotSlotId,
  TripSelections,
  WathenReturnOption,
} from '../../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../../utils/mapLinks';
import { CountdownChip } from '../CountdownChip';
import { InteractiveMap } from '../InteractiveMap';
import { PassportStamp } from '../PassportStamp';

interface WathenIVTabProps {
  selections: TripSelections;
  nowMs: number;
  onToggleWathenItem: (id: string) => void;
  onToggleDeadline: (id: string) => void;
  onSelectIotSlot: (slot: IotSlotId) => void;
  onToggleWathenTrip: (tripId: string) => void;
  onChangeWathenReturn: (ret: WathenReturnOption) => void;
}

export const WathenIVTab: React.FC<WathenIVTabProps> = ({
  selections,
  nowMs,
  onToggleWathenItem,
  onToggleDeadline,
  onSelectIotSlot,
  onToggleWathenTrip,
  onChangeWathenReturn,
}) => {
  const isepDeadline = DECISION_DEADLINES.find((d) => d.id === 'isep-insurance')!;
  const etaDeadline = DECISION_DEADLINES.find((d) => d.id === 'uk-etas')!;
  const iotDeadline = DECISION_DEADLINES.find((d) => d.id === 'iot-appointment')!;
  const unlockDeadline = DECISION_DEADLINES.find((d) => d.id === 'verizon-unlock')!;
  const esimDeadline = DECISION_DEADLINES.find((d) => d.id === 'uk-esim-setup')!;

  const isIotBooked = Boolean(selections.completedDeadlines[iotDeadline.id]);
  const isWathenEtaDone = Boolean(selections.completedDeadlines[etaDeadline.id]);
  const isInductionReady = Boolean(selections.wathenChecklist['welcome-induction']);
  const isMarchSaved = Boolean(selections.wathenChecklist['iot-march-followup']);
  const isTransportReady = Boolean(selections.wathenChecklist['uk-transport-apps']);

  const selectedIotSlot =
    BRADFORD_PREARRIVAL.iotAppointments.slots.find(
      (s) => s.id === selections.iotPreferredSlot
    ) ?? BRADFORD_PREARRIVAL.iotAppointments.slots[0];

  const dynamicIotMailto = `mailto:${
    BRADFORD_PREARRIVAL.contactEmail
  }?subject=${encodeURIComponent(
    'Mandatory IOT Appointment Booking - Wathen Montgomery'
  )}&body=${encodeURIComponent(
    `Hello International Opportunities Team,\n\nI would like to book my mandatory 30-minute IOT appointment.\n\nName: Wathen Montgomery\nUB Number: [Insert UB Number]\nPreferred Slot: ${selectedIotSlot.emailSummary}\n\nThank you!`
  )}`;

  const selectedTripsCount = selections.wathenTrips.length;

  const completedCount = WATHEN_CHECKLIST.filter(
    (item) => selections.wathenChecklist[item.id]
  ).length;
  const pct = Math.round((completedCount / WATHEN_CHECKLIST.length) * 100);

  return (
    <div>
      {/* Student Dossier Header */}
      <section className="pb-8 border-b border-stone-hairline">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="brochure-eyebrow text-pine">
              Wathen IV Move-In Dossier · ISEP Exchange
            </p>
            <h1 className="mt-2 font-display text-4xl font-light leading-tight text-charcoal sm:text-5xl">
              University of Bradford
            </h1>
            <p className="mt-2 font-editorial text-xl font-light italic text-graphite">
              Dean College Spring Term · Official Arrival Monday, January 11, 2027
            </p>
            <p className="mt-1 text-xs font-light uppercase tracking-[0.16em] text-stone-muted">
              ISEP Benefits Active Through May 31, 2027 · Seventeen Weeks
            </p>
          </div>
          <PassportStamp label="Spring Term 2027" tone="emerald" />
        </div>

        <div className="mt-7 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-4 sm:pr-5">
            <p className="brochure-eyebrow text-pine">
              ISEP Health Insurance (CISI · $660 Paid)
            </p>
            <p className="mt-1 mb-2.5 text-xs font-light text-graphite">
              Enrolled Dec 3 · Download myCISI &amp; check Jun 1–7 extension
            </p>
            <CountdownChip
              isoTimestamp={isepDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={Boolean(selections.completedDeadlines[isepDeadline.id])}
              compact
            />
          </div>
          <div className="py-4 sm:px-5">
            <p
              className={`brochure-eyebrow ${
                isWathenEtaDone ? 'text-pine' : 'text-bordeaux'
              }`}
            >
              UK ETA Status · {isWathenEtaDone ? '3 of 3 Approved ✓' : '2 of 3 Approved ✓'}
            </p>
            <p className="mt-1 mb-2.5 text-xs font-light text-graphite">
              {isWathenEtaDone
                ? `All 3 travelers approved (Mom & Dad valid to ${UK_ETA_STATUS.validUntilLabel})`
                : `Mom & Dad valid to ${UK_ETA_STATUS.validUntilLabel} · Wathen IV due Tue, Jan 5 (£20 GBP)`}
            </p>
            <CountdownChip
              isoTimestamp={etaDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={isWathenEtaDone}
              compact
            />
          </div>
          <div className="py-4 sm:pl-5">
            <p className="brochure-eyebrow text-bordeaux">
              Mandatory IOT Appointment Booking
            </p>
            <p className="mt-1 mb-2.5 text-xs font-light text-graphite">
              Due {BRADFORD_PREARRIVAL.iotAppointments.bookingDeadlineEst} (1:00 PM UK)
            </p>
            <CountdownChip
              isoTimestamp={iotDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={Boolean(selections.completedDeadlines[iotDeadline.id])}
              compact
            />
          </div>
        </div>

        {/* Editorial Chapter Jump Links */}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          {[
            { href: '#wathen-orientation', label: '01 · Orientation & IOT' },
            { href: '#wathen-calendar', label: '02 · Dates & Trips' },
            { href: '#wathen-transport', label: '03 · UK Transport' },
            { href: '#wathen-border', label: '04 · Border & Return' },
            { href: '#wathen-housing', label: '05 · Housing & Money' },
            { href: '#wathen-checklist', label: '06 · Checklist' },
          ].map((anchor) => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="inline-flex min-h-[40px] items-center text-xs uppercase tracking-[0.15em] text-graphite transition hover:text-pine"
            >
              {anchor.label}
            </a>
          ))}
        </div>
      </section>

      {/* Bradford Pre-Arrival Briefing: Orientation, IOT Appointments & Christmas Closure */}
      <section id="wathen-orientation" className="brochure-section scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Pre-Arrival Briefing ({BRADFORD_PREARRIVAL.sessionDate}) ·{' '}
              {BRADFORD_PREARRIVAL.teamName}
            </p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              Welcome, Induction &amp; Mandatory IOT Appointments
            </h2>
          </div>
          <PassportStamp label="Pre-Arrival Synced" tone="emerald" />
        </div>

        {/* Welcome & Induction Agenda */}
        <div className="mt-6 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="brochure-eyebrow text-pine">Welcome &amp; Induction Date</p>
            <p className="mt-1.5 font-display text-xl text-charcoal">
              {BRADFORD_PREARRIVAL.welcomeInduction.date}
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              Morning following Mon, Jan 11 check-in at The Green
            </p>
          </div>
          <div className="p-4">
            <p className="brochure-eyebrow text-pine">Building &amp; Room</p>
            <p className="mt-1.5 font-display text-xl text-charcoal">
              {BRADFORD_PREARRIVAL.welcomeInduction.location}
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              2–5 minute walk from The Green residence
            </p>
          </div>
          <div className="bg-pine-tint/55 p-4">
            <p className="brochure-eyebrow text-pine">Arrival Time &amp; Countdown</p>
            <p className="mt-1.5 font-display text-xl text-pine">
              {BRADFORD_PREARRIVAL.welcomeInduction.arrivalTime}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <CountdownChip
                isoTimestamp={BRADFORD_PREARRIVAL.welcomeInduction.isoTimestamp}
                nowMs={nowMs}
                completed={isInductionReady}
                compact
              />
              <button
                type="button"
                onClick={() => onToggleWathenItem('welcome-induction')}
                aria-pressed={isInductionReady}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition ${
                  isInductionReady
                    ? 'border-pine bg-pine text-white'
                    : 'border-pine/40 bg-paper text-pine hover:bg-pine hover:text-white'
                }`}
              >
                <Check className="h-3 w-3 stroke-[2]" />
                <span>{isInductionReady ? 'Calendared ✓' : 'Mark Calendared'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mandatory 30-Minute IOT Appointments */}
        <div className="mt-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <p className="brochure-eyebrow text-bordeaux">
                Mandatory 30-Minute Check-In · First Come, First Served
              </p>
              <h3
                className={`mt-1 font-display text-2xl font-normal text-charcoal ${
                  isIotBooked ? 'line-through opacity-55' : ''
                }`}
              >
                Book Appointment with International Opportunities Team
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-bordeaux">
                Deadline · {BRADFORD_PREARRIVAL.iotAppointments.bookingDeadlineUk} (8:00 AM EST)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
              <CountdownChip
                isoTimestamp={iotDeadline.isoTimestamp}
                nowMs={nowMs}
                completed={isIotBooked}
                compact
              />
              <button
                type="button"
                onClick={() => onToggleDeadline(iotDeadline.id)}
                aria-pressed={isIotBooked}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                  isIotBooked
                    ? 'border-pine bg-pine-tint text-pine'
                    : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[1.75]" />
                <span>{isIotBooked ? 'Appointment Booked ✓' : 'Mark Booked'}</span>
              </button>
            </div>
          </div>

          <p className="mt-2.5 text-sm font-light leading-relaxed text-graphite">
            {BRADFORD_PREARRIVAL.iotAppointments.bookingInstructions}{' '}
            <span className="font-normal text-charcoal">
              Tap a preferred day below to pre-fill your booking email.
            </span>
          </p>

          <div
            role="radiogroup"
            aria-label="Preferred IOT appointment day"
            className="mt-4 divide-y divide-stone-hairline border-y border-stone-hairline"
          >
            {BRADFORD_PREARRIVAL.iotAppointments.slots.map((slot) => {
              const active = selections.iotPreferredSlot === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectIotSlot(slot.id)}
                  className={`grid w-full gap-1.5 py-3.5 text-left transition sm:grid-cols-[28px_170px_1fr_160px] sm:items-center sm:gap-4 ${
                    active
                      ? 'border-l-2 border-l-pine bg-paper px-4'
                      : 'px-2 hover:bg-paper/60 sm:px-4'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-pine bg-pine text-white'
                        : 'border-stone-muted bg-paper'
                    }`}
                  >
                    {active && <Check className="h-3 w-3 stroke-[2.2]" />}
                  </span>
                  <p className="font-display text-lg font-normal text-charcoal">
                    {slot.date}
                  </p>
                  <p className="text-sm font-light text-graphite">
                    <span className="font-normal text-charcoal">{slot.format}</span> ·{' '}
                    {slot.location}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-pine sm:text-right">
                    {slot.hours}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={dynamicIotMailto}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
            >
              <Mail className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Email IOT ({selectedIotSlot.date})</span>
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-light text-graphite">
                <span className="font-medium uppercase tracking-[0.12em] text-charcoal">
                  Save the Date:{' '}
                </span>
                {BRADFORD_PREARRIVAL.iotAppointments.marchFollowUp}
              </p>
              <button
                type="button"
                onClick={() => onToggleWathenItem('iot-march-followup')}
                aria-pressed={isMarchSaved}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition ${
                  isMarchSaved
                    ? 'border-pine bg-pine-tint text-pine'
                    : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
                }`}
              >
                <Check className="h-3 w-3 stroke-[2]" />
                <span>{isMarchSaved ? 'Mar 1 Saved ✓' : 'Save Mar 1'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Christmas Office Closure Notice */}
        <div className="mt-7 flex flex-col justify-between gap-4 border-l-2 border-bordeaux pl-5 sm:flex-row sm:items-start">
          <div>
            <p className="brochure-eyebrow text-bordeaux">
              University Christmas Closure · {BRADFORD_PREARRIVAL.christmasBreak.closesLabel}{' '}
              → {BRADFORD_PREARRIVAL.christmasBreak.reopensLabel}
            </p>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
              {BRADFORD_PREARRIVAL.christmasBreak.note}
            </p>
          </div>
          <div className="shrink-0">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-stone-muted sm:text-right">
              Office Reopens
            </p>
            <CountdownChip
              isoTimestamp={BRADFORD_PREARRIVAL.christmasBreak.reopensIso}
              nowMs={nowMs}
              compact
            />
          </div>
        </div>
      </section>

      {/* Semester 2 Dates, Re-Freshers Fair & Student Trips */}
      <section id="wathen-calendar" className="brochure-section scroll-mt-24 space-y-9">
        {/* Semester 2 Calendar */}
        <div>
          <p className="brochure-eyebrow text-pine">
            Academic Calendar · Spring 2027 · Live EST Timers
          </p>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Semester 2 Dates
          </h2>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {BRADFORD_PREARRIVAL.semesterDates.map((period, idx) => (
              <div
                key={period.label}
                className={`flex flex-col justify-between p-4 ${
                  idx === 2 ? 'bg-pine-tint/55' : ''
                }`}
              >
                <div>
                  <p
                    className={`brochure-eyebrow ${idx === 2 ? 'text-pine' : ''}`}
                  >
                    {period.label}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-xl ${
                      idx === 2 ? 'text-pine' : 'text-charcoal'
                    }`}
                  >
                    {period.range}
                  </p>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-graphite">
                    {period.note}
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-stone-hairline/70">
                  <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    {period.timerLabel}
                  </p>
                  <CountdownChip
                    isoTimestamp={period.isoTimestamp}
                    nowMs={nowMs}
                    compact
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Re-Freshers Fair & Student Trips */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="brochure-eyebrow text-pine">
                Campus Life &amp; Day Trips · Book via Bradford Native
              </p>
              <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
                Re-Freshers Fair &amp; Organized Student Trips
              </h2>
            </div>
            <a
              href={VERIFIED_LINKS.bradfordEvents}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
            >
              <span>bradford.native.fm</span>
              <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
          </div>

          {/* Re-Freshers Fair 4 Pillars */}
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                {BRADFORD_PREARRIVAL.refreshersFair.date} · Re-Freshers Fair Highlights
              </p>
              <CountdownChip
                isoTimestamp={BRADFORD_PREARRIVAL.refreshersFair.isoTimestamp}
                nowMs={nowMs}
                compact
              />
            </div>
            <div className="mt-3 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {BRADFORD_PREARRIVAL.refreshersFair.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`py-4 sm:px-5 ${idx % 2 === 0 ? 'sm:pl-0' : 'sm:pr-0'} ${
                    idx >= 2 ? 'sm:border-t sm:border-stone-hairline' : ''
                  }`}
                >
                  <p className="font-sans text-sm font-medium text-charcoal">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Excursion Calendar with Selection Checks */}
          <div className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                Spring 2027 Student Excursions · Tap to Track Interest
              </p>
              <span className="text-xs uppercase tracking-[0.16em] text-pine">
                {selectedTripsCount}/{BRADFORD_PREARRIVAL.studentTrips.length} Selected
              </span>
            </div>
            <ol className="mt-2 divide-y divide-stone-hairline border-y border-stone-hairline">
              {BRADFORD_PREARRIVAL.studentTrips.map((trip) => {
                const picked = selections.wathenTrips.includes(trip.id);
                return (
                  <li
                    key={trip.id}
                    className={`flex items-center justify-between gap-3 py-3 transition ${
                      picked ? 'bg-pine-tint/35 px-3 -mx-3' : ''
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={picked}
                        onClick={() => onToggleWathenTrip(trip.id)}
                        aria-label={`Select ${trip.destination}`}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition ${
                          picked
                            ? 'border-pine bg-pine text-white'
                            : 'border-stone-hairline bg-paper text-transparent hover:border-pine'
                        }`}
                      >
                        <Check className="h-4 w-4 stroke-[2]" />
                      </button>
                      <div>
                        <p className="font-display text-xl font-normal text-charcoal">
                          {trip.destination}
                        </p>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-pine">
                          {trip.date}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0">
                      <CountdownChip
                        isoTimestamp={trip.isoTimestamp}
                        nowMs={nowMs}
                        completed={picked}
                        compact
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* UK Transport Directory from Bradford */}
      <section id="wathen-transport" className="brochure-section scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Rail, Local Buses &amp; Intercity Coaches · Bradford Hub
            </p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              Getting Around Bradford &amp; the UK
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onToggleWathenItem('uk-transport-apps')}
            aria-pressed={isTransportReady}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
              isTransportReady
                ? 'border-pine bg-pine-tint text-pine'
                : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
            }`}
          >
            <Check className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>{isTransportReady ? 'Apps Installed ✓' : 'Mark Apps Ready'}</span>
          </button>
        </div>

        <p className="mt-4 border-l border-pine pl-5 font-editorial text-lg font-light italic text-charcoal">
          {BRADFORD_PREARRIVAL.ukTransport.stationsHeadline}{' '}
          <span className="not-italic font-normal text-pine">
            {BRADFORD_PREARRIVAL.ukTransport.stationsNote}
          </span>
        </p>

        <div className="mt-6 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {/* Trains */}
          <div className="p-4">
            <p className="brochure-eyebrow text-pine">Trains (Search &amp; Direct)</p>
            <p className="mt-1 text-xs font-light text-graphite">
              Search routes on Trainline; check direct operators as fares can be cheaper.
            </p>
            <ul className="mt-3 divide-y divide-stone-hairline">
              {BRADFORD_PREARRIVAL.ukTransport.railLinks.map((link) => (
                <li key={link.name} className="py-2.5">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-charcoal underline underline-offset-4 transition hover:text-pine"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
                  </a>
                  <p className="text-xs font-light leading-relaxed text-graphite">
                    {link.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Buses */}
          <div className="p-4">
            <p className="brochure-eyebrow text-pine">Local Bradford Buses</p>
            <p className="mt-1 text-xs font-light text-graphite">
              Short-distance city centre &amp; West Yorkshire bus apps.
            </p>
            <ul className="mt-3 divide-y divide-stone-hairline">
              {BRADFORD_PREARRIVAL.ukTransport.localBusLinks.map((link) => (
                <li key={link.name} className="py-2.5">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-charcoal underline underline-offset-4 transition hover:text-pine"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
                  </a>
                  <p className="text-xs font-light leading-relaxed text-graphite">
                    {link.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Long-Distance Coaches */}
          <div className="p-4">
            <p className="brochure-eyebrow text-pine">Long-Distance Coaches</p>
            <p className="mt-1 text-xs font-light text-graphite">
              Budget intercity coaches departing from Bradford city centre.
            </p>
            <ul className="mt-3 divide-y divide-stone-hairline">
              {BRADFORD_PREARRIVAL.ukTransport.coachLinks.map((link) => (
                <li key={link.name} className="py-2.5">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-charcoal underline underline-offset-4 transition hover:text-pine"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
                  </a>
                  <p className="text-xs font-light leading-relaxed text-graphite">
                    {link.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Border Entry Protocol — Understated Bordeaux Hairline */}
      <section id="wathen-border" className="brochure-section scroll-mt-24">
        <div className="border-l-2 border-bordeaux pl-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="brochure-eyebrow text-bordeaux">
              Mandatory Immigration Protocol · Heathrow Arrival
            </p>
            <PassportStamp label="Skip eGates" sublabel="Staffed Desk Only" tone="crimson" />
          </div>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            UK Border Entry Requirements
          </h2>
          <p className="mt-1 font-editorial text-lg font-light italic text-graphite">
            Wathen IV must present printed exchange documents to a staffed UK Border Force
            officer rather than passing through automated eGates.
          </p>
        </div>

        {/* Family UK ETA Status Ledger (Privacy Masked) */}
        <div className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="brochure-eyebrow text-pine">
              Family UK ETA Verification · {isWathenEtaDone ? '3 of 3' : '2 of 3'} Approved ·{' '}
              {UK_ETA_STATUS.feeLabel}
            </p>
            <span className="text-[11px] font-light text-stone-muted">
              Digitally linked to passport · Refs masked for privacy
            </span>
          </div>

          <div className="mt-3 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {UK_ETA_STATUS.travelers.map((t) => {
              const approved = t.approved || (t.id === 'eta-wathen-iv' && isWathenEtaDone);
              return (
                <div
                  key={t.id}
                  className={`flex flex-col justify-between p-4 ${
                    approved ? 'bg-pine-tint/45' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-sans text-sm font-medium text-charcoal">
                        {t.shortName}
                      </p>
                      <span
                        className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
                          approved ? 'text-pine' : 'text-bordeaux'
                        }`}
                      >
                        {approved ? 'Approved ✓' : 'Action Needed'}
                      </span>
                    </div>

                    {t.approved ? (
                      <div className="mt-2 space-y-1 text-xs font-light text-graphite">
                        <p className="font-normal text-charcoal">
                          Valid until {t.validUntil}
                        </p>
                        <p>
                          Ref:{' '}
                          <span className="font-mono text-charcoal">{t.maskedRef}</span>
                        </p>
                        <p>
                          Passport:{' '}
                          <span className="font-mono text-charcoal">
                            {t.passportEnding}
                          </span>
                        </p>
                        <p className="pt-1 text-[11px] text-stone-muted">
                          Approved {t.approvedDate} · Multiple entries (up to 6 mo)
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2 space-y-2 text-xs font-light text-graphite">
                        <p>{t.note}</p>
                        <CountdownChip
                          isoTimestamp={etaDeadline.isoTimestamp}
                          nowMs={nowMs}
                          completed={isWathenEtaDone}
                          compact
                        />
                      </div>
                    )}
                  </div>

                  {t.id === 'eta-wathen-iv' && (
                    <div className="mt-3 pt-3 border-t border-stone-hairline/70">
                      <button
                        type="button"
                        onClick={() => onToggleDeadline(etaDeadline.id)}
                        aria-pressed={isWathenEtaDone}
                        className={`inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-sm border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] transition ${
                          isWathenEtaDone
                            ? 'border-pine bg-pine text-white'
                            : 'border-bordeaux/50 bg-paper text-bordeaux hover:bg-bordeaux hover:text-white'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[2]" />
                        <span>
                          {isWathenEtaDone ? 'Wathen IV Approved ✓' : 'Mark Approved'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-xs font-light leading-relaxed text-graphite">
            {UK_ETA_STATUS.digitalLinkNote}
          </p>
        </div>

        <ol className="mt-6 divide-y divide-stone-hairline border-t border-stone-hairline">
          <li className="grid gap-3 py-4 sm:grid-cols-[56px_1fr]">
            <span
              className={`font-display text-xl font-light ${
                isWathenEtaDone ? 'text-pine' : 'text-bordeaux'
              }`}
            >
              01
            </span>
            <div className="space-y-2">
              <h3 className="font-sans text-sm font-medium text-charcoal">
                Submit Wathen IV&apos;s UK ETA (£20 GBP, valid two years · Mom &amp; Dad Approved ✓)
              </h3>
              <p className="text-sm font-light leading-relaxed text-graphite">
                Nikki and Wathen III were approved Dec 26, 2026 through Dec 27, 2028. Submit
                Wathen IV&apos;s application through GOV.UK by Tuesday, Jan 5 (standard review
                takes up to three working days, though approvals are often automated within
                minutes). Short-term study up to six months is explicitly permitted under ETA.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={VERIFIED_LINKS.ukEta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-bordeaux/50 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-bordeaux transition hover:bg-bordeaux hover:text-white"
                >
                  <span>Apply on GOV.UK ETA</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
                </a>
                <a
                  href={VERIFIED_LINKS.ukEtaCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-stone-hairline bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
                >
                  <span>Check ETA Expiry</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </li>

          <li className="grid gap-3 py-4 sm:grid-cols-[56px_1fr]">
            <span className="font-display text-xl font-light text-bordeaux">02</span>
            <div>
              <h3 className="font-sans text-sm font-medium text-charcoal">
                Bypass Heathrow Automated eGates
              </h3>
              <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                Queue for a staffed UK Border Force officer with physical printed copies of
                the ISEP contract, University of Bradford acceptance letter,{' '}
                <span className="font-normal text-charcoal">
                  CISI insurance ID card / consulate letter
                </span>
                , and your{' '}
                <span className="font-normal text-charcoal">
                  confirmed round-trip return flight itinerary
                </span>{' '}
                packed in hand luggage.
              </p>
            </div>
          </li>

          <li className="grid gap-3 py-4 sm:grid-cols-[56px_1fr]">
            <span className="font-display text-xl font-light text-pine">03</span>
            <div>
              <h3 className="font-sans text-sm font-medium text-charcoal">
                Direct UK Entry Only — Never Route via Ireland
              </h3>
              <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                Flying nonstop from Dulles directly into London Heathrow avoids Common Travel
                Area complications and keeps single-semester exchange entry fully compliant.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* Post-Semester Europe Extension Prompt for Wathen IV */}
      <section className="brochure-section">
        <p className="brochure-eyebrow text-pine">
          Confirmed Return · DL 5983 · Mon, Jun 7, 2027 (5:10 PM LHR → 8:40 PM IAD)
        </p>
        <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
          One Extra Week Booked After May 31 ($0 Change Fee)
        </h2>
        <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
          Your confirmed ticket (PNR ••••IH · Economy Classic) flies home{' '}
          <span className="font-normal text-charcoal">Monday, June 7, 2027</span>—giving you
          a full bonus week after ISEP housing at The Green finishes on May 31. Because
          Economy Classic carries a $0 Delta change fee, you can adjust to another June
          return later if you want more time in the UK or Europe.{' '}
          <span className="font-normal text-charcoal">
            Insurance tip: check your CISI end date on myCISI and click &ldquo;Extend my
            Insurance Plan&rdquo; to cover personal travel June 1–7 if ISEP coverage ends
            May 31.
          </span>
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
                      {opt.label} · {opt.extraDays}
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
      </section>

      {/* The Green Residence */}
      <section id="wathen-housing" className="brochure-section scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              On-Campus Residence · Two to Five Minutes to Lectures
            </p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              The Green — University of Bradford
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-light text-graphite">
              <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
              <span>De Walden Way, Bradford BD7 1BP, United Kingdom</span>
            </p>
          </div>
          <PassportStamp label="Bedding Included" tone="emerald" />
        </div>

        <p className="mt-5 border-l border-pine pl-5 font-editorial text-lg font-light italic text-charcoal">
          A complimentary arrival bedding pack—sheets, duvet, pillows, and towels—is
          provided on check-in, leaving valuable suitcase space free for clothing and
          essentials.
        </p>

        <div className="mt-6 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="py-4 sm:pr-6">
            <p className="brochure-eyebrow">Accommodation Type</p>
            <p className="mt-1.5 text-base font-normal text-charcoal">
              Classic Ensuite · Private Shower &amp; Shared Kitchen
            </p>
            <p className="mt-1 text-sm font-light text-graphite">
              Modern eco-village residence two to five minutes on foot from the Richmond
              Building and campus sports center.
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="brochure-eyebrow text-bordeaux">Housing Billing Note</p>
            <p className="mt-1.5 text-base font-normal text-charcoal">
              £50 GBP Refundable Deposit Only
            </p>
            <p className="mt-1 text-sm font-light text-graphite">
              ISEP Exchange covers full spring housing. If any accommodation invoice arrives
              from the university, forward it straight to ISEP before paying.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={VERIFIED_LINKS.theGreen}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
          >
            <span>The Green Official Page</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={getAppleMapsUrl('The Green University of Bradford', 53.7908, -1.7689)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
          >
            <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Apple Maps</span>
          </a>
          <a
            href={getGoogleMapsUrl(
              'The Green University of Bradford',
              'De Walden Way, Bradford BD7 1BP, UK',
              53.7908,
              -1.7689
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-stone-hairline bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
          >
            <MapPin className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Google Maps</span>
          </a>
        </div>
      </section>

      {/* £1,140 GBP Meal Stipend Timeline */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="brochure-eyebrow">ISEP Meal Allowance</p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              £1,140 GBP Meal Stipend Timeline
            </h2>
          </div>
          <span className="text-sm font-normal text-pine">£67 / week × 17 weeks</span>
        </div>

        <div className="mt-6 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="brochure-eyebrow">Weeks 1 – 2</p>
            <p className="mt-1 font-display text-xl text-charcoal">NFCU Credit Buffer</p>
            <p className="mt-1 text-xs font-light leading-relaxed text-graphite">
              Tap a Navy Federal credit card ($0 foreign transaction fee; always choose GBP)
              while your UK stipend details process.
            </p>
          </div>
          <div className="bg-pine-tint/55 p-4">
            <p className="brochure-eyebrow text-pine">Weeks 2 – 3 · Disbursement</p>
            <p className="mt-1 font-display text-xl text-pine">£1,140 Lump Sum</p>
            <p className="mt-1 text-xs font-light leading-relaxed text-charcoal">
              Paid via UK BACS transfer requiring a 6-digit UK Sort Code &amp; 8-digit
              Account Number (Wise or Monzo).
            </p>
          </div>
          <div className="p-4">
            <p className="brochure-eyebrow">Weeks 4 – 17</p>
            <p className="mt-1 font-display text-xl text-charcoal">£67 Weekly Pace</p>
            <p className="mt-1 text-xs font-light leading-relaxed text-graphite">
              Spend directly in pounds with zero conversion markup through the May 31 end of
              ISEP benefits.
            </p>
          </div>
        </div>
      </section>

      {/* Banking & Verizon Mobile Strategy */}
      <section className="brochure-section space-y-10">
        {/* Banking Subsection */}
        <div>
          <p className="brochure-eyebrow text-pine">
            Banking Strategy · Navy Federal + UK Stipend
          </p>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Navy Federal Credit Union &amp; UK GBP Banking
          </h2>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="brochure-eyebrow">Everyday Spending · Navy Federal</p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                Use NFCU Credit ($0 Fee) — Not Debit
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm font-light text-graphite">
                <li>• All Navy Federal credit cards carry $0 foreign transaction fees.</li>
                <li>• NFCU debit cards charge a 1% foreign fee + $1 non-network ATM fee.</li>
                <li>• Always select British Pounds (GBP) on card readers to avoid markup.</li>
                <li>
                  • US routing numbers cannot receive UK domestic BACS transfers for the
                  £1,140 stipend.
                </li>
              </ul>
            </div>

            <div className="p-5">
              <p className="brochure-eyebrow text-pine">
                Receiving £1,140 Stipend · Wise / Monzo
              </p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                UK Sort Code Without a Branch Visit
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm font-light text-graphite">
                <li>
                  • Because a 1-semester UK ETA stay is under 6 months, traditional UK banks
                  often decline short-term students.
                </li>
                <li>
                  • <span className="font-normal text-charcoal">Wise (open in US):</span>{' '}
                  Gives a real UK Sort Code &amp; Account Number with no UK visa or address
                  required.
                </li>
                <li>
                  • Confirm via email that Bradford Finance accepts Wise UK details; if a
                  UK-regulated bank is required, open{' '}
                  <span className="font-normal text-charcoal">Monzo</span> in 10 minutes
                  after check-in at The Green.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Verizon Wireless & Step-by-Step Dual-eSIM Subsection */}
        <div>
          <p className="brochure-eyebrow text-pine">
            Mobile Strategy · Verizon Wireless &amp; Dual-eSIM Guide
          </p>
          <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            iPhone Dual-eSIM Setup for a Five-Month Semester
          </h2>
          <p className="mt-2 border-l border-pine pl-5 font-editorial text-lg font-light italic text-graphite">
            Verizon does not offer a standalone temporary European eSIM. Relying solely on
            Verizon roaming for five months risks its 60-day (&gt;50% international usage)
            Primary Use Policy and provides no UK +44 phone number—pairing your Verizon
            line with a UK eSIM solves both for ~$65 total.
          </p>

          {/* Dual-eSIM Live Deadlines */}
          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="py-4 sm:pr-6">
              <p className="brochure-eyebrow">
                Step 1 Cutoff · Verify Unlock &amp; Wi-Fi Calling
              </p>
              <p className="mt-1 mb-2.5 text-xs font-light text-graphite">
                {unlockDeadline.deadlineDisplay}
              </p>
              <CountdownChip
                isoTimestamp={unlockDeadline.isoTimestamp}
                nowMs={nowMs}
                completed={Boolean(selections.completedDeadlines[unlockDeadline.id])}
                compact
              />
            </div>
            <div className="py-4 sm:pl-6">
              <p className="brochure-eyebrow">
                Step 2 Cutoff · Install UK eSIM &amp; Jan Verizon Plan
              </p>
              <p className="mt-1 mb-2.5 text-xs font-light text-graphite">
                {esimDeadline.deadlineDisplay}
              </p>
              <CountdownChip
                isoTimestamp={esimDeadline.isoTimestamp}
                nowMs={nowMs}
                completed={Boolean(selections.completedDeadlines[esimDeadline.id])}
                compact
              />
            </div>
          </div>

          {/* Step-by-Step Dual-eSIM Instructions */}
          <ol className="mt-6 divide-y divide-stone-hairline border-b border-stone-hairline">
            <li className="grid gap-2 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-display text-xl font-light text-pine">01</span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-sm font-medium text-charcoal">
                    Confirm Carrier Unlock &amp; Enable Verizon Wi-Fi Calling
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-bordeaux">
                    By Fri, Dec 18, 2026
                  </span>
                </div>
                <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                  On Wathen IV&apos;s iPhone, open{' '}
                  <span className="font-normal text-charcoal">
                    Settings → General → About → Carrier Lock
                  </span>{' '}
                  and verify it reads{' '}
                  <span className="font-normal text-charcoal">No SIM Restrictions</span>{' '}
                  (Verizon devices purchased on or after Jan 27, 2026 stay locked until paid
                  off in full). While still on Verizon in the US, enable{' '}
                  <span className="font-normal text-charcoal">
                    Settings → Cellular → Verizon → Wi-Fi Calling → ON
                  </span>{' '}
                  on all three family phones.
                </p>
              </div>
            </li>

            <li className="grid gap-2 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-display text-xl font-light text-pine">02</span>
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-sm font-medium text-charcoal">
                    Install Wathen IV&apos;s UK eSIM &amp; Set Mom/Dad&apos;s 7-Day Plan
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-pine">
                    Jan 2 – Jan 5, 2027
                  </span>
                </div>
                <p className="text-sm font-light leading-relaxed text-graphite">
                  Install a no-contract{' '}
                  <span className="font-normal text-charcoal">
                    giffgaff Monthly Rolling eSIM
                  </span>{' '}
                  (£10/mo ≈ $13/mo for ~15 GB 5G data, unlimited UK calls/texts, 5 GB EU
                  roaming, and an instant UK +44 number—no UK credit check). Label the two
                  iPhone lines{' '}
                  <span className="font-normal text-charcoal">US Verizon</span> and{' '}
                  <span className="font-normal text-charcoal">UK giffgaff</span>. Keep
                  Wathen IV on your lowest US Verizon base plan; for Nikki &amp; Wathen&apos;s
                  7-day stay, switch both lines to{' '}
                  <span className="font-normal text-charcoal">
                    Verizon Unlimited Ultimate
                  </span>{' '}
                  for the January billing cycle (then revert after Jan 15).
                </p>
                <a
                  href={VERIFIED_LINKS.giffgaff}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-charcoal px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
                >
                  <span>View giffgaff Rolling Plans</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
                </a>
              </div>
            </li>

            <li className="grid gap-2 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-display text-xl font-light text-pine">03</span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-sm font-medium text-charcoal">
                    Configure Exact iPhone Dual-eSIM Settings Before Boarding
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Fri, Jan 8 · Dulles Gate
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1 text-sm font-light text-graphite">
                  <li>
                    • <span className="font-normal text-charcoal">Cellular Data:</span> Set
                    to <span className="font-normal text-charcoal">UK giffgaff</span> and
                    turn{' '}
                    <span className="font-normal text-charcoal">
                      Allow Cellular Data Switching → OFF
                    </span>{' '}
                    (prevents accidental $12/day TravelPass triggers).
                  </li>
                  <li>
                    • <span className="font-normal text-charcoal">US Verizon line:</span>{' '}
                    Turn On This Line → ON ·{' '}
                    <span className="font-normal text-charcoal">Data Roaming → OFF</span> ·
                    Wi-Fi Calling → ON.
                  </li>
                  <li>
                    • <span className="font-normal text-charcoal">UK giffgaff line:</span>{' '}
                    Turn On This Line → ON ·{' '}
                    <span className="font-normal text-charcoal">Data Roaming → ON</span>{' '}
                    (enables UK + 5 GB EU roaming).
                  </li>
                  <li>
                    •{' '}
                    <span className="font-normal text-charcoal">
                      iMessage &amp; FaceTime:
                    </span>{' '}
                    Keep the US Verizon number &amp; Apple ID checked under Send &amp;
                    Receive so family chats stay seamless.
                  </li>
                </ul>
              </div>
            </li>

            <li className="grid gap-2 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-display text-xl font-light text-pine">04</span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-sm font-medium text-charcoal">
                    Landing at Heathrow &amp; Returning Home in May
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Jan 9 – May 31, 2027
                  </span>
                </div>
                <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                  Upon landing at LHR, UK giffgaff connects to UK 5G immediately while the US
                  Verizon line routes iMessage and US bank 2FA codes over Wi-Fi Calling / UK
                  cellular data for $0 roaming fees. Before flying home in late May, cancel
                  the rolling giffgaff plan in the app with zero penalty and switch Cellular
                  Data back to US Verizon.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Campus Map */}
      <section className="brochure-section">
        <InteractiveMap mode="campus" />
      </section>

      {/* Move-In Checklist */}
      <section id="wathen-checklist" className="brochure-section scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="brochure-eyebrow">Saved Locally on Device</p>
            <h2 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
              Wathen IV&apos;s Move-In Checklist
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.16em] text-pine">
            {completedCount}/{WATHEN_CHECKLIST.length} Ready ({pct}%)
          </span>
        </div>

        <div className="mt-4 h-[2px] w-full bg-stone-hairline">
          <div
            className="h-full bg-pine transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 divide-y divide-stone-hairline border-b border-stone-hairline">
          {WATHEN_CHECKLIST.map((item) => {
            const done = Boolean(selections.wathenChecklist[item.id]);
            return (
              <div key={item.id} className="flex items-start gap-4 py-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  onClick={() => onToggleWathenItem(item.id)}
                  aria-label={`Mark ${item.title} complete`}
                  className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition ${
                    done
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-hairline bg-paper text-transparent hover:border-pine'
                  }`}
                >
                  <Check className="h-4 w-4 stroke-[2]" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className={`font-sans text-sm font-medium text-charcoal ${
                        done ? 'line-through opacity-50' : ''
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`text-[10px] uppercase tracking-[0.16em] ${
                        item.critical && !done ? 'text-bordeaux' : 'text-stone-muted'
                      }`}
                    >
                      {item.timing}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-light leading-relaxed text-graphite">
                    {item.detail}
                  </p>
                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-pine underline underline-offset-4 hover:text-pine-dark"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
