import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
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
      title: 'London Heathrow (LHR) → King’s Cross Station',
      mode: 'Uber XL or Licensed Black Cab',
      duration: '50–60 minutes door-to-door',
      note: 'After Wathen IV clears the staffed UK Border Force desk, depart Heathrow directly to King’s Cross concourse with all luggage.',
    },
    'kx-leeds': {
      title: 'King’s Cross ↔ Leeds Station (LNER Direct · Booked ✓)',
      mode: 'LNER Azuma High-Speed Rail · £162.50 GBP Combined',
      duration: '2h 09m Northbound · 2h 14m Southbound',
      note: 'Confirmed Advance Singles: Sat Jan 9 11:40 AM → 1:49 PM (3 Adults · Coach K Seats 51, 53, 54 · Ref ••••••R6IR) and Tue Jan 12 11:10 AM → 1:24 PM (2 Adults · Coach J Seats 19, 20 · Ref ••••••0Y9N). Five-minute walk to Leeds Marriott and two minutes to St. Pancras London.',
      link: VERIFIED_LINKS.lnerMyBookings,
      linkText: 'LNER My Bookings & eTickets',
    },
    'leeds-green': {
      title: 'Leeds Marriott ↔ The Green (University of Bradford)',
      mode: 'Local Uber (25m) or Northern Rail (20m)',
      duration: '20–25 minutes each way',
      note: 'Door-to-door Uber delivers move-in luggage directly to De Walden Way (BD7 1BP) with zero parking concerns.',
    },
    'london-return': {
      title: `${hotel.shortName} → London Heathrow (LHR)`,
      mode:
        selectedHotel === 'marble-arch'
          ? 'Heathrow Express via Paddington (15m) or Elizabeth Line'
          : 'Elizabeth Line · Piccadilly Line · Private Car',
      duration: selectedHotel === 'marble-arch' ? '25–30 minutes total' : '45–60 minutes',
      note: `${hotel.transitPerk} Departure morning: ${hotel.airportReturnNote}`,
    },
  };

  const current = legDetails[activeLeg];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="brochure-eyebrow">Route Schematic · Offline Ready</p>
          <h3 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            Rail &amp; Transfer Corridor
          </h3>
        </div>
        <span className="text-xs font-light text-graphite">
          Select any segment for transit notes
        </span>
      </div>

      {/* Minimalist Architectural SVG Corridor */}
      <div className="border-y border-stone-hairline bg-paper py-4 px-2 sm:px-6">
        <svg
          viewBox="0 0 720 265"
          role="img"
          aria-label="England Transit Corridor Schematic from Heathrow to King's Cross, Leeds Marriott, The Green at University of Bradford, and London Marriotts"
          className="h-auto w-full select-none"
        >
          {/* Main Outbound Spine */}
          <line
            x1="78"
            y1="88"
            x2="250"
            y2="88"
            stroke={activeLeg === 'lhr-kx' ? '#1E3A2F' : '#C8C4BA'}
            strokeWidth={activeLeg === 'lhr-kx' ? 3 : 1.75}
            strokeDasharray="6 5"
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('lhr-kx')}
          />

          <line
            x1="250"
            y1="88"
            x2="470"
            y2="88"
            stroke={activeLeg === 'kx-leeds' ? '#1E3A2F' : '#8A877E'}
            strokeWidth={activeLeg === 'kx-leeds' ? 3.5 : 2}
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('kx-leeds')}
          />

          <line
            x1="470"
            y1="88"
            x2="642"
            y2="88"
            stroke={activeLeg === 'leeds-green' ? '#1E3A2F' : '#C8C4BA'}
            strokeWidth={activeLeg === 'leeds-green' ? 3 : 1.75}
            strokeDasharray="6 5"
            className="cursor-pointer transition-all"
            onClick={() => setActiveLeg('leeds-green')}
          />

          {/* London Return Curve */}
          <path
            d="M 250 100 L 250 194 L 364 194"
            fill="none"
            stroke={activeLeg === 'london-return' ? '#1E3A2F' : '#D5D1C8'}
            strokeWidth={activeLeg === 'london-return' ? 2.5 : 1.5}
            className="cursor-pointer"
            onClick={() => setActiveLeg('london-return')}
          />
          <path
            d="M 250 194 L 78 194 L 78 100"
            fill="none"
            stroke={activeLeg === 'london-return' ? '#1E3A2F' : '#D5D1C8'}
            strokeWidth={activeLeg === 'london-return' ? 2.5 : 1.5}
            strokeDasharray="6 5"
            className="cursor-pointer"
            onClick={() => setActiveLeg('london-return')}
          />

          {/* Segment Labels */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('lhr-kx')}>
            <text
              x="164"
              y="62"
              textAnchor="middle"
              fontSize="11"
              fontWeight={activeLeg === 'lhr-kx' ? '600' : '400'}
              fill={activeLeg === 'lhr-kx' ? '#1E3A2F' : '#555B65'}
              letterSpacing="0.06em"
            >
              UBER XL · 50–60M
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <text
              x="360"
              y="62"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={activeLeg === 'kx-leeds' ? '600' : '400'}
              fill={activeLeg === 'kx-leeds' ? '#1E3A2F' : '#1C1F24'}
              letterSpacing="0.08em"
            >
              LNER CONFIRMED · 11:40 / 11:10
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('leeds-green')}>
            <text
              x="558"
              y="62"
              textAnchor="middle"
              fontSize="11"
              fontWeight={activeLeg === 'leeds-green' ? '600' : '400'}
              fill={activeLeg === 'leeds-green' ? '#1E3A2F' : '#555B65'}
              letterSpacing="0.06em"
            >
              UBER 25M · RAIL 20M
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('london-return')}>
            <text
              x="164"
              y="220"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={activeLeg === 'london-return' ? '600' : '400'}
              fill={activeLeg === 'london-return' ? '#1E3A2F' : '#555B65'}
              letterSpacing="0.06em"
            >
              ELIZABETH LINE / HEATHROW EXP
            </text>
          </g>

          {/* Nodes */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('lhr-kx')}>
            <circle cx="78" cy="88" r="10" fill="#FAF9F6" stroke="#1C1F24" strokeWidth="2" />
            <circle cx="78" cy="88" r="3.5" fill="#1C1F24" />
            <text x="78" y="122" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#1C1F24">
              Heathrow (LHR)
            </text>
            <text x="78" y="138" textAnchor="middle" fontSize="10" fill="#7F1D1D">
              Staffed Border Desk
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <circle cx="250" cy="88" r="10" fill="#FAF9F6" stroke="#1E3A2F" strokeWidth="2.2" />
            <circle cx="250" cy="88" r="3.5" fill="#1E3A2F" />
            <text x="250" y="122" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#1C1F24">
              King’s Cross
            </text>
            <text x="250" y="138" textAnchor="middle" fontSize="10" fill="#555B65">
              London Rail Hub
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('kx-leeds')}>
            <circle cx="470" cy="88" r="10" fill="#FAF9F6" stroke="#1E3A2F" strokeWidth="2.2" />
            <circle cx="470" cy="88" r="3.5" fill="#1E3A2F" />
            <text x="470" y="122" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#1C1F24">
              Leeds Marriott
            </text>
            <text x="470" y="138" textAnchor="middle" fontSize="10" fill="#555B65">
              Jan 9–12 Base
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => setActiveLeg('leeds-green')}>
            <circle cx="642" cy="88" r="11" fill="#1E3A2F" stroke="#FAF9F6" strokeWidth="2.5" />
            <text x="642" y="122" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A2F">
              The Green
            </text>
            <text x="642" y="138" textAnchor="middle" fontSize="10" fill="#555B65">
              Univ. of Bradford
            </text>
          </g>

          {/* Selected London Hotel Callout */}
          <g className="cursor-pointer" onClick={() => setActiveLeg('london-return')}>
            <rect
              x="364"
              y="164"
              width="314"
              height="68"
              rx="2"
              fill="#FAF9F6"
              stroke={activeLeg === 'london-return' ? '#1E3A2F' : '#E6E3DC'}
              strokeWidth={activeLeg === 'london-return' ? 1.5 : 1}
            />
            <text x="382" y="186" fontSize="9.5" fontWeight="500" fill="#1E3A2F" letterSpacing="0.14em">
              JAN 12–15 · CONFIRMED LONDON STAY
            </text>
            <text x="382" y="206" fontSize="14" fontFamily="Georgia, serif" fill="#1C1F24">
              {hotel.name}
            </text>
            <text x="382" y="222" fontSize="10.5" fill="#1E3A2F">
              {hotel.neighborhood} · {hotel.stampText}
            </text>
          </g>
        </svg>
      </div>

      {/* Minimal Tab-Style Segment Selector */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-stone-hairline pb-2">
        {(
          [
            { id: 'lhr-kx', label: '01 · Heathrow → King’s Cross' },
            { id: 'kx-leeds', label: '02 · LNER Rail' },
            { id: 'leeds-green', label: '03 · Leeds → Bradford' },
            { id: 'london-return', label: '04 · London → Heathrow' },
          ] as const
        ).map((item) => {
          const active = activeLeg === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveLeg(item.id)}
              className={`min-h-[44px] border-b-2 pb-1 text-xs tracking-[0.06em] transition ${
                active
                  ? 'border-pine font-medium text-charcoal'
                  : 'border-transparent font-light text-graphite hover:text-charcoal'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Selected Leg Editorial Copy */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-1">
          <h4 className="font-display text-xl font-normal text-charcoal">{current.title}</h4>
          <p className="text-xs uppercase tracking-[0.14em] text-pine">
            {current.mode} · {current.duration}
          </p>
          <p className="max-w-2xl pt-1 text-sm font-light leading-relaxed text-graphite">
            {current.note}
          </p>
        </div>
        {current.link && (
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-charcoal hover:text-white"
          >
            <span>{current.linkText}</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
        )}
      </div>
    </div>
  );
};
