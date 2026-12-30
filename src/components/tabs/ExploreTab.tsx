import React, { useMemo, useState } from 'react';
import { Check, ExternalLink, Heart, MapPin, Navigation, Phone } from 'lucide-react';
import {
  CONFIRMED_DINING,
  CONFIRMED_RAIL,
  CONFIRMED_SKY_GARDEN,
  DECISION_DEADLINES,
  LONDON_HOTELS,
  LONDON_TRACKS,
  RESTAURANTS,
  VERIFIED_LINKS,
} from '../../data/tripData';
import { CityFilter, LondonTrackId, TripSelections } from '../../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../../utils/mapLinks';
import { CountdownChip } from '../CountdownChip';
import { EditorialImage } from '../EditorialImage';
import { InteractiveMap } from '../InteractiveMap';
import { PassportStamp } from '../PassportStamp';
import { SeatMapVisual } from '../SeatMapVisual';
import { TransitCorridorSvg } from '../TransitCorridorSvg';

interface ExploreTabProps {
  selections: TripSelections;
  nowMs: number;
  onSelectTrack: (trackId: LondonTrackId) => void;
  onToggleFavoriteRestaurant: (id: string) => void;
}

export const ExploreTab: React.FC<ExploreTabProps> = ({
  selections,
  nowMs,
  onSelectTrack,
  onToggleFavoriteRestaurant,
}) => {
  const [cityFilter, setCityFilter] = useState<CityFilter>('all');

  const railDeadline = DECISION_DEADLINES.find((d) => d.id === 'lner-rail')!;
  const funDeadline = DECISION_DEADLINES.find((d) => d.id === 'london-bookings')!;

  const selectedHotel =
    LONDON_HOTELS.find((h) => h.id === selections.londonHotel) ?? LONDON_HOTELS[0];
  const selectedTrack =
    LONDON_TRACKS.find((t) => t.id === selections.londonTrack) ?? LONDON_TRACKS[0];

  const filteredRestaurants = useMemo(() => {
    if (cityFilter === 'all') return RESTAURANTS;
    if (cityFilter === 'favorites') {
      return RESTAURANTS.filter((r) =>
        selections.favoriteRestaurants.includes(r.id)
      );
    }
    return RESTAURANTS.filter((r) => r.city === cityFilter);
  }, [cityFilter, selections.favoriteRestaurants]);

  const yorkshireFavs = RESTAURANTS.filter(
    (r) =>
      (r.city === 'Bradford' || r.city === 'Leeds') &&
      selections.favoriteRestaurants.includes(r.id)
  );
  const londonFavs = RESTAURANTS.filter(
    (r) =>
      r.city === 'London' && selections.favoriteRestaurants.includes(r.id)
  );

  const dynamicTimeline = [
    {
      date: 'Fri, Jan 8',
      badge: 'Confirmed · DL 5982',
      location: 'IAD → LHR Overnight (Virgin Atlantic VS 22)',
      title: 'Depart Washington Dulles 7:30 PM EST · Confirmed Row 61 (61D · 61F · 61G)',
      detail:
        'Economy Classic (V) — Entire 3-seat Row 61 taper secured (Wathen IV 61D, Nikki 61F, Wathen III 61G) with 1 free carry-on + 1 free 50 lb checked bag per traveler. Keep Wathen IV’s printed ISEP contract, Bradford acceptance letter, and Jun 7 return receipt in carry-on luggage. Toggle Verizon Data Roaming OFF before takeoff.',
    },
    {
      date: 'Sat, Jan 9',
      badge: 'LHR 7:55 AM · LNER 11:40 AM',
      location: 'Heathrow T3 → King’s Cross (11:40 AM) → Leeds (1:49 PM)',
      title: 'Staffed UK Border Arrival · Confirmed 11:40 AM LNER Azuma (Coach K · Seats 51, 53, 54)',
      detail:
        'Land LHR Terminal 3 at 7:55 AM → Wathen IV clears staffed UK Border Force desk (skip eGates) by ~9:15 AM → Uber XL (50–60m) to King’s Cross → board confirmed 11:40 AM LNER Direct to Leeds (Coach K · Seats 51, 53 & 54 · Ref ••••••R6IR · £105.30), arriving 1:49 PM (5-min level walk to Leeds Marriott). Easy first-night dinner at Gino D’Acampo onsite.',
    },
    {
      date: 'Sun, Jan 10',
      badge: 'Yorkshire',
      location: 'Leeds · Saltaire · Bradford',
      title: 'Morning Fitness, Saltaire Heritage Walk & Bradford Preview',
      detail: `Peloton and weights at Leeds Marriott, brief Uber preview of The Green and Bradford, afternoon stroll through UNESCO Saltaire Village, and dinner${
        yorkshireFavs.length > 0
          ? ` (${yorkshireFavs.map((f) => f.name).join(', ')})`
          : ' at My Peshawar or Flat Iron Leeds'
      }.`,
    },
    {
      date: 'Mon, Jan 11',
      badge: 'Official ISEP Arrival',
      location: 'The Green · University of Bradford',
      title: 'University of Bradford Move-In Day (De Walden Way, BD7 1BP)',
      detail:
        '25-minute Uber from Leeds Marriott directly to The Green. Collect Classic Ensuite keys (bedding pack included; £50 refundable deposit only), settle room essentials, walk the campus route to Richmond Building, and share a celebratory farewell dinner in Bradford.',
    },
    {
      date: 'Tue, Jan 12',
      badge: 'Induction · LNER 11:10 AM',
      location: `Bradford (9:15 AM) · Leeds (11:10 AM) → King’s Cross (1:24 PM)`,
      title: `Wathen IV 9:15 AM Induction (Richmond E59) · Confirmed 11:10 AM LNER South (Coach J · Seats 19, 20)`,
      detail: `Wathen IV arrives at Richmond Building, Room E59 by 9:15 AM for Welcome & Induction (followed by Wed Jan 13 Re-Freshers Fair & his mandatory 30-min IOT appointment Jan 13–15). Nikki & Wathen III depart Leeds on the confirmed 11:10 AM LNER Azuma (Coach J · Seats 19 & 20 · Ref ••••••0Y9N · £57.20), arriving King’s Cross at 1:24 PM. ${selectedHotel.transitPerk}`,
    },
    {
      date: 'Wed, Jan 13',
      badge: `Sky Garden 11 AM · Track ${selectedTrack.number}`,
      location: 'Sky Garden (11:00 AM) · Central London',
      title: `Confirmed 11:00 AM Sky Garden · ${selectedTrack.name}`,
      detail: `Confirmed Sky Garden public access at 11:00 AM GMT (Order ${CONFIRMED_SKY_GARDEN.maskedOrder} · arrive by 10:45 AM with E-tickets & photo ID). ${selectedTrack.wedPlan}${
        londonFavs.length > 0
          ? ` Highlighted dining selection: ${londonFavs[0].name}.`
          : ''
      }`,
    },
    {
      date: 'Thu, Jan 14',
      badge: `Blacklock 5:30 PM · Track ${selectedTrack.number}`,
      location: 'Central London · Blacklock Covent Garden (5:30 PM)',
      title: 'London Finale · Confirmed 5:30 PM Farewell Dinner at Blacklock Covent Garden',
      detail: `${selectedTrack.thuPlan} Confirmed OpenTable dinner at ${CONFIRMED_DINING.blacklock.venue} (${CONFIRMED_DINING.blacklock.address}) at ${CONFIRMED_DINING.blacklock.reservationTime} — ${CONFIRMED_DINING.blacklock.party} (Conf ${CONFIRMED_DINING.blacklock.maskedConf} · ${CONFIRMED_DINING.blacklock.tableDuration}).`,
    },
    {
      date: 'Fri, Jan 15',
      badge: 'Confirmed · DL 5983',
      location: `${selectedHotel.shortName} → LHR T3 (2:00 PM) → IAD (5:40 PM)`,
      title: 'Relaxed Morning · Depart Heathrow 2:00 PM GMT → Arrive Dulles 5:40 PM EST',
      detail: `Unhurried London breakfast—depart hotel ~10:15–10:45 AM. ${selectedHotel.airportReturnNote} Nonstop DL 5983 / Virgin Atlantic VS 21 home to Dulles.`,
    },
  ];

  return (
    <div>
      {/* Editorial Hero & Subtle In-Page Navigation */}
      <section className="pb-8 border-b border-stone-hairline">
        <EditorialImage
          slug="yorkshire-station"
          alt="LNER Azuma high-speed train beneath a historic Yorkshire Victorian glass railway canopy"
          eyebrow="Rail, Regional Maps, Curated London & Dining"
          caption="Seamless Rail & Curated Days"
          aspectClass="aspect-[16/9] sm:aspect-[16/8]"
        />

        {/* Editorial Chapter Jump Links */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-stone-hairline pb-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { href: '#explore-rail', label: '01 · Confirmed Rail' },
              { href: '#explore-maps', label: '02 · Maps' },
              { href: '#explore-tracks', label: '03 · London Tracks' },
              { href: '#explore-dining', label: '04 · Dining' },
              { href: '#explore-timeline', label: '05 · Day-by-Day' },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="inline-flex min-h-[40px] items-center text-xs uppercase tracking-[0.16em] text-graphite transition hover:text-pine"
              >
                {anchor.label}
              </a>
            ))}
          </div>
          <CountdownChip
            isoTimestamp={railDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[railDeadline.id])}
            compact
          />
        </div>

        <p className="mt-5 border-l border-pine pl-5 font-editorial text-lg font-light italic text-charcoal">
          Both direct LNER high-speed rail legs between King’s Cross and Leeds are now
          confirmed (£{CONFIRMED_RAIL.combinedTotalGbp.toFixed(2)} GBP combined), eliminating
          rental cars and roundabout driving throughout the week.
        </p>
      </section>

      {/* Confirmed LNER Direct Rail Tickets */}
      <section id="explore-rail" className="brochure-section scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Confirmed {CONFIRMED_RAIL.bookedDate} · {CONFIRMED_RAIL.operator}
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Confirmed LNER High-Speed Rail Tickets
            </h2>
            <p className="mt-1 text-xs font-light uppercase tracking-[0.14em] text-graphite">
              Advance Single eTickets · Reserved Seats Both Ways · Refs Masked
            </p>
          </div>
          <div className="text-right">
            <p className="brochure-eyebrow">Combined Paid (Both Legs)</p>
            <p className="font-display text-3xl font-normal text-pine">
              £{CONFIRMED_RAIL.combinedTotalGbp.toFixed(2)} GBP
            </p>
          </div>
        </div>

        <div className="grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {/* Northbound Leg: Sat Jan 9 */}
          <div className="flex flex-col justify-between p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <p className="brochure-eyebrow text-pine">
                  Northbound · Ref {CONFIRMED_RAIL.outbound.maskedRef}
                </p>
                <span className="font-display text-2xl text-charcoal">
                  £{CONFIRMED_RAIL.outbound.totalGbp.toFixed(2)}
                </span>
              </div>
              <h3 className="font-display text-2xl font-normal text-charcoal">
                {CONFIRMED_RAIL.outbound.route}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-pine">
                {CONFIRMED_RAIL.outbound.date} · {CONFIRMED_RAIL.outbound.duration}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-hairline/70">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Depart King’s Cross
                  </p>
                  <p className="mt-0.5 font-display text-xl text-charcoal">
                    {CONFIRMED_RAIL.outbound.departTime}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Arrive Leeds
                  </p>
                  <p className="mt-0.5 font-display text-xl text-charcoal">
                    {CONFIRMED_RAIL.outbound.arriveTime}
                  </p>
                </div>
              </div>

              <p className="pt-1 text-sm font-normal text-charcoal">
                {CONFIRMED_RAIL.outbound.coach} · {CONFIRMED_RAIL.outbound.seats}
              </p>
              <p className="text-xs font-light text-graphite">
                {CONFIRMED_RAIL.outbound.travelers} · {CONFIRMED_RAIL.outbound.fareType} (£
                {CONFIRMED_RAIL.outbound.perPersonGbp.toFixed(2)} ea)
              </p>
            </div>

            <div className="pt-3 border-t border-stone-hairline/70 flex items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                Departs In
              </span>
              <CountdownChip
                isoTimestamp={CONFIRMED_RAIL.outbound.isoDepart}
                nowMs={nowMs}
                compact
              />
            </div>
          </div>

          {/* Southbound Leg: Tue Jan 12 */}
          <div className="flex flex-col justify-between p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <p className="brochure-eyebrow text-pine">
                  Southbound · Ref {CONFIRMED_RAIL.returnLeg.maskedRef}
                </p>
                <span className="font-display text-2xl text-charcoal">
                  £{CONFIRMED_RAIL.returnLeg.totalGbp.toFixed(2)}
                </span>
              </div>
              <h3 className="font-display text-2xl font-normal text-charcoal">
                {CONFIRMED_RAIL.returnLeg.route}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-pine">
                {CONFIRMED_RAIL.returnLeg.date} · {CONFIRMED_RAIL.returnLeg.duration}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-hairline/70">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Depart Leeds
                  </p>
                  <p className="mt-0.5 font-display text-xl text-charcoal">
                    {CONFIRMED_RAIL.returnLeg.departTime}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                    Arrive King’s Cross
                  </p>
                  <p className="mt-0.5 font-display text-xl text-charcoal">
                    {CONFIRMED_RAIL.returnLeg.arriveTime}
                  </p>
                </div>
              </div>

              <p className="pt-1 text-sm font-normal text-charcoal">
                {CONFIRMED_RAIL.returnLeg.coach} · {CONFIRMED_RAIL.returnLeg.seats}
              </p>
              <p className="text-xs font-light text-graphite">
                {CONFIRMED_RAIL.returnLeg.travelers} · {CONFIRMED_RAIL.returnLeg.fareType} (£
                {CONFIRMED_RAIL.returnLeg.perPersonGbp.toFixed(2)} ea)
              </p>
            </div>

            <div className="pt-3 border-t border-stone-hairline/70 flex items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-stone-muted">
                Departs In
              </span>
              <CountdownChip
                isoTimestamp={CONFIRMED_RAIL.returnLeg.isoDepart}
                nowMs={nowMs}
                compact
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-l border-pine pl-5 sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs font-light leading-relaxed text-graphite">
            <p>
              <span className="font-medium text-charcoal">eTickets &amp; Wallet:</span>{' '}
              {CONFIRMED_RAIL.ticketFormat}
            </p>
            <p>
              <span className="font-medium text-charcoal">Luggage Allowance:</span>{' '}
              {CONFIRMED_RAIL.luggageRule}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={VERIFIED_LINKS.lnerMyBookings}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
            >
              <span>LNER My Bookings</span>
              <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
            <a
              href={VERIFIED_LINKS.lnerLuggage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-stone-hairline bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
            >
              <span>Luggage Guide</span>
              <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </section>

      {/* Dual Maps */}
      <section id="explore-maps" className="brochure-section scroll-mt-24 space-y-12">
        <TransitCorridorSvg selectedHotel={selections.londonHotel} />
        <div className="border-t border-stone-hairline pt-10">
          <InteractiveMap mode="full" initialRegion="yorkshire" />
        </div>
      </section>

      {/* Nikki's 3 London Getaway Tracks & Confirmed London Bookings */}
      <section id="explore-tracks" className="brochure-section scroll-mt-24">
        {/* Confirmed London Timed Entry: Sky Garden */}
        <div className="mb-10 pb-8 border-b border-stone-hairline">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="brochure-eyebrow text-pine">
                Confirmed London Booking ({CONFIRMED_SKY_GARDEN.bookedDate}) · Order{' '}
                {CONFIRMED_SKY_GARDEN.maskedOrder}
              </p>
              <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
                {CONFIRMED_SKY_GARDEN.venue}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-light text-graphite">
                <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
                <span>{CONFIRMED_SKY_GARDEN.address}</span>
              </p>
            </div>
            <PassportStamp
              label="Confirmed ✓"
              sublabel="Wed Jan 13 · 11 AM"
              tone="emerald"
            />
          </div>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="bg-pine-tint/45 p-4">
              <p className="brochure-eyebrow text-pine">Confirmed Entry Slot</p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                {CONFIRMED_SKY_GARDEN.visitDate}
              </p>
              <p className="text-sm font-medium text-pine">
                {CONFIRMED_SKY_GARDEN.visitTime}
              </p>
            </div>
            <div className="p-4">
              <p className="brochure-eyebrow">Tickets &amp; Guests</p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                {CONFIRMED_SKY_GARDEN.priceLabel}
              </p>
              <p className="mt-0.5 text-xs font-light text-graphite">
                {CONFIRMED_SKY_GARDEN.travelers}
              </p>
            </div>
            <div className="p-4 flex flex-col justify-between">
              <div>
                <p className="brochure-eyebrow">Entry Countdown</p>
                <p className="mt-1 mb-2 text-xs font-light text-graphite">
                  {CONFIRMED_SKY_GARDEN.ticketType}
                </p>
              </div>
              <CountdownChip
                isoTimestamp={CONFIRMED_SKY_GARDEN.isoTimestamp}
                nowMs={nowMs}
                compact
              />
            </div>
          </div>

          {/* Arrival Protocol & Directions */}
          <div className="mt-5 flex flex-col justify-between gap-4 border-l border-pine pl-5 sm:flex-row sm:items-center">
            <p className="text-sm font-light leading-relaxed text-graphite">
              <span className="font-medium text-charcoal">Arrival Protocol:</span>{' '}
              {CONFIRMED_SKY_GARDEN.arrivalTip}
            </p>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={getAppleMapsUrl(
                  'Sky Garden London',
                  CONFIRMED_SKY_GARDEN.lat,
                  CONFIRMED_SKY_GARDEN.lng
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
              >
                <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Apple Maps</span>
              </a>
              <a
                href={getGoogleMapsUrl(
                  'Sky Garden London',
                  CONFIRMED_SKY_GARDEN.address,
                  CONFIRMED_SKY_GARDEN.lat,
                  CONFIRMED_SKY_GARDEN.lng
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-stone-hairline bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
              >
                <MapPin className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Confirmed London Farewell Dinner: Blacklock Covent Garden */}
        <div id="explore-blacklock" className="mb-10 pb-8 border-b border-stone-hairline scroll-mt-24">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="brochure-eyebrow text-pine">
                Confirmed OpenTable Dinner ({CONFIRMED_DINING.blacklock.bookedDate}) · Conf{' '}
                {CONFIRMED_DINING.blacklock.maskedConf}
              </p>
              <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
                {CONFIRMED_DINING.blacklock.venue}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-light text-graphite">
                <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
                <span>{CONFIRMED_DINING.blacklock.address}</span>
              </p>
            </div>
            <PassportStamp
              label="Confirmed ✓"
              sublabel="Thu Jan 14 · 5:30 PM"
              tone="emerald"
            />
          </div>

          <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="bg-pine-tint/45 p-4">
              <p className="brochure-eyebrow text-pine">Confirmed Seating</p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                {CONFIRMED_DINING.blacklock.reservationDate}
              </p>
              <p className="text-sm font-medium text-pine">
                {CONFIRMED_DINING.blacklock.reservationTime}
              </p>
            </div>
            <div className="p-4">
              <p className="brochure-eyebrow">Party &amp; Duration</p>
              <p className="mt-1.5 font-display text-xl text-charcoal">
                Table for 2
              </p>
              <p className="mt-0.5 text-xs font-light text-graphite">
                {CONFIRMED_DINING.blacklock.party} · {CONFIRMED_DINING.blacklock.tableDuration}
              </p>
            </div>
            <div className="p-4 flex flex-col justify-between">
              <div>
                <p className="brochure-eyebrow">Dinner Countdown</p>
                <p className="mt-1 mb-2 text-xs font-light text-graphite">
                  OpenTable Conf{' '}
                  <span className="font-mono text-charcoal">
                    {CONFIRMED_DINING.blacklock.maskedConf}
                  </span>
                </p>
              </div>
              <CountdownChip
                isoTimestamp={CONFIRMED_DINING.blacklock.isoTimestamp}
                nowMs={nowMs}
                compact
              />
            </div>
          </div>

          {/* Dining Notes & Quick Actions */}
          <div className="mt-5 flex flex-col justify-between gap-4 border-l border-pine pl-5 sm:flex-row sm:items-center">
            <p className="text-sm font-light leading-relaxed text-graphite">
              <span className="font-medium text-charcoal">Dining Notes:</span>{' '}
              {CONFIRMED_DINING.blacklock.gracePeriodNote}
            </p>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={CONFIRMED_DINING.blacklock.phoneHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
              >
                <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Call {CONFIRMED_DINING.blacklock.phone}</span>
              </a>
              <a
                href={getAppleMapsUrl(
                  CONFIRMED_DINING.blacklock.venue,
                  CONFIRMED_DINING.blacklock.lat,
                  CONFIRMED_DINING.blacklock.lng
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-charcoal bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
              >
                <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Apple Maps</span>
              </a>
              <a
                href={getGoogleMapsUrl(
                  CONFIRMED_DINING.blacklock.venue,
                  CONFIRMED_DINING.blacklock.address,
                  CONFIRMED_DINING.blacklock.lat,
                  CONFIRMED_DINING.blacklock.lng
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-stone-hairline bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
              >
                <MapPin className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Tuesday, Jan 12 – Friday, Jan 15 · Curated Pacing
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Three London Itineraries
            </h2>
          </div>
          <CountdownChip
            isoTimestamp={funDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[funDeadline.id])}
            compact
          />
        </div>

        <div className="mt-6 divide-y divide-stone-hairline border-y border-stone-hairline">
          {LONDON_TRACKS.map((track) => {
            const active = selections.londonTrack === track.id;
            return (
              <div
                key={track.id}
                role="radio"
                tabIndex={0}
                aria-checked={active}
                onClick={() => onSelectTrack(track.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTrack(track.id);
                  }
                }}
                className={`cursor-pointer py-6 transition ${
                  active
                    ? 'border-l-2 border-l-pine bg-paper px-5'
                    : 'px-2 hover:bg-paper/60 sm:px-5'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-pine">
                      Track 0{track.number}
                      {active ? ' · Active in Itinerary' : ''}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-normal text-charcoal">
                      {track.name}
                    </h3>
                    <p className="mt-1 font-editorial text-lg font-light italic text-graphite">
                      {track.vibe}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-pine bg-pine text-white'
                        : 'border-stone-muted bg-paper'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 stroke-[2]" />}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm font-light text-graphite">
                  {track.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pine" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs font-light text-stone-muted">
                  <span className="font-medium uppercase tracking-[0.12em] text-charcoal">
                    Note:{' '}
                  </span>
                  {track.proTip}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curated Dining Guide (Zero Oysters, Protein-Forward) */}
      <section id="explore-dining" className="brochure-section scroll-mt-24 space-y-6">
        <EditorialImage
          slug="british-feast"
          alt="Seared dry-aged British steak, roasted chops, Yorkshire puddings, greens and rich gravy by candlelight"
          eyebrow="Bradford · Leeds · London · Twelve Selected Tables"
          caption="Protein-Forward Dining · Strictly Zero Oysters"
          aspectClass="aspect-[16/9] sm:aspect-[16/8]"
        />

        <div className="flex flex-wrap items-baseline justify-between gap-3 pt-2">
          <div>
            <p className="brochure-eyebrow text-pine">Curated Table List</p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Favorite Restaurants to Save
            </h2>
          </div>
          <PassportStamp label="Zero Oysters" tone="emerald" />
        </div>

        {/* Minimal Underline Filter Tabs */}
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-b border-stone-hairline">
          {(
            [
              { id: 'all', label: `All (${RESTAURANTS.length})` },
              { id: 'Bradford', label: 'Bradford' },
              { id: 'Leeds', label: 'Leeds' },
              { id: 'London', label: 'London' },
              {
                id: 'favorites',
                label: `Saved (${selections.favoriteRestaurants.length})`,
              },
            ] as const
          ).map((pill) => {
            const active = cityFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setCityFilter(pill.id)}
                className={`min-h-[44px] border-b-2 px-1 py-2 text-xs uppercase tracking-[0.15em] transition ${
                  active
                    ? 'border-pine font-medium text-charcoal'
                    : 'border-transparent font-light text-graphite hover:text-charcoal'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {filteredRestaurants.length === 0 ? (
          <p className="py-8 text-center text-sm font-light text-graphite">
            No restaurants saved yet—tap the heart beside any table to add it to your
            summary.
          </p>
        ) : (
          <div className="grid divide-y divide-stone-hairline border-b border-stone-hairline sm:grid-cols-2 sm:gap-x-10">
            {filteredRestaurants.map((rest) => {
              const isFav = selections.favoriteRestaurants.includes(rest.id);
              return (
                <article
                  key={rest.id}
                  className="flex flex-col justify-between py-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone-muted">
                          {rest.city} · {rest.rating} ★
                          {rest.id === 'blacklock' && (
                            <span className="ml-2 text-pine">
                              · Confirmed Thu Jan 14 · 5:30 PM ✓
                            </span>
                          )}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-normal text-charcoal">
                          {rest.name}
                        </h3>
                        <p className="text-xs font-normal tracking-wide text-pine">
                          {rest.cuisine}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleFavoriteRestaurant(rest.id)}
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `Remove ${rest.name} from favorites`
                            : `Add ${rest.name} to favorites`
                        }
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition ${
                          isFav
                            ? 'border-pine bg-pine text-white'
                            : 'border-stone-hairline bg-paper text-graphite hover:border-charcoal hover:text-charcoal'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 stroke-[1.6] ${isFav ? 'fill-current' : ''}`}
                        />
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm font-light leading-relaxed text-graphite">
                      {rest.proteinHighlight}
                    </p>
                    <p className="mt-1.5 text-xs font-light italic text-stone-muted">
                      {rest.bookingTip}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-4 text-xs">
                    <a
                      href={getAppleMapsUrl(rest.name, rest.lat, rest.lng)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 uppercase tracking-[0.12em] text-charcoal underline underline-offset-4 hover:text-pine"
                    >
                      <Navigation className="h-3 w-3 stroke-[1.5]" />
                      <span>Apple Maps</span>
                    </a>
                    <a
                      href={getGoogleMapsUrl(
                        rest.name,
                        rest.address,
                        rest.lat,
                        rest.lng
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 uppercase tracking-[0.12em] text-graphite underline underline-offset-4 hover:text-charcoal"
                    >
                      <MapPin className="h-3 w-3 stroke-[1.5]" />
                      <span>Google Photos</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Dynamic Master Itinerary */}
      <section id="explore-timeline" className="brochure-section scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Synchronized With Your Active Selections
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Day-by-Day Itinerary · January 8–15
            </h2>
            <p className="mt-1 text-xs font-light uppercase tracking-[0.14em] text-graphite">
              DL 5982 &amp; DL 5983 Confirmed · LNER Coach K / Coach J Confirmed ·{' '}
              {selectedHotel.shortName} · Track 0{selectedTrack.number}
            </p>
          </div>
        </div>

        {/* Visual Cabin Seating Summary Inside Itinerary */}
        <div className="mt-6">
          <SeatMapVisual compact />
        </div>

        <ol className="mt-6 divide-y divide-stone-hairline border-y border-stone-hairline">
          {dynamicTimeline.map((day) => {
            const isMoveIn = day.date === 'Mon, Jan 11';
            return (
              <li
                key={day.date}
                className={`grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-6 ${
                  isMoveIn ? 'bg-pine-tint/45 px-4 -mx-4' : ''
                }`}
              >
                <div>
                  <p className="font-display text-2xl font-normal text-charcoal">
                    {day.date}
                  </p>
                  <p
                    className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] ${
                      isMoveIn ? 'text-pine' : 'text-stone-muted'
                    }`}
                  >
                    {day.badge}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-pine">
                    {day.location}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-normal text-charcoal">
                    {day.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
                    {day.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
