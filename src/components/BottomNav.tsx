import React from 'react';
import {
  Plane,
  GraduationCap,
  Building2,
  Compass,
  ClipboardCheck,
  Send,
} from 'lucide-react';
import { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  remainingDeadlines: number;
}

const NAV_ITEMS: Array<{
  id: TabId;
  label: string;
  desktopLabel: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'flights', label: 'Flights', desktopLabel: 'Flights', icon: Plane },
  { id: 'wathen', label: 'Wathen IV', desktopLabel: 'Bradford Arrival', icon: GraduationCap },
  { id: 'hotels', label: 'Stays', desktopLabel: 'Accommodations', icon: Building2 },
  { id: 'explore', label: 'Itinerary', desktopLabel: 'Maps & Itinerary', icon: Compass },
  { id: 'decide', label: 'Confirm', desktopLabel: 'Deadlines & Share', icon: ClipboardCheck },
];

export const DesktopNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  remainingDeadlines,
}) => {
  return (
    <nav
      aria-label="Primary trip navigation"
      className="hidden border-b border-stone-hairline bg-linen/95 backdrop-blur md:block"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-8">
        <span className="font-display text-lg font-normal tracking-wide text-charcoal">
          Europe 2027
        </span>
        <div className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex min-h-[54px] items-center gap-2 border-b-2 text-[12px] uppercase tracking-[0.16em] transition ${
                  active
                    ? 'border-pine font-medium text-charcoal'
                    : 'border-transparent font-normal text-graphite hover:text-charcoal'
                }`}
              >
                <span>{item.desktopLabel}</span>
                {item.id === 'decide' && remainingDeadlines > 0 && (
                  <span className="text-[11px] font-normal text-pine">
                    ({remainingDeadlines})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export const BottomNav: React.FC<BottomNavProps & { onOpenShare?: () => void }> = ({
  activeTab,
  onSelectTab,
  remainingDeadlines,
  onOpenShare,
}) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-hairline bg-linen/95 backdrop-blur-md safe-bottom md:hidden">
      {activeTab !== 'decide' && onOpenShare && (
        <div className="border-b border-stone-hairline px-4 py-2">
          <button
            type="button"
            onClick={onOpenShare}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-pine px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-pine-dark active:opacity-90"
          >
            <Send className="h-3.5 w-3.5 shrink-0 stroke-[1.6]" />
            <span>Text My Picks to Wathen</span>
          </button>
        </div>
      )}
      <nav aria-label="Mobile trip navigation">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] tracking-[0.06em] transition ${
                  active ? 'font-medium text-pine' : 'font-normal text-graphite hover:text-charcoal'
                }`}
              >
                {active && (
                  <span className="absolute top-0 h-[1.5px] w-8 bg-pine" />
                )}
                <span className="relative">
                  <Icon className={`h-5 w-5 ${active ? 'stroke-[1.9]' : 'stroke-[1.35]'}`} />
                  {item.id === 'decide' && remainingDeadlines > 0 && (
                    <span className="absolute -right-2.5 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-pine px-1 text-[9px] font-medium text-white">
                      {remainingDeadlines}
                    </span>
                  )}
                </span>
                <span className="truncate leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
