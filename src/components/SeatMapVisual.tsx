import React, { useState } from 'react';
import { PassportStamp } from './PassportStamp';

type ParentsReturnSeatKey = '62H-62K' | '61A-61C' | '51A-51C';
type WathenReturnSeatKey = '61C' | '61H' | '50C';

interface SeatMapVisualProps {
  compact?: boolean;
}

interface SeatCellProps {
  x: number;
  y: number;
  code: string;
  label?: string;
  selected?: boolean;
  muted?: boolean;
  width?: number;
}

const SeatCell: React.FC<SeatCellProps> = ({
  x,
  y,
  code,
  label,
  selected = false,
  muted = false,
  width = 48,
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={38}
      rx={3}
      fill={selected ? '#1E3A2F' : muted ? '#F2EFE9' : '#FFFFFF'}
      stroke={selected ? '#1E3A2F' : '#D5D1C8'}
      strokeWidth={selected ? 1.5 : 1}
    />
    <text
      x={x + width / 2}
      y={label ? y + 16 : y + 23}
      textAnchor="middle"
      fontSize={selected ? '11' : '10'}
      fontWeight={selected ? '600' : '400'}
      fill={selected ? '#FAF9F6' : muted ? '#A19E95' : '#555B65'}
    >
      {code}
    </text>
    {label && (
      <text
        x={x + width / 2}
        y={y + 30}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="0.06em"
        fill={selected ? '#DCE7E1' : '#8A877E'}
      >
        {label}
      </text>
    )}
  </g>
);

export const SeatMapVisual: React.FC<SeatMapVisualProps> = ({ compact = false }) => {
  const [parentsReturnSeats, setParentsReturnSeats] =
    useState<ParentsReturnSeatKey>('62H-62K');
  const [wathenReturnSeat, setWathenReturnSeat] =
    useState<WathenReturnSeatKey>('61C');

  const parentsRowNum =
    parentsReturnSeats === '62H-62K'
      ? 62
      : parentsReturnSeats === '61A-61C'
      ? 61
      : 51;
  const parentsRightSide = parentsReturnSeats === '62H-62K';

  const wathenRowNum = wathenReturnSeat === '50C' ? 50 : 61;
  const wathenRightSide = wathenReturnSeat === '61H';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="brochure-eyebrow text-pine">
            Airbus A330-300 · Cabin Seating Plan
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Confirmed Outbound &amp; Return Seating
          </h3>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-light text-graphite">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-pine" />
            <span>Montgomery Seat</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] border border-stone-hairline bg-paper" />
            <span>Cabin Seat</span>
          </span>
        </div>
      </div>

      {/* GRID: Outbound (Full Width) + Two Inbound Returns */}
      <div className="space-y-6">
        {/* 1. OUTBOUND DL 5982 — CONFIRMED 61D · 61F · 61G */}
        <div className="border-y border-stone-hairline bg-paper p-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-hairline">
            <div>
              <p className="brochure-eyebrow text-pine">
                Outbound · Fri, Jan 8 · DL 5982 (IAD 7:30 PM → LHR 7:55 AM)
              </p>
              <p className="mt-0.5 font-display text-xl text-charcoal">
                Row 61 Center Taper: 61D (Wathen IV) · 61F (Nikki) · 61G (Wathen III)
              </p>
            </div>
            <PassportStamp label="Confirmed" sublabel="Entire 3-Seat Row" tone="emerald" />
          </div>

          <div className="mt-4 overflow-hidden">
            <svg
              viewBox="0 0 648 164"
              role="img"
              aria-label="Outbound DL 5982 Airbus A330-300 cabin diagram showing confirmed seats 61D Wathen IV, 61F Nikki, and 61G Wathen III occupying the entire 3-seat center taper row"
              className="mx-auto h-auto w-full max-w-[648px] select-none"
            >
              {/* Fuselage subtle side lines */}
              <line x1="6" y1="24" x2="6" y2="152" stroke="#D5D1C8" strokeWidth="1.5" />
              <line x1="642" y1="24" x2="642" y2="152" stroke="#D5D1C8" strokeWidth="1.5" />

              {/* Column headers */}
              <text x="82" y="18" textAnchor="middle" fontSize="9.5" fill="#8A877E" letterSpacing="0.14em">LEFT · A / C</text>
              <text x="158" y="18" textAnchor="middle" fontSize="8.5" fill="#A19E95" letterSpacing="0.16em">AISLE</text>
              <text x="328" y="18" textAnchor="middle" fontSize="9.5" fill="#1E3A2F" fontWeight="600" letterSpacing="0.14em">CENTER TAPER (4 → 3 SEATS)</text>
              <text x="498" y="18" textAnchor="middle" fontSize="8.5" fill="#A19E95" letterSpacing="0.16em">AISLE</text>
              <text x="572" y="18" textAnchor="middle" fontSize="9.5" fill="#8A877E" letterSpacing="0.14em">H / K · RIGHT</text>

              {/* Row 60 (Context: 2-4-2) */}
              <text x="21" y="54" textAnchor="middle" fontSize="10" fill="#A19E95">60</text>
              <SeatCell x={38} y={32} code="60A" muted width={42} />
              <SeatCell x={84} y={32} code="60C" muted width={42} />

              <SeatCell x={190} y={32} code="60D" muted width={64} />
              <SeatCell x={260} y={32} code="60E" muted width={64} />
              <SeatCell x={330} y={32} code="60F" muted width={64} />
              <SeatCell x={400} y={32} code="60G" muted width={64} />

              <SeatCell x={528} y={32} code="60H" muted width={42} />
              <SeatCell x={574} y={32} code="60K" muted width={42} />

              {/* Row 61 Highlight Band (2-3-2 — Montgomery Family!) */}
              <rect
                x="188"
                y="80"
                width="280"
                height="52"
                rx="4"
                fill="#EFF4F1"
                stroke="#1E3A2F"
                strokeOpacity="0.25"
                strokeDasharray="4 3"
              />
              <text x="21" y="110" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E3A2F">61</text>
              <SeatCell x={38} y={87} code="61A" width={42} />
              <SeatCell x={84} y={87} code="61C" width={42} />

              <SeatCell x={202} y={87} code="61D" label="WATHEN IV" selected width={80} />
              <SeatCell x={288} y={87} code="61F" label="NIKKI" selected width={80} />
              <SeatCell x={374} y={87} code="61G" label="WATHEN III" selected width={80} />

              <SeatCell x={528} y={87} code="61H" width={42} />
              <SeatCell x={574} y={87} code="61K" width={42} />

              {/* Caption Footer */}
              <text x="324" y="152" textAnchor="middle" fontSize="10" fill="#555B65">
                No seat 61E exists — both 6&apos;3&quot; aisles (61D &amp; 61G) plus center 61F belong exclusively to your family.
              </text>
            </svg>
          </div>
        </div>

        {/* 2. INBOUND RETURNS SIDE-BY-SIDE */}
        <div
          className={`grid gap-6 ${
            compact ? 'grid-cols-1' : 'sm:grid-cols-2'
          }`}
        >
          {/* Return A: Nikki & Wathen III — Fri, Jan 15 */}
          <div className="border-y border-stone-hairline bg-paper p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-hairline">
              <div>
                <p className="brochure-eyebrow text-pine">
                  Inbound · Fri, Jan 15 · DL 5983 (2:00 PM → 5:40 PM)
                </p>
                <p className="mt-0.5 font-display text-xl text-charcoal">
                  Nikki &amp; Wathen III · {parentsReturnSeats.replace('-', ' & ')}
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.16em] text-pine">
                Private 2-Seat Row
              </span>
            </div>

            <div className="mt-4">
              <svg
                viewBox="0 0 460 112"
                role="img"
                aria-label={`Inbound DL 5983 Fri Jan 15 seating diagram highlighting ${parentsReturnSeats}`}
                className="mx-auto h-auto w-full select-none"
              >
                <line x1="8" y1="8" x2="8" y2="98" stroke="#D5D1C8" strokeWidth="1.5" />
                <line x1="452" y1="8" x2="452" y2="98" stroke="#D5D1C8" strokeWidth="1.5" />
                <text x="66" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">LEFT (A · C)</text>
                <text x="230" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">CENTER (D · E · F · G)</text>
                <text x="394" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">RIGHT (H · K)</text>

                {/* Left Pair */}
                <SeatCell
                  x={18}
                  y={28}
                  code={`${parentsRowNum}A`}
                  label={!parentsRightSide ? 'NIKKI' : undefined}
                  selected={!parentsRightSide}
                  muted={parentsRightSide}
                  width={46}
                />
                <SeatCell
                  x={68}
                  y={28}
                  code={`${parentsRowNum}C`}
                  label={!parentsRightSide ? 'W-III' : undefined}
                  selected={!parentsRightSide}
                  muted={parentsRightSide}
                  width={46}
                />

                {/* Center 4 */}
                <SeatCell x={144} y={28} code={`${parentsRowNum}D`} muted width={40} />
                <SeatCell x={188} y={28} code={`${parentsRowNum}E`} muted width={40} />
                <SeatCell x={232} y={28} code={`${parentsRowNum}F`} muted width={40} />
                <SeatCell x={276} y={28} code={`${parentsRowNum}G`} muted width={40} />

                {/* Right Pair */}
                <SeatCell
                  x={346}
                  y={28}
                  code={`${parentsRowNum}H`}
                  label={parentsRightSide ? 'W-III' : undefined}
                  selected={parentsRightSide}
                  muted={!parentsRightSide}
                  width={46}
                />
                <SeatCell
                  x={396}
                  y={28}
                  code={`${parentsRowNum}K`}
                  label={parentsRightSide ? 'NIKKI' : undefined}
                  selected={parentsRightSide}
                  muted={!parentsRightSide}
                  width={46}
                />

                <text x="230" y="92" textAnchor="middle" fontSize="9.5" fill="#555B65">
                  {parentsReturnSeats === '62H-62K'
                    ? '62H (Aisle) & 62K (Window) — glare-free right side, full recline, zero strangers.'
                    : parentsReturnSeats === '61A-61C'
                    ? '61A (Window) & 61C (Aisle) — private left-side pair, full recline, zero strangers.'
                    : '51A & 51C — note mid-cabin bulkhead wall directly behind Row 51.'}
                </text>
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-hairline pt-3">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                Display Seat:
              </span>
              {(['62H-62K', '61A-61C', '51A-51C'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setParentsReturnSeats(k)}
                  className={`min-h-[34px] rounded-sm border px-2.5 py-1 text-[11px] transition ${
                    parentsReturnSeats === k
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-hairline bg-linen text-graphite hover:border-charcoal'
                  }`}
                >
                  {k.replace('-', ' & ')}
                </button>
              ))}
            </div>
          </div>

          {/* Return B: Wathen IV — Mon, Jun 7 */}
          <div className="border-y border-stone-hairline bg-paper p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-hairline">
              <div>
                <p className="brochure-eyebrow text-pine">
                  Inbound · Mon, Jun 7 · DL 5983 (5:10 PM → 8:40 PM)
                </p>
                <p className="mt-0.5 font-display text-xl text-charcoal">
                  Wathen IV · Seat {wathenReturnSeat}
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.16em] text-pine">
                2-Seat Side Aisle
              </span>
            </div>

            <div className="mt-4">
              <svg
                viewBox="0 0 460 112"
                role="img"
                aria-label={`Inbound DL 5983 Mon Jun 7 seating diagram highlighting Wathen IV in seat ${wathenReturnSeat}`}
                className="mx-auto h-auto w-full select-none"
              >
                <line x1="8" y1="8" x2="8" y2="98" stroke="#D5D1C8" strokeWidth="1.5" />
                <line x1="452" y1="8" x2="452" y2="98" stroke="#D5D1C8" strokeWidth="1.5" />
                <text x="66" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">LEFT (A · C)</text>
                <text x="230" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">CENTER (D · E · F · G)</text>
                <text x="394" y="16" textAnchor="middle" fontSize="8.5" fill="#8A877E" letterSpacing="0.14em">RIGHT (H · K)</text>

                {/* Left Pair */}
                <SeatCell
                  x={18}
                  y={28}
                  code={`${wathenRowNum}A`}
                  muted
                  width={46}
                />
                <SeatCell
                  x={68}
                  y={28}
                  code={`${wathenRowNum}C`}
                  label={!wathenRightSide ? 'W-IV' : undefined}
                  selected={!wathenRightSide}
                  muted={wathenRightSide}
                  width={46}
                />

                {/* Center 4 */}
                <SeatCell x={144} y={28} code={`${wathenRowNum}D`} muted width={40} />
                <SeatCell x={188} y={28} code={`${wathenRowNum}E`} muted width={40} />
                <SeatCell x={232} y={28} code={`${wathenRowNum}F`} muted width={40} />
                <SeatCell x={276} y={28} code={`${wathenRowNum}G`} muted width={40} />

                {/* Right Pair */}
                <SeatCell
                  x={346}
                  y={28}
                  code={`${wathenRowNum}H`}
                  label={wathenRightSide ? 'W-IV' : undefined}
                  selected={wathenRightSide}
                  muted={!wathenRightSide}
                  width={46}
                />
                <SeatCell
                  x={396}
                  y={28}
                  code={`${wathenRowNum}K`}
                  muted
                  width={46}
                />

                <text x="230" y="92" textAnchor="middle" fontSize="9.5" fill="#555B65">
                  {wathenReturnSeat === '50C'
                    ? '50C (Aisle) — 11 rows further forward for quick Dulles Customs at 8:40 PM.'
                    : `${wathenReturnSeat} (Aisle) — quiet 2-seat side pair with open neighbor seat & full recline.`}
                </text>
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-hairline pt-3">
              <span className="text-[10px] uppercase tracking-[0.14em] text-stone-muted">
                Display Seat:
              </span>
              {(['61C', '61H', '50C'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setWathenReturnSeat(k)}
                  className={`min-h-[34px] rounded-sm border px-2.5 py-1 text-[11px] transition ${
                    wathenReturnSeat === k
                      ? 'border-pine bg-pine text-white'
                      : 'border-stone-hairline bg-linen text-graphite hover:border-charcoal'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
