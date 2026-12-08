import React, { useMemo, useState } from 'react';
import { Check, Heart, MapPin, Navigation } from 'lucide-react';
import {
  DECISION_DEADLINES,
  LONDON_HOTELS,
  LONDON_TRACKS,
  RESTAURANTS,
} from '../../data/tripData';
import { CityFilter, LondonTrackId, TripSelections } from '../../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../../utils/mapLinks';
import { CountdownChip } from '../CountdownChip';
import { EditorialImage } from '../EditorialImage';
import { InteractiveMap } from '../InteractiveMap';
import { PassportStamp } from '../PassportStamp';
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

  const isFriOutbound = selections.flightDate === 'fri-jan-8';
  const seatingText =
    selections.seatingTier === 'econ-delight'
      ? 'Economy Delight (34" pitch)'
      : 'Full Premium Economy (38" pitch)';

  const dynamicTimeline = [
    {
      date: 'Fri, Jan 8',
      badge: isFriOutbound ? 'Departure Evening' : 'Preparation',
      location: isFriOutbound ? 'IAD → LHR Overnight' : 'Virginia',
      title: isFriOutbound
        ? `Overnight Nonstop IAD → LHR · ${seatingText}`
        : 'Final Preparation (Saturday Departure Selected)',
      detail: isFriOutbound
        ? '6:00 PM EST departure to London Heathrow. Keep Wathen IV’s printed ISEP contract and University of Bradford acceptance letter in carry-on luggage.'
        : 'Note: Departing Friday Jan 8 reduces airfare by $610 and adds a calm Yorkshire recovery day ahead of Monday move-in.',
    },
    {
      date: 'Sat, Jan 9',
      badge: isFriOutbound ? 'Yorkshire Arrival' : 'Departure Evening',
      location: isFriOutbound ? 'Heathrow → King’s Cross → Leeds' : 'IAD → LHR Overnight',
      title: isFriOutbound
        ? 'Staffed UK Border Arrival · LNER High-Speed Rail to Leeds'
        : `Overnight Nonstop IAD → LHR · ${seatingText}`,
      detail: isFriOutbound
        ? 'Wathen IV clears the staffed Border Force desk → Uber XL (50–60m) to King’s Cross → direct 2h 15m LNER Azuma to Leeds Marriott. Relaxed first dinner at Gino D’Acampo onsite.'
        : 'Overnight transatlantic crossing to Heathrow with Sunday morning rail transfer directly to Leeds.',
    },
    {
      date: 'Sun, Jan 10',
      badge: 'Yorkshire',
      location: 'Leeds · Saltaire · Bradford',
      title: isFriOutbound
        ? 'Morning Fitness, Saltaire Heritage Walk & Bradford Preview'
        : 'Heathrow Arrival · LNER Direct to Leeds Marriott',
      detail: isFriOutbound
        ? `Peloton and weights at Leeds Marriott, brief Uber preview of The Green and Bradford, afternoon stroll through UNESCO Saltaire Village, and dinner${
            yorkshireFavs.length > 0
              ? ` (${yorkshireFavs.map((f) => f.name).join(', ')})`
              : ' at My Peshawar or Flat Iron Leeds'
          }.`
        : 'Clear staffed Heathrow Border Force desk, travel via Uber XL to King’s Cross, and take LNER direct to Leeds Marriott ahead of Monday arrival.',
    },
    {
      date: 'Mon, Jan 11',
      badge: 'Official ISEP Arrival',
      location: 'The Green · University of Bradford',
      title: 'University of Bradford Move-In Day (De Walden Way, BD7 1BP)',
      detail:
        '25-minute Uber from Leeds Marriott directly to The Green. Collect Classic Ensuite keys (bedding pack included; £50 refundable deposit only), settle room essentials, attend Welcome & Induction, and share a celebratory farewell dinner in Bradford.',
    },
    {
      date: 'Tue, Jan 12',
      badge: 'London Begins',
      location: `Leeds → ${selectedHotel.shortName}`,
      title: `LNER Direct South to London · Check-In at ${selectedHotel.shortName}`,
      detail: `Morning coffee with Wathen IV followed by the 2h 15m LNER Azuma south to King’s Cross. ${selectedHotel.transitPerk}`,
    },
    {
      date: 'Wed, Jan 13',
      badge: `Track ${selectedTrack.number} · Day One`,
      location: 'Central London',
      title: selectedTrack.name,
      detail: `${selectedTrack.wedPlan}${
        londonFavs.length > 0
          ? ` Highlighted dining selection: ${londonFavs[0].name}.`
          : ''
      }`,
    },
    {
      date: 'Thu, Jan 14',
      badge: `Track ${selectedTrack.number} · Day Two`,
      location: 'Central London',
      title: 'London Finale & Farewell Dinner',
      detail: `${selectedTrack.thuPlan}${
        londonFavs.length > 1
          ? ` Farewell dinner selection: ${londonFavs[1].name}.`
          : londonFavs.length === 1
          ? ` Farewell dinner selection: ${londonFavs[0].name}.`
          : ' Consider Blacklock Covent Garden or Brother Marcus (reserve by Dec 22).'
      }`,
    },
    {
      date: 'Fri, Jan 15',
      badge: 'Return Flight',
      location: `${selectedHotel.shortName} → LHR → IAD`,
      title: 'Airport Transfer & Nonstop Return to Dulles',
      detail: `${selectedHotel.airportReturnNote} Nonstop return flight from London Heathrow to Washington Dulles.`,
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
              { href: '#explore-maps', label: '01 · Maps' },
              { href: '#explore-tracks', label: '02 · London Tracks' },
              { href: '#explore-dining', label: '03 · Dining' },
              { href: '#explore-timeline', label: '04 · Day-by-Day' },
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
          Direct LNER high-speed rail between King’s Cross and Leeds paired with local Ubers
          eliminates rental cars and roundabout driving throughout the week.
        </p>
      </section>

      {/* Dual Maps */}
      <section id="explore-maps" className="brochure-section scroll-mt-24 space-y-12">
        <TransitCorridorSvg selectedHotel={selections.londonHotel} />
        <div className="border-t border-stone-hairline pt-10">
          <InteractiveMap mode="full" initialRegion="yorkshire" />
        </div>
      </section>

      {/* Nikki's 3 London Getaway Tracks */}
      <section id="explore-tracks" className="brochure-section scroll-mt-24">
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
              {isFriOutbound ? 'Fri Jan 8 Crossing' : 'Sat Jan 9 Crossing'} ·{' '}
              {selectedHotel.shortName} · Track 0{selectedTrack.number}
            </p>
          </div>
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
