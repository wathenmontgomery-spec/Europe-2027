export type TabId = 'flights' | 'wathen' | 'hotels' | 'explore' | 'decide';

export type FlightDateOption = 'fri-jan-8' | 'sat-jan-9';
export type SeatingOption = 'econ-delight' | 'premium-econ';
export type WathenReturnOption = 'jun-1' | 'jun-7' | 'jun-14' | 'jun-21';
export type LondonHotelId = 'st-pancras' | 'county-hall' | 'marble-arch';
export type PaymentPreference = 'cash' | 'points';
export type LondonTrackId = 'track-1' | 'track-2' | 'track-3';
export type CityFilter = 'all' | 'Bradford' | 'Leeds' | 'London' | 'favorites';
export type IotSlotId = 'wed-jan-13' | 'thu-jan-14' | 'fri-jan-15';

export interface DecisionDeadline {
  id: string;
  priorityNumber: number;
  priorityLabel: string;
  title: string;
  shortTitle: string;
  deadlineDisplay: string;
  isoTimestamp: string;
  whyItMatters: string;
  targetTab: TabId;
  actionUrl?: string;
  actionLabel?: string;
}

export interface HotelTier {
  id: string;
  label: string;
  cashPerNight: number;
  note: string;
}

export interface LondonHotel {
  id: LondonHotelId;
  name: string;
  shortName: string;
  neighborhood: string;
  address: string;
  lat: number;
  lng: number;
  priceSummary: string;
  defaultCashPerNight: number;
  defaultPointsPerNight: number;
  tiers: HotelTier[];
  highlights: string[];
  transitPerk: string;
  airportReturnNote: string;
  marriottUrl: string;
  stampText: string;
}

export interface LondonTrack {
  id: LondonTrackId;
  number: number;
  name: string;
  tagline: string;
  vibe: string;
  highlights: string[];
  wedPlan: string;
  thuPlan: string;
  proTip: string;
}

export interface Restaurant {
  id: string;
  name: string;
  city: 'Bradford' | 'Leeds' | 'London';
  rating: string;
  cuisine: string;
  proteinHighlight: string;
  address: string;
  lat: number;
  lng: number;
  bookingTip: string;
}

export interface MapLocation {
  id: string;
  name: string;
  region: 'yorkshire' | 'london';
  category: 'hotel' | 'campus' | 'landmark' | 'dining' | 'transit';
  lat: number;
  lng: number;
  subtitle: string;
  address: string;
}

export interface WathenChecklistItem {
  id: string;
  title: string;
  detail: string;
  timing: string;
  critical?: boolean;
  linkUrl?: string;
  linkLabel?: string;
}

export interface TripSelections {
  flightDate: FlightDateOption;
  seatingTier: SeatingOption;
  wathenReturn: WathenReturnOption;
  londonHotel: LondonHotelId;
  londonPaymentPref: PaymentPreference;
  londonPointsInput: Record<LondonHotelId, number>;
  londonRoomTier: Record<LondonHotelId, string>;
  leedsPointsInput: number;
  londonTrack: LondonTrackId;
  favoriteRestaurants: string[];
  completedDeadlines: Record<string, boolean>;
  wathenChecklist: Record<string, boolean>;
  iotPreferredSlot: IotSlotId;
  wathenTrips: string[];
  nikkiNote: string;
}
