import React, { useEffect, useState } from 'react';
import { DECISION_DEADLINES, DEFAULT_SELECTIONS } from './data/tripData';
import { useLiveNow } from './hooks/useEstCountdown';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  FlightDateOption,
  IotSlotId,
  LondonHotelId,
  LondonTrackId,
  PaymentPreference,
  SeatingOption,
  TabId,
  TripSelections,
  WathenReturnOption,
} from './types';
import { BottomNav, DesktopNav } from './components/BottomNav';
import { UrgencyBanner } from './components/UrgencyBanner';
import { FlightsTab } from './components/tabs/FlightsTab';
import { WathenIVTab } from './components/tabs/WathenIVTab';
import { HotelsTab } from './components/tabs/HotelsTab';
import { ExploreTab } from './components/tabs/ExploreTab';
import { DecideTab } from './components/tabs/DecideTab';

const STORAGE_KEY = 'montgomery-europe-2027-v11';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('flights');
  const [selections, setSelections] = useLocalStorage<TripSelections>(
    STORAGE_KEY,
    DEFAULT_SELECTIONS
  );
  const nowMs = useLiveNow();

  const remainingDeadlines = DECISION_DEADLINES.filter(
    (d) => !selections.completedDeadlines[d.id]
  ).length;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const navigateToShare = () => {
    setActiveTab('decide');
    window.setTimeout(() => {
      document.getElementById('share-hub')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleChangeFlightDate = (flightDate: FlightDateOption) => {
    setSelections((prev) => ({ ...prev, flightDate }));
  };

  const handleChangeSeating = (seatingTier: SeatingOption) => {
    setSelections((prev) => ({ ...prev, seatingTier }));
  };

  const handleChangeWathenReturn = (wathenReturn: WathenReturnOption) => {
    setSelections((prev) => ({ ...prev, wathenReturn }));
  };

  const handleSelectLondonHotel = (londonHotel: LondonHotelId) => {
    setSelections((prev) => ({ ...prev, londonHotel }));
  };

  const handleChangePaymentPref = (londonPaymentPref: PaymentPreference) => {
    setSelections((prev) => ({ ...prev, londonPaymentPref }));
  };

  const handleChangeLondonPoints = (hotelId: LondonHotelId, pts: number) => {
    setSelections((prev) => ({
      ...prev,
      londonPointsInput: {
        ...prev.londonPointsInput,
        [hotelId]: pts,
      },
    }));
  };

  const handleChangeLondonTier = (hotelId: LondonHotelId, tierId: string) => {
    setSelections((prev) => ({
      ...prev,
      londonRoomTier: {
        ...prev.londonRoomTier,
        [hotelId]: tierId,
      },
    }));
  };

  const handleChangeLeedsPoints = (leedsPointsInput: number) => {
    setSelections((prev) => ({ ...prev, leedsPointsInput }));
  };

  const handleSelectTrack = (londonTrack: LondonTrackId) => {
    setSelections((prev) => ({ ...prev, londonTrack }));
  };

  const handleToggleFavoriteRestaurant = (id: string) => {
    setSelections((prev) => {
      const exists = prev.favoriteRestaurants.includes(id);
      return {
        ...prev,
        favoriteRestaurants: exists
          ? prev.favoriteRestaurants.filter((r) => r !== id)
          : [...prev.favoriteRestaurants, id],
      };
    });
  };

  const handleToggleDeadline = (id: string) => {
    setSelections((prev) => {
      const nextVal = !prev.completedDeadlines[id];
      const nextChecklist = { ...prev.wathenChecklist };
      if (id === 'iot-appointment') {
        nextChecklist['book-iot-appointment'] = nextVal;
      } else if (id === 'uk-etas') {
        nextChecklist['uk-eta'] = nextVal;
      }
      return {
        ...prev,
        completedDeadlines: {
          ...prev.completedDeadlines,
          [id]: nextVal,
        },
        wathenChecklist: nextChecklist,
      };
    });
  };

  const handleToggleWathenItem = (id: string) => {
    setSelections((prev) => {
      const nextVal = !prev.wathenChecklist[id];
      const nextDeadlines = { ...prev.completedDeadlines };
      if (id === 'book-iot-appointment') {
        nextDeadlines['iot-appointment'] = nextVal;
      } else if (id === 'uk-eta') {
        nextDeadlines['uk-etas'] = nextVal;
      }
      return {
        ...prev,
        completedDeadlines: nextDeadlines,
        wathenChecklist: {
          ...prev.wathenChecklist,
          [id]: nextVal,
        },
      };
    });
  };

  const handleSelectIotSlot = (iotPreferredSlot: IotSlotId) => {
    setSelections((prev) => ({ ...prev, iotPreferredSlot }));
  };

  const handleToggleWathenTrip = (tripId: string) => {
    setSelections((prev) => {
      const exists = prev.wathenTrips.includes(tripId);
      return {
        ...prev,
        wathenTrips: exists
          ? prev.wathenTrips.filter((t) => t !== tripId)
          : [...prev.wathenTrips, tripId],
      };
    });
  };

  const handleChangeNote = (nikkiNote: string) => {
    setSelections((prev) => ({ ...prev, nikkiNote }));
  };

  return (
    <div className="min-h-screen bg-linen text-charcoal">
      {/* Quiet Pinned EST Milestone Header */}
      <UrgencyBanner
        nowMs={nowMs}
        completedDeadlines={selections.completedDeadlines}
        onNavigateTab={setActiveTab}
        onOpenShare={navigateToShare}
      />

      {/* Desktop Brochure Masthead Navigation */}
      <DesktopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        remainingDeadlines={remainingDeadlines}
      />

      {/* Open Editorial Brochure Canvas */}
      <main className="mx-auto max-w-4xl px-5 pb-36 pt-6 sm:px-8 sm:pt-10 md:pb-20">
        {activeTab === 'flights' && (
          <FlightsTab
            selections={selections}
            nowMs={nowMs}
            onChangeFlightDate={handleChangeFlightDate}
            onChangeSeating={handleChangeSeating}
            onChangeWathenReturn={handleChangeWathenReturn}
            onToggleDeadline={handleToggleDeadline}
            onOpenShare={navigateToShare}
          />
        )}

        {activeTab === 'wathen' && (
          <WathenIVTab
            selections={selections}
            nowMs={nowMs}
            onToggleWathenItem={handleToggleWathenItem}
            onToggleDeadline={handleToggleDeadline}
            onSelectIotSlot={handleSelectIotSlot}
            onToggleWathenTrip={handleToggleWathenTrip}
            onChangeWathenReturn={handleChangeWathenReturn}
          />
        )}

        {activeTab === 'hotels' && (
          <HotelsTab
            selections={selections}
            nowMs={nowMs}
            onSelectLondonHotel={handleSelectLondonHotel}
            onChangePaymentPref={handleChangePaymentPref}
            onChangeLondonPoints={handleChangeLondonPoints}
            onChangeLondonTier={handleChangeLondonTier}
            onChangeLeedsPoints={handleChangeLeedsPoints}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreTab
            selections={selections}
            nowMs={nowMs}
            onSelectTrack={handleSelectTrack}
            onToggleFavoriteRestaurant={handleToggleFavoriteRestaurant}
          />
        )}

        {activeTab === 'decide' && (
          <DecideTab
            selections={selections}
            nowMs={nowMs}
            onToggleDeadline={handleToggleDeadline}
            onChangeNote={handleChangeNote}
            onNavigateTab={setActiveTab}
          />
        )}

        <footer className="mt-10 border-t border-stone-hairline pt-6 text-center">
          <p className="font-editorial text-lg font-light italic text-graphite">
            Montgomery Family · Yorkshire &amp; London · January 8–15, 2027
          </p>
          <p className="mt-1 text-[11px] font-light uppercase tracking-[0.18em] text-stone-muted">
            EST Timers (America/New_York) · Offline PWA · Privacy Protected
          </p>
        </footer>
      </main>

      {/* Mobile Bottom Navigation & Sticky Share Strip */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        remainingDeadlines={remainingDeadlines}
        onOpenShare={navigateToShare}
      />
    </div>
  );
};

export default App;
