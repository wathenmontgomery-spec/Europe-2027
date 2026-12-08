import React, { useEffect, useState } from 'react';
import { DECISION_DEADLINES, DEFAULT_SELECTIONS } from './data/tripData';
import { useLiveNow } from './hooks/useEstCountdown';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  FlightDateOption,
  LondonHotelId,
  LondonTrackId,
  PaymentPreference,
  SeatingOption,
  TabId,
  TripSelections,
} from './types';
import { BottomNav, DesktopNav } from './components/BottomNav';
import { UrgencyBanner } from './components/UrgencyBanner';
import { FlightsTab } from './components/tabs/FlightsTab';
import { WathenIVTab } from './components/tabs/WathenIVTab';
import { HotelsTab } from './components/tabs/HotelsTab';
import { ExploreTab } from './components/tabs/ExploreTab';
import { DecideTab } from './components/tabs/DecideTab';

const STORAGE_KEY = 'montgomery-england-2027-v1';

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
    setSelections((prev) => ({
      ...prev,
      completedDeadlines: {
        ...prev.completedDeadlines,
        [id]: !prev.completedDeadlines[id],
      },
    }));
  };

  const handleToggleWathenItem = (id: string) => {
    setSelections((prev) => ({
      ...prev,
      wathenChecklist: {
        ...prev.wathenChecklist,
        [id]: !prev.wathenChecklist[id],
      },
    }));
  };

  const handleChangeNote = (nikkiNote: string) => {
    setSelections((prev) => ({ ...prev, nikkiNote }));
  };

  return (
    <div className="min-h-screen bg-mist text-ink">
      {/* Pinned Live EST Urgency Countdown Banner */}
      <UrgencyBanner
        nowMs={nowMs}
        completedDeadlines={selections.completedDeadlines}
        onNavigateTab={setActiveTab}
        onOpenShare={navigateToShare}
      />

      {/* Desktop Top Navigation */}
      <DesktopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        remainingDeadlines={remainingDeadlines}
      />

      {/* Main Content Container */}
      <main className="mx-auto max-w-4xl px-3.5 pb-36 pt-4 sm:px-6 sm:pt-6 md:pb-16">
        {activeTab === 'flights' && (
          <FlightsTab
            selections={selections}
            nowMs={nowMs}
            onChangeFlightDate={handleChangeFlightDate}
            onChangeSeating={handleChangeSeating}
            onToggleDeadline={handleToggleDeadline}
            onOpenShare={navigateToShare}
          />
        )}

        {activeTab === 'wathen' && (
          <WathenIVTab
            selections={selections}
            nowMs={nowMs}
            onToggleWathenItem={handleToggleWathenItem}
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

        {/* Editorial Footer */}
        <footer className="mt-8 border-t border-slate-200/90 pt-5 text-center text-xs text-slate-500">
          <p className="font-editorial text-base italic text-slate-600">
            Montgomery Family European Vacation · Jan 8–15, 2027
          </p>
          <p className="mt-1">
            All countdowns anchored to EST (America/New_York) · Offline PWA Ready ·
            Zero-PII Build
          </p>
        </footer>
      </main>

      {/* Mobile Sticky Bottom Navigation + One-Tap Share Strip */}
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
