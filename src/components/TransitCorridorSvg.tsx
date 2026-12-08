import React, { useState } from 'react';
import { ExternalLink, Train, Car, Plane } from 'lucide-react';
import { LONDON_HOTELS, VERIFIED_LINKS } from '../data/tripData';
import { LondonHotelId } from '../types';

interface TransitCorridorSvgProps {
  selectedHotel: LondonHotelId;
}

type LegId = 'lhr-kx' | 'kx-leeds' | 'leeds-green' | 'london-return';

export const TransitCorridorSvg: React.FC<TransitCorridorSvgProps> = ({
  selectedHotel,
}) => {
  const [activeLeg, setActiveLeg] = useState<LegId>('kx-leeds');
  const hotel =
    LONDON_HOTELS.find((h) => h.id === selectedHotel) ?? LONDON_HOTELS[0];

  const legDetails: Record<
    LegId,
    { title: string; mode: string; duration: string; note: string; link?: string; linkText?: string }
  > = {
    'lhr-kx': {
      title: 'Heathrow (LHR) → London King’s Cross',
      mode: 'Uber XL or Classic Black Cab',
      duration: '50–60 mins door-to-door',
      note: 'After Wathen IV clears the staffed Border Force desk (skip eGates!), roll all 3 bags straight into an Uber XL or black cab directly to King’s Cross concourse.',
    },
    'kx-leeds': {
      title: 'London King’s Cross ↔ Leeds Station (LNER Direct)',
      mode: 'LNER Azuma High-Speed Rail',
      duration: '2h 15m nonstop / limited-stop',
      note: 'Zero roundabout loops! Book Advance tickets by Sun Dec 13 (from £28.60 or First Class legroom). Arrives 5 minutes on foot from Leeds Marriott.',
      link: VERIFIED_LINKS.lnerRail,
      linkText: 'Check LNER Direct Trains',
    },
    'leeds-green': {
      title: 'Leeds Marriott ↔ The Green (Univ. of Bradford)',
      mode: 'Local Uber (25m) or Northern Rail (20m)',
      duration: '20–25 mins each way',
      note: 'Door-to-door Uber with Wathen IV’s move-in suitcases drops right at De Walden Way (BD7 1BP). Zero car rental needed!',
    },
    'london-return': {
      title: `${hotel.shortName} → Heathrow (LHR) Return`,
      mode:
        selectedHotel === 'marble-arch'
          ? '15-min Heathrow Express (Paddington) / Elizabeth Line'
          : 'Elizabeth Line / Piccadilly Line / Black Cab',
      duration: selectedHotel === 'marble-arch' ? '25–30 mins total' : '45–60 mins',
      note: `${hotel.transitPerk} Departure day: ${hotel.airportReturnNote}`,
    },
  };

  const current = legDetails[activeLeg];

  return (
    <div className="editorial-card overflow-hidden p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-york">
            Schematic Corridor Map · Tap Any Leg
          </p>
          <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
            Zero-Rental-Car Rail & Uber Spine
          </h3>
        </div>
        <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-slate-600">
          Offline SVG Ready
        </span>
      </div>

      {/* Responsive SVG Schematic */}
      <div className="rounded-xl border border-slate-200 bg-mist/70 p-2 sm:p-4">
        <svg
          viewBox="0 0 720 275"
          role="img"
          aria-label="Montgomery Family England Transit Corridor Schematic from Heathrow to King's Cross, Leeds Marriott, The Green at University of Bradford, and London Marriotts"
          className="h-auto w-full select-none"
        >
          {/* Decorative background grid */}
          <defs>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="0.6"
                opacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="720" height="275" rx="12" fill="url(#grid)" />

          {/* Main Outbound Spine Line */}
          {/* Leg 1: LHR -> King's Cross */}
          <line
            x1="78"
            y1="90"
            x2="250"
            y2="90"
            stroke={activeLeg === 'lhr-kx' ? '#B45309' : '#64748B'}
            strokeWidth={activeLeg === 'lhr-kx' ? 7 : 5}
            strokeDasharray="10 6"
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('lhr-kx')}
          />

          {/* Leg 2: King's Cross <-> Leeds (LNER Crimson Rail) */}
          <line
            x1="250"
            y1="90"
            x2="470"
            y2="90"
            stroke={activeLeg === 'kx-leeds' ? '#9B1C1C' : '#B91C1C'}
            strokeWidth={activeLeg === 'kx-leeds' ? 8 : 6}
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('kx-leeds')}
          />

          {/* Leg 3: Leeds -> The Green Bradford */}
          <line
            x1="470"
            y1="90"
            x2="642"
            y2="90"
            stroke={activeLeg === 'leeds-green' ? '#0F5132' : '#166534'}
            strokeWidth={activeLeg === 'leeds-green' ? 8 : 5}
            strokeDasharray="8 5"
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('leeds-green')}
          />

          {/* Return Loop: King's Cross -> London Marriott -> LHR */}
          <path
            d="M 250 105 C 250 198, 250 198, 330 198 L 410 198"
            fill="none"
            stroke={activeLeg === 'london-return' ? '#0F5132' : '#94A3B8'}
            strokeWidth={activeLeg === 'london-return' ? 6 : 4}
            className="cursor-pointer"
            onClick={() => setActiveLeg('london-return')}
          />
          <path
            d="M 250 198 L 118 198 C 78 198, 78 175, 78 106"
            fill="none"
            stroke={activeLeg === 'london-return' ? '#B45309' : '#94A3B8'}
            strokeWidth={activeLeg === 'london-return' ? 6 : 4}
            strokeDasharray="8 5"
            className="cursor-pointer"
            onClick={() => setActiveLeg('london-return')}
          />

          {/* Leg Duration Pills */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('lhr-kx')}>
            <rect
              x="104"
              y="44"
              width="120"
              height="28"
              rx="14"
              fill={activeLeg === 'lhr-kx' ? '#B45309' : '#FFFFFF'}
              stroke="#B45309"
              strokeWidth="1.5"
            />
            <text
              x="164"
              y="62"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={activeLeg === 'lhr-kx' ? '#FFFFFF' : '#8C3F06'}
            >
              Uber XL · 50–60m
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <rect
              x="292"
              y="40"
              width="136"
              height="32"
              rx="16"
              fill={activeLeg === 'kx-leeds' ? '#9B1C1C' : '#FFFFFF'}
              stroke="#9B1C1C"
              strokeWidth="1.8"
            />
            <text
              x="360"
              y="60"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={activeLeg === 'kx-leeds' ? '#FFFFFF' : '#9B1C1C'}
            >
              LNER Direct · 2h 15m
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('leeds-green')}>
            <rect
              x="496"
              y="44"
              width="124"
              height="28"
              rx="14"
              fill={activeLeg === 'leeds-green' ? '#0F5132' : '#FFFFFF'}
              stroke="#0F5132"
              strokeWidth="1.5"
            />
            <text
              x="558"
              y="62"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={activeLeg === 'leeds-green' ? '#FFFFFF' : '#0F5132'}
            >
              Uber 25m / Rail 20m
            </text>
          </g>

          {/* Return Pill */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('london-return')}>
            <rect
              x="104"
              y="214"
              width="216"
              height="28"
              rx="14"
              fill={activeLeg === 'london-return' ? '#B45309' : '#FFFFFF'}
              stroke="#B45309"
              strokeWidth="1.5"
            />
            <text
              x="212"
              y="232"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={activeLeg === 'london-return' ? '#FFFFFF' : '#8C3F06'}
            >
              Elizabeth Line / Heathrow Exp → LHR
            </text>
          </g>

          {/* Station Nodes */}
          {/* LHR */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('lhr-kx')}>
            <circle cx="78" cy="90" r="15" fill="#111827" stroke="#FFFFFF" strokeWidth="4" />
            <text x="78" y="94" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
              LHR
            </text>
            <text x="78" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">
              Heathrow
            </text>
            <text x="78" y="139" textAnchor="middle" fontSize="10" fontWeight="600" fill="#9B1C1C">
              No eGates (W-IV)
            </text>
          </g>

          {/* King's Cross */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <circle cx="250" cy="90" r="15" fill="#9B1C1C" stroke="#FFFFFF" strokeWidth="4" />
            <text x="250" y="94" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
              KGX
            </text>
            <text x="250" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">
              King’s Cross
            </text>
            <text x="250" y="139" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
              London Rail Hub
            </text>
          </g>

          {/* Leeds Marriott */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <circle cx="470" cy="90" r="15" fill="#0F5132" stroke="#FFFFFF" strokeWidth="4" />
            <text x="470" y="94" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
              LDS
            </text>
            <text x="470" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">
              Leeds Marriott
            </text>
            <text x="470" y="139" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
              Jan 9–12 Base
            </text>
          </g>

          {/* The Green Bradford */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('leeds-green')}>
            <circle cx="642" cy="90" r="16" fill="#0F5132" stroke="#F5D08A" strokeWidth="4" />
            <text x="642" y="94" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
              BD7
            </text>
            <text x="642" y="124" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F5132">
              The Green
            </text>
            <text x="642" y="139" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
              Univ. of Bradford
            </text>
          </g>

          {/* London Marriott Selected Callout Box */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('london-return')}>
            <rect
              x="362"
              y="174"
              width="318"
              height="68"
              rx="12"
              fill="#FFFFFF"
              stroke={activeLeg === 'london-return' ? '#0F5132' : '#CBD5E1'}
              strokeWidth={activeLeg === 'london-return' ? 2.5 : 1.5}
            />
            <text x="380" y="196" fontSize="10.5" fontWeight="800" fill="#0F5132">
              TUE JAN 12 – FRI JAN 15 · NIKKI’S PICK
            </text>
            <text x="380" y="215" fontSize="13" fontWeight="800" fill="#111827">
              {hotel.shortName}
            </text>
            <text x="380" y="232" fontSize="10.5" fontWeight="600" fill="#64748B">
              {hotel.neighborhood} · {hotel.stampText}
            </text>
          </g>
        </svg>
      </div>

      {/* Tap Leg Selector Buttons for Mobile Clarity */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(
          [
            { id: 'lhr-kx', label: 'LHR → KGX', icon: Car },
            { id: 'kx-leeds', label: 'LNER Rail', icon: Train },
            { id: 'leeds-green', label: 'Leeds → Green', icon: Car },
            { id: 'london-return', label: 'London → LHR', icon: Plane },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = activeLeg === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveLeg(item.id)}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'border-emerald-york bg-emerald-york text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Leg Detail */}
      <div className="mt-3 rounded-xl border border-slate-200/80 bg-mist p-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-extrabold text-ink">{current.title}</h4>
          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-york shadow-sm">
            {current.duration}
          </span>
        </div>
        <p className="mt-0.5 text-xs font-semibold text-brass-luggage">{current.mode}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{current.note}</p>
        {current.link && (
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-crimson-rail px-3.5 py-2 text-xs font-bold text-white transition hover:bg-crimson-dark"
          >
            <span>{current.linkText}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};
