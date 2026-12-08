import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  Check,
  Compass,
  Heart,
  MapPin,
  Navigation,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  DECISION_DEADLINES,
  LONDON_HOTELS,
  LONDON_TRACKS,
  RESTAURANTS,
} from '../../data/tripData';
import {
  CityFilter,
  LondonTrackId,
  TripSelections,
} from '../../types';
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
      badge: isFriOutbound ? 'Departure Night' : 'Home Prep Day',
      location: isFriOutbound ? 'IAD → LHR Overnight' : 'Virginia Home',
      title: isFriOutbound
        ? `Wheels Up! Nonstop IAD → LHR (${seatingText})`
        : 'Final Packing Day (Sat Departure Selected)',
      detail: isFriOutbound
        ? '6:00 PM EST nonstop flight to London Heathrow. Keep Wathen IV’s printed ISEP contract & acceptance letter in his carry-on!'
        : 'Note: Switching to Fri Jan 8 saves $610 and adds a full Leeds recovery day before Monday move-in.',
    },
    {
      date: 'Sat, Jan 9',
      badge: isFriOutbound ? 'Yorkshire Arrival' : 'Departure Night',
      location: isFriOutbound ? 'Heathrow → King’s Cross → Leeds' : 'IAD → LHR Overnight',
      title: isFriOutbound
        ? 'Skip Heathrow eGates → LNER High-Speed Rail → Leeds Marriott'
        : `Evening Nonstop IAD → LHR (${seatingText})`,
      detail: isFriOutbound
        ? 'Wathen IV sees a staffed Border Force officer → Uber XL (50–60m) to King’s Cross → Direct LNER Azuma (2h 15m) to Leeds Marriott. Easy jet-lag dinner at Gino D’Acampo downstairs!'
        : 'Overnight flight to Heathrow. Tighter turnaround Sunday morning straight up to Leeds.',
    },
    {
      date: 'Sun, Jan 10',
      badge: 'Yorkshire Exploration',
      location: 'Leeds, Bradford & Saltaire',
      title: isFriOutbound
        ? 'Leeds Morning Workout, Saltaire Heritage Walk & Bradford Preview'
        : 'Land LHR → Skip eGates → LNER Direct to Leeds Marriott',
      detail: isFriOutbound
        ? `Peloton/weights at Leeds Marriott, quick 25-min Uber to scout The Green & Bradford, stroll UNESCO Saltaire Village, and celebratory family dinner${
            yorkshireFavs.length > 0
              ? ` (Nikki’s stars: ${yorkshireFavs.map((f) => f.name).join(', ')})`
              : ' (My Peshawar or Flat Iron Leeds)'
          }.`
        : 'Clear staffed Heathrow Border Force desk → Uber XL to King’s Cross → LNER to Leeds Marriott → rest up for Monday move-in.',
    },
    {
      date: 'Mon, Jan 11',
      badge: 'MISSION DAY ★',
      location: 'The Green · Univ. of Bradford',
      title: 'Official ISEP Move-In Day at The Green (BD7 1BP)',
      detail:
        '25-min Uber from Leeds Marriott directly to De Walden Way. Grab Wathen IV’s Classic Ensuite key (bedding included! £50 refundable deposit only), stock his kitchen essentials, attend Welcome & Induction kickoff, and share a proud send-off meal at MyLahore or My Peshawar!',
    },
    {
      date: 'Tue, Jan 12',
      badge: 'London Finale Begins',
      location: `Leeds → ${selectedHotel.shortName}`,
      title: `LNER Direct South to London · Check In at ${selectedHotel.shortName}`,
      detail: `Morning hugs & coffee with Wathen IV → 2h 15m LNER Azuma back to King’s Cross. ${selectedHotel.transitPerk} Evening toast for Nikki & Wathen!`,
    },
    {
      date: 'Wed, Jan 13',
      badge: `Track ${selectedTrack.number} · Day 1`,
      location: 'Central London',
      title: selectedTrack.name,
      detail: `${selectedTrack.wedPlan}${
        londonFavs.length > 0
          ? ` Dinner pick from Nikki’s favorites: ${londonFavs[0].name}.`
          : ''
      }`,
    },
    {
      date: 'Thu, Jan 14',
      badge: `Track ${selectedTrack.number} · Day 2`,
      location: 'Central London',
      title: `London Finale & Farewell Feast`,
      detail: `${selectedTrack.thuPlan}${
        londonFavs.length > 1
          ? ` Farewell feast pick: ${londonFavs[1].name}.`
          : londonFavs.length === 1
          ? ` Farewell feast pick: ${londonFavs[0].name}.`
          : ' Book Blacklock Covent Garden or Brother Marcus by Dec 22!'
      }`,
    },
    {
      date: 'Fri, Jan 15',
      badge: 'Homebound',
      location: `${selectedHotel.shortName} → LHR → IAD`,
      title: 'Airport Transfer & Nonstop Flight Home to Dulles',
      detail: `${selectedHotel.airportReturnNote} Nonstop LHR → IAD with mission accomplished and Wathen IV settled in Yorkshire!`,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Editorial Header */}
      <EditorialImage
        slug="yorkshire-station"
        alt="Crimson and white LNER Azuma high-speed train beneath historic Yorkshire Victorian glass station roof"
        eyebrow="Rail, Maps, London Tracks & Zero-Oyster Dining"
        caption="Zero Roundabout Loops: High-Speed Rail & Curated London"
        aspectClass="aspect-[16/9] sm:aspect-[16/8]"
      />

      {/* Quick Anchor Bar */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card">
        {[
          { href: '#explore-maps', label: 'Maps' },
          { href: '#explore-tracks', label: 'Tracks' },
          { href: '#explore-dining', label: 'Dining' },
          { href: '#explore-timeline', label: 'Timeline' },
        ].map((anchor) => (
          <a
            key={anchor.href}
            href={anchor.href}
            className="flex min-h-[42px] items-center justify-center rounded-xl bg-mist px-2 text-xs font-extrabold text-ink transition hover:bg-emerald-york hover:text-white"
          >
            {anchor.label}
          </a>
        ))}
      </div>

      {/* Griswold Rail Quote + Rail Deadline */}
      <div className="editorial-card border-l-4 border-l-crimson-rail p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-crimson-rail">
              LNER High-Speed Rail Strategy
            </p>
            <p className="mt-1 font-editorial text-xl font-semibold italic leading-snug text-ink">
              “Zero Lambeth Bridge Roundabout Loops — Direct LNER High-Speed Rail &amp;
              Local Ubers.”
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {railDeadline.whyItMatters}
            </p>
          </div>
          <CountdownChip
            isoTimestamp={railDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[railDeadline.id])}
            compact
          />
        </div>
      </div>

      {/* DUAL INTERACTIVE MAPS */}
      <div id="explore-maps" className="scroll-mt-24 space-y-5">
        <TransitCorridorSvg selectedHotel={selections.londonHotel} />
        <InteractiveMap mode="full" initialRegion="yorkshire" />
      </div>

      {/* NIKKI'S 3 LONDON GETAWAY TRACKS */}
      <section
        id="explore-tracks"
        className="editorial-card scroll-mt-24 p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              <Compass className="h-3.5 w-3.5" />
              <span>Tue Jan 12 – Fri Jan 15 · Pick Your Vibe</span>
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Nikki&apos;s 3 London Getaway Tracks
            </h2>
          </div>
          <CountdownChip
            isoTimestamp={funDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[funDeadline.id])}
            compact
          />
        </div>

        <div className="space-y-3">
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
                className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                  active
                    ? 'border-emerald-york bg-emerald-light/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                        active
                          ? 'bg-emerald-york text-white'
                          : 'bg-mist text-slate-600'
                      }`}
                    >
                      Track {track.number}
                      {active ? ' · Selected for Timeline ✓' : ''}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">
                      {track.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-600">{track.vibe}</p>
                  </div>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                      active
                        ? 'border-emerald-york bg-emerald-york text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {active && <Check className="h-4 w-4 stroke-[2.8]" />}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {track.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-luggage" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700">
                  <strong>Tip:</strong> {track.proTip}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ZERO-OYSTER PROTEIN-FORWARD DINING GUIDE */}
      <section
        id="explore-dining"
        className="scroll-mt-24 space-y-4"
      >
        <EditorialImage
          slug="british-feast"
          alt="Seared dry-aged British steak, roasted chops, Yorkshire puddings, greens and rich gravy by candlelight"
          eyebrow="Curated Family Dining · Tap Hearts to Favorite"
          caption="100% Zero-Oyster · Protein-Forward Eats"
          aspectClass="aspect-[16/9] sm:aspect-[16/8]"
        />

        <div className="editorial-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Bradford · Leeds · London (12 Vetted Spots)</span>
              </p>
              <h2 className="font-display text-xl font-bold text-ink">
                Tap Hearts to Add to Your Share Picks
              </h2>
            </div>
            <PassportStamp label="ZERO OYSTERS" tone="emerald" rotate="right" />
          </div>

          {/* Filter Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `All (${RESTAURANTS.length})` },
                { id: 'Bradford', label: 'Bradford (4)' },
                { id: 'Leeds', label: 'Leeds (4)' },
                { id: 'London', label: 'London (4)' },
                {
                  id: 'favorites',
                  label: `Favorites (${selections.favoriteRestaurants.length})`,
                },
              ] as const
            ).map((pill) => {
              const active = cityFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setCityFilter(pill.id)}
                  className={`min-h-[42px] rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? 'bg-emerald-york text-white shadow-sm'
                      : 'border border-slate-200 bg-mist text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Restaurant Cards */}
          {filteredRestaurants.length === 0 ? (
            <p className="mt-4 rounded-xl bg-mist p-4 text-center text-sm text-slate-600">
              No favorites starred yet — tap the heart on any restaurant to save it!
            </p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {filteredRestaurants.map((rest) => {
                const isFav = selections.favoriteRestaurants.includes(rest.id);
                return (
                  <article
                    key={rest.id}
                    className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                      isFav
                        ? 'border-crimson-rail/35 bg-crimson-light/20'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded bg-ink px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                              {rest.city}
                            </span>
                            <span className="rounded bg-brass-light px-2 py-0.5 text-[11px] font-extrabold text-brass-dark">
                              {rest.rating}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-bold text-ink">
                            {rest.name}
                          </h3>
                          <p className="text-xs font-semibold text-emerald-york">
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
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition active:scale-95 ${
                            isFav
                              ? 'border-crimson-rail bg-crimson-rail text-white shadow-sm'
                              : 'border-slate-200 bg-mist text-slate-500 hover:text-crimson-rail'
                          }`}
                        >
                          <Heart
                            className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`}
                          />
                        </button>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {rest.proteinHighlight}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-500">{rest.bookingTip}</p>
                    </div>

                    <div className="mt-3 flex gap-2 pt-2 border-t border-slate-100">
                      <a
                        href={getAppleMapsUrl(rest.name, rest.lat, rest.lng)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg bg-mist px-2.5 text-xs font-bold text-ink hover:bg-slate-200"
                      >
                        <Navigation className="h-3.5 w-3.5" />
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
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-light px-2.5 text-xs font-bold text-emerald-york hover:bg-emerald-york hover:text-white"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Google Photos</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* DYNAMIC MASTER TIMELINE (FRI JAN 8 - FRI JAN 15) */}
      <section
        id="explore-timeline"
        className="editorial-card scroll-mt-24 p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>Auto-Synced With Your Live Selections</span>
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Master Itinerary · Jan 8–15, 2027
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Showing:{' '}
              <strong>
                {isFriOutbound ? 'Fri Jan 8 Flight' : 'Sat Jan 9 Flight'}
              </strong>{' '}
              · <strong>{selectedHotel.shortName}</strong> ·{' '}
              <strong>Track {selectedTrack.number}</strong>
            </p>
          </div>
          <PassportStamp label="LIVE ITINERARY" tone="ink" rotate="left" />
        </div>

        <ol className="relative space-y-4 border-l-2 border-emerald-york/30 pl-5">
          {dynamicTimeline.map((day) => {
            const isMoveIn = day.date === 'Mon, Jan 11';
            return (
              <li key={day.date} className="relative">
                <span
                  className={`absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white shadow ${
                    isMoveIn ? 'bg-crimson-rail' : 'bg-emerald-york'
                  }`}
                />
                <div
                  className={`rounded-xl border p-3.5 ${
                    isMoveIn
                      ? 'border-crimson-rail/35 bg-crimson-light/30'
                      : 'border-slate-200/80 bg-mist/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-display text-base font-bold text-ink">
                      {day.date}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                        isMoveIn
                          ? 'bg-crimson-rail text-white'
                          : 'bg-white text-emerald-york shadow-sm'
                      }`}
                    >
                      {day.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-brass-luggage">
                    {day.location}
                  </p>
                  <h3 className="mt-1 text-sm font-extrabold text-ink">{day.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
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
