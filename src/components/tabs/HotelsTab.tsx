import React, { useState } from 'react';
import {
  Building2,
  Calculator,
  Check,
  Coins,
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
    <div className="space-y-5">
      {/* Editorial Photo */}
      <EditorialImage
        slug="st-pancras-dusk"
        alt="St. Pancras Renaissance London Victorian Gothic red-brick exterior illuminated at dusk"
        eyebrow="Marriott Bonvoy Strategy · Jan 9–15, 2027"
        caption="Leeds Cash Base + Nikki's London Marriott Finale"
        aspectClass="aspect-[16/9] sm:aspect-[16/8]"
      />

      {/* Hotel Decision Countdown Strip */}
      <div className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="rounded bg-brass-light px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-brass-dark">
              {hotelDeadline.priorityLabel} · Due {hotelDeadline.deadlineDisplay}
            </span>
            <h2 className="mt-1 font-display text-lg font-bold text-ink">
              {hotelDeadline.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">{hotelDeadline.whyItMatters}</p>
          </div>
          <CountdownChip
            isoTimestamp={hotelDeadline.isoTimestamp}
            nowMs={nowMs}
            completed={Boolean(selections.completedDeadlines[hotelDeadline.id])}
          />
        </div>
      </div>

      {/* LEEDS BASE CARD */}
      <section className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              Leg 1 · Yorkshire Move-In Base (Pay Cash)
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              {LEEDS_HOTEL.name}
            </h2>
            <p className="text-sm font-semibold text-slate-600">{LEEDS_HOTEL.dates}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PassportStamp label="LEEDS BOUND" tone="emerald" rotate="left" />
            <PassportStamp label="PAY CASH" tone="brass" rotate="right" />
          </div>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl bg-mist p-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sat–Mon (3 Adults · Family Room)
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold text-ink">
              {LEEDS_HOTEL.familyRoomRate}
            </p>
            <p className="text-xs text-slate-600">2 Double Beds — Mom, Dad &amp; Wathen IV</p>
          </div>
          <div className="rounded-xl bg-mist p-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Mon Night (2 Adults After Drop-Off)
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold text-emerald-york">
              {LEEDS_HOTEL.twoAdultRate}
            </p>
            <p className="text-xs text-slate-600">Save Bonvoy points for pricey London!</p>
          </div>
        </div>

        <ul className="mt-3.5 space-y-1.5 text-sm text-slate-700">
          {LEEDS_HOTEL.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-york" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={LEEDS_HOTEL.marriottUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-york px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-dark"
          >
            <span>View on Marriott.com</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={getAppleMapsUrl(LEEDS_HOTEL.name, LEEDS_HOTEL.lat, LEEDS_HOTEL.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-bold text-white"
          >
            <Navigation className="h-3.5 w-3.5" />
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
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-ink"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Google Maps</span>
          </a>
        </div>
      </section>

      {/* NIKKI'S LONDON CHOICE (3 TAPPABLE RADIO CARDS) */}
      <section className="editorial-card p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brass-luggage">
              Leg 2 · Tue, Jan 12 – Fri, Jan 15 (3 Nights)
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Nikki&apos;s London Marriott Picker
            </h2>
            <p className="text-sm text-slate-600">
              Tap your favorite London home base — updates your map, timeline &amp; text
              summary!
            </p>
          </div>
          <Building2 className="h-5 w-5 shrink-0 text-emerald-york" />
        </div>

        <div className="space-y-3">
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
                className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                  selected
                    ? 'border-emerald-york bg-emerald-light/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-ink px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        Option {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {hotel.neighborhood}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">
                      {hotel.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-extrabold text-emerald-york">
                      {hotel.priceSummary}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${
                        selected
                          ? 'border-emerald-york bg-emerald-york text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {selected && <Check className="h-4 w-4 stroke-[2.8]" />}
                    </span>
                    <PassportStamp
                      label={hotel.stampText}
                      tone={selected ? 'emerald' : 'ink'}
                      rotate={idx % 2 === 0 ? 'right' : 'left'}
                    />
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {hotel.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-york" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  <a
                    href={hotel.marriottUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-ink hover:bg-slate-50"
                  >
                    <span>Marriott Details</span>
                    <ExternalLink className="h-3.5 w-3.5" />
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
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-mist px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200/70"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Photos &amp; Map</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE BONVOY CASH-VS-POINTS CALCULATOR */}
      <section className="editorial-card p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              <Calculator className="h-3.5 w-3.5" />
              <span>NerdWallet 0.70¢/pt Benchmark Tool</span>
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Bonvoy Cash vs. Points Calculator
            </h2>
          </div>
          <PassportStamp
            label={pointsWin ? 'POINTS WIN' : 'PAY CASH'}
            sublabel={`${cpp.toFixed(2)}¢ / PT`}
            tone={pointsWin ? 'emerald' : 'brass'}
            rotate="right"
            size="md"
          />
        </div>

        {/* Target Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-mist p-1">
          <button
            type="button"
            onClick={() => setCalcTarget('london')}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-extrabold transition ${
              calcTarget === 'london'
                ? 'bg-emerald-york text-white shadow-sm'
                : 'text-slate-600 hover:text-ink'
            }`}
          >
            London: {selectedLondon.shortName}
          </button>
          <button
            type="button"
            onClick={() => setCalcTarget('leeds')}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-extrabold transition ${
              calcTarget === 'leeds'
                ? 'bg-emerald-york text-white shadow-sm'
                : 'text-slate-600 hover:text-ink'
            }`}
          >
            Leeds Marriott (Cash Check)
          </button>
        </div>

        {/* Room Tier Picker for London */}
        {calcTarget === 'london' && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Room Cash Rate Tier ({selectedLondon.shortName})
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {selectedLondon.tiers.map((tier) => {
                const isSelectedTier = selectedTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => onChangeLondonTier(selectedLondon.id, tier.id)}
                    className={`min-h-[54px] rounded-xl border-2 px-3.5 py-2.5 text-left transition ${
                      isSelectedTier
                        ? 'border-emerald-york bg-emerald-light/45'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-ink">{tier.label}</span>
                      <span className="text-sm font-extrabold text-emerald-york">
                        ${tier.cashPerNight}/nt
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600">{tier.note}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Marriott Points Input */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-mist p-4">
          <label
            htmlFor="bonvoy-points-input"
            className="block text-xs font-extrabold uppercase tracking-wider text-slate-600"
          >
            Live Marriott Quote (Bonvoy Points Per Night)
          </label>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => adjustPoints(-5000)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-ink shadow-sm hover:bg-slate-50 active:scale-95"
              aria-label="Decrease points by 5,000"
            >
              <Minus className="h-5 w-5" />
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
              className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-center font-mono text-lg font-extrabold text-ink focus:border-emerald-york focus:outline-none focus:ring-2 focus:ring-emerald-york/20"
            />
            <button
              type="button"
              onClick={() => adjustPoints(5000)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-ink shadow-sm hover:bg-slate-50 active:scale-95"
              aria-label="Increase points by 5,000"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>

          {/* Calculated Valuation Readout */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white p-2.5 shadow-sm">
              <p className="text-[10px] font-bold uppercase text-slate-500">3-Nt Cash</p>
              <p className="mt-0.5 text-base font-extrabold text-ink">
                ${total3NightCash.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-sm">
              <p className="text-[10px] font-bold uppercase text-slate-500">3-Nt Points</p>
              <p className="mt-0.5 text-base font-extrabold text-ink">
                {(total3NightPoints / 1000).toFixed(0)}k pts
              </p>
            </div>
            <div
              className={`rounded-xl p-2.5 shadow-sm ${
                pointsWin
                  ? 'bg-emerald-york text-white'
                  : 'bg-brass-luggage text-white'
              }`}
            >
              <p className="text-[10px] font-bold uppercase text-white/85">Value</p>
              <p className="mt-0.5 text-base font-extrabold timer-nums">
                {cpp.toFixed(2)}¢/pt
              </p>
            </div>
          </div>

          {/* Visual Benchmark Bar */}
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-[11px] font-bold text-slate-600">
              <span>0.0¢</span>
              <span className="text-emerald-york">Benchmark: 0.70¢/pt</span>
              <span>1.2¢+</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  pointsWin ? 'bg-emerald-york' : 'bg-brass-luggage'
                }`}
                style={{ width: `${gaugePct}%` }}
              />
              {/* 0.70 marker at ~58.3% */}
              <div
                className="absolute inset-y-0 w-0.5 bg-ink"
                style={{ left: '58.3%' }}
                title="0.70¢/pt NerdWallet Benchmark"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              {pointsWin ? (
                <>
                  <strong className="text-emerald-york">POINTS WIN!</strong> At{' '}
                  <strong>{cpp.toFixed(2)}¢/pt</strong>, redeeming Bonvoy points beats
                  NerdWallet&apos;s 0.70¢/pt baseline and saves{' '}
                  <strong>${total3NightCash.toLocaleString()}</strong> cash!
                </>
              ) : (
                <>
                  <strong className="text-brass-dark">PAY CASH!</strong> At{' '}
                  <strong>{cpp.toFixed(2)}¢/pt</strong>, cash gives better value than burning
                  Bonvoy points below 0.70¢/pt—bank those points for a higher-value London
                  redemption.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Save Nikki's Preference for London Payment */}
        <div className="mt-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
            <Coins className="h-3.5 w-3.5 text-brass-luggage" />
            <span>Nikki&apos;s Saved Preference for London (Jan 12–15):</span>
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onChangePaymentPref('points')}
              className={`min-h-[48px] rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition ${
                selections.londonPaymentPref === 'points'
                  ? 'border-emerald-york bg-emerald-york text-white'
                  : 'border-slate-200 bg-white text-ink hover:bg-slate-50'
              }`}
            >
              Redeem Bonvoy Points
            </button>
            <button
              type="button"
              onClick={() => onChangePaymentPref('cash')}
              className={`min-h-[48px] rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition ${
                selections.londonPaymentPref === 'cash'
                  ? 'border-emerald-york bg-emerald-york text-white'
                  : 'border-slate-200 bg-white text-ink hover:bg-slate-50'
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
