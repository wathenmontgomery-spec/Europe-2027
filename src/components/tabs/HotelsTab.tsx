import React, { useState } from 'react';
import {
  Check,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
} from 'lucide-react';
import {
  DECISION_DEADLINES,
  LEEDS_HOTEL,
  LONDON_HOTELS,
} from '../../data/tripData';
import {
  LondonHotelId,
  PaymentPreference,
  TripSelections,
} from '../../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../../utils/mapLinks';
import { CountdownChip } from '../CountdownChip';
import { EditorialImage } from '../EditorialImage';
import { PassportStamp } from '../PassportStamp';

interface HotelsTabProps {
  selections: TripSelections;
  nowMs: number;
  onSelectLondonHotel: (hotelId: LondonHotelId) => void;
  onChangePaymentPref: (pref: PaymentPreference) => void;
  onChangeLondonPoints: (hotelId: LondonHotelId, pts: number) => void;
  onChangeLondonTier: (hotelId: LondonHotelId, tierId: string) => void;
  onChangeLeedsPoints: (pts: number) => void;
}

const NERDWALLET_BENCHMARK_CPP = 0.7;

export const HotelsTab: React.FC<HotelsTabProps> = ({
  selections,
  nowMs,
  onSelectLondonHotel,
  onChangePaymentPref,
  onChangeLondonPoints,
  onChangeLondonTier,
  onChangeLeedsPoints,
}) => {
  const [calcTarget, setCalcTarget] = useState<'london' | 'leeds'>('london');
  const hotelDeadline = DECISION_DEADLINES.find((d) => d.id === 'hotels')!;

  const selectedLondon =
    LONDON_HOTELS.find((h) => h.id === selections.londonHotel) ?? LONDON_HOTELS[0];
  const selectedTierId = selections.londonRoomTier[selectedLondon.id];
  const selectedTier =
    selectedLondon.tiers.find((t) => t.id === selectedTierId) ??
    selectedLondon.tiers[0];

  const londonPoints =
    selections.londonPointsInput[selectedLondon.id] ??
    selectedLondon.defaultPointsPerNight;

  const activeCashPerNight =
    calcTarget === 'london'
      ? selectedTier.cashPerNight
      : LEEDS_HOTEL.avgCashPerNight;
  const activePointsPerNight =
    calcTarget === 'london' ? londonPoints : selections.leedsPointsInput;

  const cpp =
    activePointsPerNight > 0
      ? (activeCashPerNight * 100) / activePointsPerNight
      : 0;
  const pointsWin = cpp >= NERDWALLET_BENCHMARK_CPP;
  const total3NightCash = activeCashPerNight * 3;
  const total3NightPoints = activePointsPerNight * 3;
  const gaugePct = Math.min(100, Math.max(8, (cpp / 1.2) * 100));

  const adjustPoints = (delta: number) => {
    const next = Math.max(5000, activePointsPerNight + delta);
    if (calcTarget === 'london') {
      onChangeLondonPoints(selectedLondon.id, next);
    } else {
      onChangeLeedsPoints(next);
    }
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="pb-8 border-b border-stone-hairline">
        <EditorialImage
          slug="st-pancras-dusk"
          alt="St. Pancras Renaissance London Victorian Gothic red-brick exterior illuminated at dusk"
          eyebrow="Marriott Bonvoy Portfolio · January 9–15, 2027"
          caption="Accommodations in Yorkshire & London"
          aspectClass="aspect-[16/9] sm:aspect-[16/8]"
        />

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="brochure-eyebrow">
              {hotelDeadline.priorityLabel} · {hotelDeadline.deadlineDisplay}
            </p>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
              {hotelDeadline.whyItMatters}
            </p>
          </div>
          <CountdownChip
            isoTimestamp={hotelDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[hotelDeadline.id])}
          />
        </div>
      </section>

      {/* Part I: Leeds Marriott Base */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Chapter I · Yorkshire Base · Pay Cash
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              {LEEDS_HOTEL.name}
            </h2>
            <p className="mt-0.5 font-editorial text-lg font-light italic text-graphite">
              {LEEDS_HOTEL.dates}
            </p>
          </div>
          <PassportStamp label="Pay Cash" tone="ink" />
        </div>

        <div className="mt-6 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="brochure-eyebrow">Sat–Mon · Three Adults (Family Room)</p>
            <p className="mt-1.5 font-display text-3xl font-light text-charcoal">
              {LEEDS_HOTEL.familyRoomRate}
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              Two double beds — ideal base for Mom, Dad, and Wathen IV.
            </p>
          </div>
          <div className="p-5">
            <p className="brochure-eyebrow">Mon Night · Two Adults</p>
            <p className="mt-1.5 font-display text-3xl font-light text-pine">
              {LEEDS_HOTEL.twoAdultRate}
            </p>
            <p className="mt-1 text-xs font-light text-graphite">
              Cash rates in Leeds preserve Marriott Bonvoy points for London.
            </p>
          </div>
        </div>

        <ul className="mt-5 grid gap-2 text-sm font-light text-graphite sm:grid-cols-2 sm:gap-x-8">
          {LEEDS_HOTEL.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pine" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={LEEDS_HOTEL.marriottUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
          >
            <span>Marriott.com</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={getAppleMapsUrl(LEEDS_HOTEL.name, LEEDS_HOTEL.lat, LEEDS_HOTEL.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
          >
            <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Apple Maps</span>
          </a>
          <a
            href={getGoogleMapsUrl(
              LEEDS_HOTEL.name,
              LEEDS_HOTEL.address,
              LEEDS_HOTEL.lat,
              LEEDS_HOTEL.lng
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

      {/* Part II: Nikki's London Choice */}
      <section className="brochure-section">
        <div>
          <p className="brochure-eyebrow text-pine">
            Chapter II · Tuesday, Jan 12 – Friday, Jan 15 · Three Nights
          </p>
          <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
            London Hotel Selection
          </h2>
          <p className="mt-1 text-sm font-light text-graphite">
            Select a preferred London address—your choice automatically updates the route
            map, itinerary, and share summary.
          </p>
        </div>

        <div className="mt-6 divide-y divide-stone-hairline border-y border-stone-hairline">
          {LONDON_HOTELS.map((hotel, idx) => {
            const selected = selections.londonHotel === hotel.id;
            return (
              <div
                key={hotel.id}
                role="radio"
                tabIndex={0}
                aria-checked={selected}
                onClick={() => {
                  onSelectLondonHotel(hotel.id);
                  setCalcTarget('london');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLondonHotel(hotel.id);
                    setCalcTarget('london');
                  }
                }}
                className={`cursor-pointer py-6 transition ${
                  selected
                    ? 'border-l-2 border-l-pine bg-paper px-5'
                    : 'px-2 hover:bg-paper/60 sm:px-5'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-pine">
                        Option 0{idx + 1}
                      </span>
                      <span className="text-xs font-light text-stone-muted">
                        {hotel.neighborhood}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-normal text-charcoal">
                      {hotel.name}
                    </h3>
                    <p className="mt-1 text-sm font-normal text-pine">
                      {hotel.priceSummary}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                        selected
                          ? 'border-pine bg-pine text-white'
                          : 'border-stone-muted bg-paper'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 stroke-[2]" />}
                    </span>
                    <PassportStamp
                      label={hotel.stampText}
                      tone={selected ? 'emerald' : 'ink'}
                    />
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm font-light text-graphite">
                  {hotel.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stone-muted" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-4 text-xs">
                  <a
                    href={hotel.marriottUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-charcoal underline underline-offset-4 hover:text-pine"
                  >
                    <span>Property Overview</span>
                    <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                  </a>
                  <a
                    href={getGoogleMapsUrl(
                      hotel.name,
                      hotel.address,
                      hotel.lat,
                      hotel.lng
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-normal uppercase tracking-[0.14em] text-graphite underline underline-offset-4 hover:text-charcoal"
                  >
                    <span>Photos &amp; Location</span>
                    <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part III: Bonvoy Cash vs. Points Calculator */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow">
              Valuation Tool · 0.70¢ / pt NerdWallet Benchmark
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Bonvoy Cash vs. Points
            </h2>
          </div>
          <PassportStamp
            label={pointsWin ? 'Points Win' : 'Pay Cash'}
            sublabel={`${cpp.toFixed(2)}¢ / pt`}
            tone={pointsWin ? 'emerald' : 'ink'}
            size="md"
          />
        </div>

        {/* Minimal Property Tab Strip */}
        <div className="mt-5 flex border-b border-stone-hairline">
          <button
            type="button"
            onClick={() => setCalcTarget('london')}
            className={`min-h-[44px] border-b-2 px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              calcTarget === 'london'
                ? 'border-pine font-medium text-charcoal'
                : 'border-transparent font-light text-graphite hover:text-charcoal'
            }`}
          >
            London: {selectedLondon.shortName}
          </button>
          <button
            type="button"
            onClick={() => setCalcTarget('leeds')}
            className={`min-h-[44px] border-b-2 px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              calcTarget === 'leeds'
                ? 'border-pine font-medium text-charcoal'
                : 'border-transparent font-light text-graphite hover:text-charcoal'
            }`}
          >
            Leeds Marriott
          </button>
        </div>

        {calcTarget === 'london' && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {selectedLondon.tiers.map((tier) => {
              const isSelectedTier = selectedTier.id === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onChangeLondonTier(selectedLondon.id, tier.id)}
                  className={`min-h-[60px] rounded-sm border px-4 py-3 text-left transition ${
                    isSelectedTier
                      ? 'border-pine bg-paper'
                      : 'border-stone-hairline bg-transparent hover:bg-paper/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal">
                      {tier.label}
                    </span>
                    <span className="font-display text-xl text-pine">
                      ${tier.cashPerNight}/nt
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-light text-graphite">{tier.note}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Points Quote Input */}
        <div className="mt-6 grid gap-6 border-y border-stone-hairline bg-paper p-5 sm:grid-cols-2 sm:items-center">
          <div>
            <label
              htmlFor="bonvoy-points-input"
              className="brochure-eyebrow block"
            >
              Live Marriott Points Quote (Per Night)
            </label>
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustPoints(-5000)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-stone-hairline bg-linen text-charcoal hover:border-charcoal"
                aria-label="Decrease points by 5,000"
              >
                <Minus className="h-4 w-4 stroke-[1.5]" />
              </button>
              <input
                id="bonvoy-points-input"
                type="number"
                inputMode="numeric"
                min={5000}
                max={200000}
                step={1000}
                value={activePointsPerNight}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val) && val >= 0) {
                    if (calcTarget === 'london') {
                      onChangeLondonPoints(selectedLondon.id, val);
                    } else {
                      onChangeLeedsPoints(val);
                    }
                  }
                }}
                className="h-11 w-full rounded-sm border border-stone-hairline bg-linen px-3 text-center font-mono text-base font-normal text-charcoal focus:border-pine focus:bg-paper focus:outline-none"
              />
              <button
                type="button"
                onClick={() => adjustPoints(5000)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-stone-hairline bg-linen text-charcoal hover:border-charcoal"
                aria-label="Increase points by 5,000"
              >
                <Plus className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-stone-hairline text-center">
            <div className="px-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                3-Nt Cash
              </p>
              <p className="mt-1 font-display text-2xl font-light text-charcoal">
                ${total3NightCash.toLocaleString()}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                3-Nt Points
              </p>
              <p className="mt-1 font-display text-2xl font-light text-charcoal">
                {(total3NightPoints / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="px-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                Value
              </p>
              <p
                className={`mt-1 font-display text-2xl font-normal timer-nums ${
                  pointsWin ? 'text-pine' : 'text-charcoal'
                }`}
              >
                {cpp.toFixed(2)}¢
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Benchmark Gauge */}
        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-[11px] font-light text-graphite">
            <span>0.0¢</span>
            <span className="font-normal text-pine">0.70¢ / pt Benchmark</span>
            <span>1.2¢+</span>
          </div>
          <div className="relative h-1.5 w-full bg-stone-hairline">
            <div
              className={`h-full transition-all duration-300 ${
                pointsWin ? 'bg-pine' : 'bg-charcoal'
              }`}
              style={{ width: `${gaugePct}%` }}
            />
            <div
              className="absolute -top-1 h-3.5 w-[1.5px] bg-charcoal"
              style={{ left: '58.3%' }}
              title="0.70¢/pt Benchmark"
            />
          </div>
          <p className="mt-3 text-sm font-light leading-relaxed text-graphite">
            {pointsWin ? (
              <>
                <span className="font-medium text-pine">Points Win.</span> At{' '}
                {cpp.toFixed(2)}¢ per point, redeeming Bonvoy points exceeds the 0.70¢
                benchmark and saves ${total3NightCash.toLocaleString()} in cash.
              </>
            ) : (
              <>
                <span className="font-medium text-charcoal">Pay Cash.</span> At{' '}
                {cpp.toFixed(2)}¢ per point, cash delivers stronger value—retain your Bonvoy
                balance for a higher-value redemption.
              </>
            )}
          </p>
        </div>

        {/* Nikki's Saved Preference */}
        <div className="mt-6">
          <p className="brochure-eyebrow mb-3">
            Saved Preference for London (Jan 12–15)
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onChangePaymentPref('points')}
              className={`min-h-[46px] rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                selections.londonPaymentPref === 'points'
                  ? 'border-pine bg-pine text-white'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              Use Bonvoy Points
            </button>
            <button
              type="button"
              onClick={() => onChangePaymentPref('cash')}
              className={`min-h-[46px] rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                selections.londonPaymentPref === 'cash'
                  ? 'border-pine bg-pine text-white'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              Pay Cash Rate
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
