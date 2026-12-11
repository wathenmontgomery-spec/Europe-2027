import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  CONFIRMED_HOTELS,
  DECISION_DEADLINES,
  LEEDS_HOTEL,
  LONDON_HOTELS,
  MARRIOTT_BONVOY_MASKED,
  MARRIOTT_BONVOY_STATUS,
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
// Approximate USD/GBP reference for points-watch evaluation
const GBP_TO_USD_EST = 1.27;

export const HotelsTab: React.FC<HotelsTabProps> = ({
  selections,
  nowMs,
  onChangePaymentPref,
  onChangeLondonPoints,
  onChangeLeedsPoints,
}) => {
  const [calcTarget, setCalcTarget] = useState<'london' | 'leeds'>('london');
  const hotelDeadline = DECISION_DEADLINES.find((d) => d.id === 'hotels')!;

  const stPancrasAvgUsdPerNight = Math.round(
    (CONFIRMED_HOTELS.london.totalGbp / 3) * GBP_TO_USD_EST
  );
  const leedsAvgUsdPerNight = Math.round(
    (CONFIRMED_HOTELS.leeds.totalGbp / 3) * GBP_TO_USD_EST
  );

  const londonPoints = selections.londonPointsInput['st-pancras'] ?? 60000;
  const activeCashPerNight =
    calcTarget === 'london' ? stPancrasAvgUsdPerNight : leedsAvgUsdPerNight;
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
      onChangeLondonPoints('st-pancras', next);
    } else {
      onChangeLeedsPoints(next);
    }
  };

  const stPancrasMeta = LONDON_HOTELS[0];

  return (
    <div>
      {/* Editorial Hero */}
      <section className="pb-8 border-b border-stone-hairline">
        <EditorialImage
          slug="st-pancras-dusk"
          alt="St. Pancras Renaissance London Victorian Gothic red-brick exterior illuminated at dusk"
          eyebrow="Confirmed Accommodations · January 9–15, 2027"
          caption="Leeds Marriott & St. Pancras London"
          aspectClass="aspect-[16/9] sm:aspect-[16/8]"
        />

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="brochure-eyebrow text-pine">
                Both Stays Confirmed · Flexible Cancellation
              </p>
              <PassportStamp label="Booked ✓" tone="emerald" />
            </div>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-graphite">
              Six nights secured across Yorkshire and London on flexible cash rates—combined
              confirmed total{' '}
              <span className="font-normal text-charcoal">
                £{CONFIRMED_HOTELS.combinedTotalGbp.toLocaleString('en-US', { minimumFractionDigits: 2 })} GBP
              </span>{' '}
              (guaranteed to American Express; always settle in GBP at check-out).
            </p>
            <div className="mt-3 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-stone-hairline pb-1 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-pine stroke-[1.5]" />
                <span className="font-light text-graphite">Marriott Bonvoy:</span>
                <span className="font-mono font-medium tracking-wider text-charcoal">
                  {MARRIOTT_BONVOY_MASKED}
                </span>
              </span>
              <span className="text-stone-muted">·</span>
              <span className="font-light text-pine">
                {MARRIOTT_BONVOY_STATUS} (+10% bonus pts &amp; priority late checkout)
              </span>
            </div>
          </div>
          <CountdownChip
            isoTimestamp={hotelDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[hotelDeadline.id])}
          />
        </div>
      </section>

      {/* Chapter I: Confirmed Leeds Marriott Hotel */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Chapter I · Yorkshire Base · Conf {CONFIRMED_HOTELS.leeds.maskedConf}
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              {CONFIRMED_HOTELS.leeds.name}
            </h2>
            <p className="mt-0.5 font-editorial text-lg font-light italic text-graphite">
              {CONFIRMED_HOTELS.leeds.dates}
            </p>
          </div>
          <div className="text-right">
            <p className="brochure-eyebrow">Confirmed Total</p>
            <p className="font-display text-3xl font-normal text-pine">
              £{CONFIRMED_HOTELS.leeds.totalGbp.toFixed(2)} GBP
            </p>
          </div>
        </div>

        {/* Room & Rate Ledger */}
        <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="p-5 space-y-1.5">
            <p className="brochure-eyebrow">Room &amp; Rate Plan</p>
            <p className="font-display text-xl text-charcoal">
              {CONFIRMED_HOTELS.leeds.roomType}
            </p>
            <p className="text-xs font-light text-graphite">
              Rate: <span className="font-normal text-charcoal">{CONFIRMED_HOTELS.leeds.ratePlan}</span>
            </p>
            <p className="text-xs font-light text-graphite">
              {CONFIRMED_HOTELS.leeds.preferences}
            </p>
            <p className="pt-1 text-xs font-normal text-pine">
              Free cancellation until {CONFIRMED_HOTELS.leeds.freeCancelUntil}
            </p>
          </div>

          <div className="p-5">
            <p className="brochure-eyebrow mb-2">Nightly Charges (GBP)</p>
            <dl className="space-y-1 text-sm font-light text-graphite">
              {CONFIRMED_HOTELS.leeds.nightlyBreakdown.map((n) => (
                <div key={n.night} className="flex justify-between">
                  <dt>{n.night}</dt>
                  <dd className="timer-nums text-charcoal">£{n.amountGbp.toFixed(2)}</dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-stone-hairline pt-1.5">
                <dt>{CONFIRMED_HOTELS.leeds.extraFeeLabel}</dt>
                <dd className="timer-nums text-charcoal">
                  £{CONFIRMED_HOTELS.leeds.extraFeeGbp.toFixed(2)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-stone-hairline pt-1.5 font-normal text-charcoal">
                <dt>Total Stay</dt>
                <dd className="timer-nums">£{CONFIRMED_HOTELS.leeds.totalGbp.toFixed(2)} GBP</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Smart Optimization Tip for Monday Night */}
        <p className="mt-5 border-l border-pine pl-5 text-sm font-light leading-relaxed text-graphite">
          <span className="font-medium text-charcoal">Optimization note:</span> Because
          Wathen IV moves into The Green on Monday, Jan 11, only two adults stay Monday
          night—ask reception at check-in to waive the £25 third-adult fee for Monday night
          (or check if splitting Mon–Tue into a 2-adult King rate saves £40–£70).
        </p>

        <ul className="mt-5 grid gap-2 text-sm font-light text-graphite sm:grid-cols-2 sm:gap-x-8">
          {LEEDS_HOTEL.highlights.slice(2).map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pine" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={CONFIRMED_HOTELS.leeds.marriottUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
          >
            <span>Marriott.com</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={getAppleMapsUrl(
              CONFIRMED_HOTELS.leeds.name,
              CONFIRMED_HOTELS.leeds.lat,
              CONFIRMED_HOTELS.leeds.lng
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
          >
            <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Apple Maps</span>
          </a>
          <a
            href={getGoogleMapsUrl(
              CONFIRMED_HOTELS.leeds.name,
              CONFIRMED_HOTELS.leeds.address,
              CONFIRMED_HOTELS.leeds.lat,
              CONFIRMED_HOTELS.leeds.lng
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

      {/* Chapter II: Confirmed St. Pancras London */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow text-pine">
              Chapter II · London Sojourn · Conf {CONFIRMED_HOTELS.london.maskedConf}
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              {CONFIRMED_HOTELS.london.name}
            </h2>
            <p className="mt-0.5 font-editorial text-lg font-light italic text-graphite">
              {CONFIRMED_HOTELS.london.dates}
            </p>
          </div>
          <div className="text-right">
            <p className="brochure-eyebrow">Confirmed Total</p>
            <p className="font-display text-3xl font-normal text-pine">
              £{CONFIRMED_HOTELS.london.totalGbp.toLocaleString('en-US', { minimumFractionDigits: 2 })} GBP
            </p>
          </div>
        </div>

        {/* Room & Rate Ledger */}
        <div className="mt-5 grid divide-y divide-stone-hairline border-y border-stone-hairline bg-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="p-5 space-y-1.5">
            <p className="brochure-eyebrow">Room &amp; Rate Plan</p>
            <p className="font-display text-xl text-charcoal">
              {CONFIRMED_HOTELS.london.roomType}
            </p>
            <p className="text-xs font-light text-graphite">
              Rate:{' '}
              <span className="font-normal text-charcoal">
                {CONFIRMED_HOTELS.london.ratePlan}
              </span>
            </p>
            <p className="text-xs font-light text-graphite">
              {CONFIRMED_HOTELS.london.preferences}
            </p>
            <p className="pt-1 text-xs font-normal text-pine">
              Free cancellation until {CONFIRMED_HOTELS.london.freeCancelUntil}
            </p>
          </div>

          <div className="p-5">
            <p className="brochure-eyebrow mb-2">Nightly Charges (GBP)</p>
            <dl className="space-y-1 text-sm font-light text-graphite">
              {CONFIRMED_HOTELS.london.nightlyBreakdown.map((n) => (
                <div key={n.night} className="flex justify-between">
                  <dt>{n.night}</dt>
                  <dd className="timer-nums text-charcoal">£{n.amountGbp.toFixed(2)}</dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-stone-hairline pt-1.5">
                <dt>{CONFIRMED_HOTELS.london.extraFeeLabel}</dt>
                <dd className="timer-nums text-charcoal">
                  £{CONFIRMED_HOTELS.london.extraFeeGbp.toFixed(2)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-stone-hairline pt-1.5 font-normal text-charcoal">
                <dt>Total Stay</dt>
                <dd className="timer-nums">
                  £{CONFIRMED_HOTELS.london.totalGbp.toLocaleString('en-US', { minimumFractionDigits: 2 })} GBP
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <ul className="mt-5 grid gap-2 text-sm font-light text-graphite sm:grid-cols-2 sm:gap-x-8">
          {stPancrasMeta.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pine" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={CONFIRMED_HOTELS.london.marriottUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-pine-dark"
          >
            <span>St. Pancras Overview</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
          <a
            href={getAppleMapsUrl(
              CONFIRMED_HOTELS.london.name,
              CONFIRMED_HOTELS.london.lat,
              CONFIRMED_HOTELS.london.lng
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
          >
            <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Apple Maps</span>
          </a>
          <a
            href={getGoogleMapsUrl(
              CONFIRMED_HOTELS.london.name,
              CONFIRMED_HOTELS.london.address,
              CONFIRMED_HOTELS.london.lat,
              CONFIRMED_HOTELS.london.lng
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

      {/* Chapter III: Optional Bonvoy Points Watch Calculator (Flexible Until Jan 11) */}
      <section className="brochure-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="brochure-eyebrow">
              Flexible Until Jan 11 · 0.70¢ / pt Bonvoy Watch
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal">
              Bonvoy Cash vs. Points Check
            </h2>
          </div>
          <PassportStamp
            label={pointsWin ? 'Points Win' : 'Keep Cash'}
            sublabel={`${cpp.toFixed(2)}¢ / pt`}
            tone={pointsWin ? 'emerald' : 'ink'}
            size="md"
          />
        </div>

        <p className="mt-2 text-sm font-light text-graphite">
          Since both reservations allow free cancellation up to 1 day prior, test any live
          Marriott Bonvoy points drop against your confirmed cash rate (~$
          {stPancrasAvgUsdPerNight}/nt at St. Pancras · ~${leedsAvgUsdPerNight}/nt in Leeds).
        </p>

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
            St. Pancras (~${stPancrasAvgUsdPerNight}/nt)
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
            Leeds Marriott (~${leedsAvgUsdPerNight}/nt)
          </button>
        </div>

        <div className="mt-6 grid gap-6 border-y border-stone-hairline bg-paper p-5 sm:grid-cols-2 sm:items-center">
          <div>
            <label htmlFor="bonvoy-points-input" className="brochure-eyebrow block">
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
                      onChangeLondonPoints('st-pancras', val);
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
                3-Nt Est. USD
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
                <span className="font-medium text-pine">Points Win.</span> If Marriott opens
                award nights at {activePointsPerNight.toLocaleString()} pts/nt, switching
                before Jan 11 yields {cpp.toFixed(2)}¢/pt and saves ~${total3NightCash.toLocaleString()}.
              </>
            ) : (
              <>
                <span className="font-medium text-charcoal">Keep Cash Booking.</span> At{' '}
                {cpp.toFixed(2)}¢/pt, keeping your confirmed cash rate gives stronger value.
              </>
            )}
          </p>
        </div>

        <div className="mt-6">
          <p className="brochure-eyebrow mb-3">Current London Payment Mode</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onChangePaymentPref('cash')}
              className={`min-h-[46px] rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                selections.londonPaymentPref === 'cash'
                  ? 'border-pine bg-pine text-white'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              Confirmed Cash (£1,216)
            </button>
            <button
              type="button"
              onClick={() => onChangePaymentPref('points')}
              className={`min-h-[46px] rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                selections.londonPaymentPref === 'points'
                  ? 'border-pine bg-pine text-white'
                  : 'border-stone-hairline bg-paper text-charcoal hover:border-charcoal'
              }`}
            >
              Switch to Points If Drop
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
