import {
  BRADFORD_PREARRIVAL,
  CONFIRMED_DINING,
  CONFIRMED_FLIGHTS,
  CONFIRMED_HOTELS,
  CONFIRMED_RAIL,
  CONFIRMED_SKY_GARDEN,
  DECISION_DEADLINES,
  LONDON_TRACKS,
  MARRIOTT_BONVOY_MASKED,
  NIKKI_SKYMILES_MASKED,
  RESTAURANTS,
  UK_ETA_STATUS,
  WATHEN_III_SKYMILES_MASKED,
  WATHEN_RETURN_OPTIONS,
} from '../data/tripData';
import { TripSelections } from '../types';

export function buildShareSummary(selections: TripSelections): string {
  const wathenReturn =
    WATHEN_RETURN_OPTIONS.find((r) => r.id === selections.wathenReturn) ??
    WATHEN_RETURN_OPTIONS[1];

  const track =
    LONDON_TRACKS.find((t) => t.id === selections.londonTrack) ?? LONDON_TRACKS[0];

  const favNames = RESTAURANTS.filter((r) =>
    selections.favoriteRestaurants.includes(r.id)
  ).map((r) => `${r.name} (${r.city})`);

  const completedCount = DECISION_DEADLINES.filter(
    (d) => selections.completedDeadlines[d.id]
  ).length;

  const selectedIotSlot =
    BRADFORD_PREARRIVAL.iotAppointments.slots.find(
      (s) => s.id === selections.iotPreferredSlot
    ) ?? BRADFORD_PREARRIVAL.iotAppointments.slots[0];
  const iotBooked = Boolean(selections.completedDeadlines['iot-appointment']);
  const selectedTripNames = BRADFORD_PREARRIVAL.studentTrips
    .filter((t) => selections.wathenTrips.includes(t.id))
    .map((t) => `${t.destination} (${t.date})`);

  const lines: string[] = [
    'EUROPE 2027 — YORKSHIRE & LONDON SELECTIONS',
    'Montgomery Family · January 8–15, 2027',
    '',
    `Confirmed Flights: DL 5982 (IAD 7:30 PM → LHR 7:55 AM) · Outbound Row 61 (61D W-IV · 61F Nikki · 61G W-III)`,
    `• Nikki & Wathen III (PNR ${CONFIRMED_FLIGHTS.parentsReservation.maskedPnr}): Jan 8–15 · DL 5983 (2:00 PM → 5:40 PM) · $${CONFIRMED_FLIGHTS.parentsReservation.subtotal.toLocaleString()}`,
    `• Wathen IV (PNR ${CONFIRMED_FLIGHTS.wathenIVReservation.maskedPnr}): Jan 8 – Jun 7 · DL 5983 (5:10 PM → 8:40 PM) · $${CONFIRMED_FLIGHTS.wathenIVReservation.total.toLocaleString()} (${wathenReturn.label})`,
    `• Combined Airfare Paid: $${CONFIRMED_FLIGHTS.combinedTotal.toLocaleString()} (1 free 50 lb checked bag each · $0 change fee)`,
    `• SkyMiles Attached: Nikki ${NIKKI_SKYMILES_MASKED} · Wathen III ${WATHEN_III_SKYMILES_MASKED} (still enroll Wathen IV)`,
    `• UK ETAs (3/3 Approved ✓): Wathen IV ${UK_ETA_STATUS.travelers[2].shortRef} (Passport ${UK_ETA_STATUS.travelers[2].passportEnding} · to ${UK_ETA_STATUS.travelers[2].validUntil}) · Nikki ${UK_ETA_STATUS.travelers[0].shortRef} (${UK_ETA_STATUS.travelers[0].passportEnding}) & Wathen III ${UK_ETA_STATUS.travelers[1].shortRef} (${UK_ETA_STATUS.travelers[1].passportEnding}) to ${UK_ETA_STATUS.validUntilLabel}`,
    '',
    'Confirmed Accommodations (£1,731.22 GBP Combined · Flexible):',
    `• Marriott Bonvoy (Silver Elite): ${MARRIOTT_BONVOY_MASKED}`,
    `• Leeds (Jan 9–12 · Conf ${CONFIRMED_HOTELS.leeds.maskedConf}): Leeds Marriott · Family Room 2 Double · £${CONFIRMED_HOTELS.leeds.totalGbp.toFixed(2)} GBP`,
    `• London (Jan 12–15 · Conf ${CONFIRMED_HOTELS.london.maskedConf}): St. Pancras London (Barlow House King · High floor req.) · £${CONFIRMED_HOTELS.london.totalGbp.toFixed(2)} GBP`,
    '',
    `Confirmed LNER High-Speed Rail (£${CONFIRMED_RAIL.combinedTotalGbp.toFixed(2)} GBP Combined):`,
    `• Sat, Jan 9 (Ref ${CONFIRMED_RAIL.outbound.maskedRef}): King’s Cross 11:40 AM → Leeds 1:49 PM · ${CONFIRMED_RAIL.outbound.coach} (${CONFIRMED_RAIL.outbound.seats}) · £${CONFIRMED_RAIL.outbound.totalGbp.toFixed(2)} GBP`,
    `• Tue, Jan 12 (Ref ${CONFIRMED_RAIL.returnLeg.maskedRef}): Leeds 11:10 AM → King’s Cross 1:24 PM · ${CONFIRMED_RAIL.returnLeg.coach} (${CONFIRMED_RAIL.returnLeg.seats}) · £${CONFIRMED_RAIL.returnLeg.totalGbp.toFixed(2)} GBP`,
    '',
    `London Itinerary: Track ${track.number} — ${track.name}`,
    `• Sky Garden Confirmed ✓ (Order ${CONFIRMED_SKY_GARDEN.maskedOrder} · £0.00): ${CONFIRMED_SKY_GARDEN.visitDate} at ${CONFIRMED_SKY_GARDEN.visitTime} (arrive by 10:45 AM w/ E-tickets & photo ID)`,
    `• Blacklock Covent Garden Confirmed ✓ (OpenTable Conf ${CONFIRMED_DINING.blacklock.maskedConf}): ${CONFIRMED_DINING.blacklock.reservationDate} at ${CONFIRMED_DINING.blacklock.reservationTime} · Table for 2 (16 Bedford St · 1h 45m seating)`,
    '',
    `Dining Preferences (Zero Oysters): ${
      favNames.length > 0 ? favNames.join(', ') : 'Open to recommendations'
    }`,
    '',
    'Wathen IV — Bradford Pre-Arrival:',
    `• Welcome & Induction: Tue, Jan 12 · Arrive by 9:15 AM · Richmond Building, Room E59`,
    `• Mandatory IOT Appointment (${iotBooked ? 'Booked ✓' : 'Due Jan 4 · 8 AM EST / 1 PM UK'}): Preferred slot ${selectedIotSlot.date} (${selectedIotSlot.format})`,
    `• Semester 2 Exams Finish: Fri, May 7, 2027 (Return flight Mon, Jun 7)`,
    `• Bradford Student Trips Interested: ${
      selectedTripNames.length > 0 ? selectedTripNames.join(', ') : 'None selected yet'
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
