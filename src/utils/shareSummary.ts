import {
  CONFIRMED_FLIGHTS,
  DECISION_DEADLINES,
  LONDON_HOTELS,
  LONDON_TRACKS,
  NIKKI_SKYMILES_MASKED,
  RESTAURANTS,
  WATHEN_III_SKYMILES_MASKED,
  WATHEN_RETURN_OPTIONS,
} from '../data/tripData';
import { TripSelections } from '../types';

export function buildShareSummary(selections: TripSelections): string {
  const wathenReturn =
    WATHEN_RETURN_OPTIONS.find((r) => r.id === selections.wathenReturn) ??
    WATHEN_RETURN_OPTIONS[1];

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
    `Confirmed Flights: DL 5982 (IAD 7:30 PM → LHR 7:55 AM) · Outbound Row 61 (61D W-IV · 61F Nikki · 61G W-III)`,
    `• Nikki & Wathen III (PNR ${CONFIRMED_FLIGHTS.parentsReservation.maskedPnr}): Jan 8–15 · DL 5983 (2:00 PM → 5:40 PM) · $${CONFIRMED_FLIGHTS.parentsReservation.subtotal.toLocaleString()}`,
    `• Wathen IV (PNR ${CONFIRMED_FLIGHTS.wathenIVReservation.maskedPnr}): Jan 8 – Jun 7 · DL 5983 (5:10 PM → 8:40 PM) · $${CONFIRMED_FLIGHTS.wathenIVReservation.total.toLocaleString()} (${wathenReturn.label})`,
    `• Combined Airfare Paid: $${CONFIRMED_FLIGHTS.combinedTotal.toLocaleString()} (1 free 50 lb checked bag each · $0 change fee)`,
    `• SkyMiles Attached: Nikki ${NIKKI_SKYMILES_MASKED} · Wathen III ${WATHEN_III_SKYMILES_MASKED} (still enroll Wathen IV)`,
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
