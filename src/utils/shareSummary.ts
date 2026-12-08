import {
  DECISION_DEADLINES,
  FLIGHT_PRICING,
  LONDON_HOTELS,
  LONDON_TRACKS,
  NIKKI_SKYMILES_MASKED,
  RESTAURANTS,
  WATHEN_RETURN_OPTIONS,
} from '../data/tripData';
import { TripSelections } from '../types';

export function buildShareSummary(selections: TripSelections): string {
  const flightDateLabel =
    selections.flightDate === 'fri-jan-8'
      ? 'Fri, Jan 8 → Fri, Jan 15 (Recommended · Save $610)'
      : 'Sat, Jan 9 → Fri, Jan 15';

  const seatingLabel =
    selections.seatingTier === 'econ-delight'
      ? 'Economy + Virgin Atlantic Economy Delight (34" pitch)'
      : 'Full Premium Economy (38" pitch)';

  const pricing = FLIGHT_PRICING.matrix[selections.flightDate][selections.seatingTier];
  const wathenReturn =
    WATHEN_RETURN_OPTIONS.find((r) => r.id === selections.wathenReturn) ??
    WATHEN_RETURN_OPTIONS[0];

  const hotel =
    LONDON_HOTELS.find((h) => h.id === selections.londonHotel) ?? LONDON_HOTELS[0];
  const tierId = selections.londonRoomTier[hotel.id];
  const tier = hotel.tiers.find((t) => t.id === tierId) ?? hotel.tiers[0];
  const ptsPerNight =
    selections.londonPointsInput[hotel.id] ?? hotel.defaultPointsPerNight;
  const cpp = ptsPerNight > 0 ? (tier.cashPerNight * 100) / ptsPerNight : 0;
  const paymentLine =
    selections.londonPaymentPref === 'points'
      ? `Bonvoy Points (~${ptsPerNight.toLocaleString()} pts/nt · ${cpp.toFixed(2)}¢/pt)`
      : `Cash Rate ($${tier.cashPerNight}/nt · ${tier.label})`;

  const track =
    LONDON_TRACKS.find((t) => t.id === selections.londonTrack) ?? LONDON_TRACKS[0];

  const favNames = RESTAURANTS.filter((r) =>
    selections.favoriteRestaurants.includes(r.id)
  ).map((r) => `${r.name} (${r.city})`);

  const completedCount = DECISION_DEADLINES.filter(
    (d) => selections.completedDeadlines[d.id]
  ).length;

  const lines: string[] = [
    'EUROPE 2027 — YORKSHIRE & LONDON SELECTIONS',
    'Montgomery Family · January 8–15, 2027',
    '',
    `Flights (Nikki & Wathen): ${flightDateLabel} · $${pricing.twoRT.toLocaleString()} (2 RT)`,
    `Cabin: ${seatingLabel}`,
    `Wathen IV Round-Trip (Main Cabin Classic, $0 change fee): Outbound Jan 8 → Return ${wathenReturn.dateLabel} (${wathenReturn.label})`,
    `SkyMiles on File: ${NIKKI_SKYMILES_MASKED}`,
    '',
    'Accommodations:',
    '• Leeds (Jan 9–12): Leeds Marriott Hotel (Cash)',
    `• London (Jan 12–15): ${hotel.name}`,
    `• London Preference: ${paymentLine}`,
    '',
    `London Itinerary: Track ${track.number} — ${track.name}`,
    '',
    `Dining Preferences (Zero Oysters): ${
      favNames.length > 0 ? favNames.join(', ') : 'Open to recommendations'
    }`,
    '',
    `Milestones Confirmed: ${completedCount}/${DECISION_DEADLINES.length}`,
  ];

  if (selections.nikkiNote.trim()) {
    lines.push('', `Note: ${selections.nikkiNote.trim()}`);
  }

  return lines.join('\n');
}

export function getSmsHref(summary: string): string {
  return `sms:&body=${encodeURIComponent(summary)}`;
}

export function getMailtoHref(summary: string): string {
  const subject = encodeURIComponent(
    'Europe 2027 — Yorkshire & London Selections'
  );
  return `mailto:?subject=${subject}&body=${encodeURIComponent(summary)}`;
}
