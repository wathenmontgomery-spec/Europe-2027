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
  { id: 'flights', label: 'Flights', desktopLabel: 'Flights & SkyMiles', icon: Plane },
  { id: 'wathen', label: 'Wathen IV', desktopLabel: 'Wathen IV Move-In', icon: GraduationCap },
  { id: 'hotels', label: 'Hotels', desktopLabel: 'Marriott & Points', icon: Building2 },
  { id: 'explore', label: 'Explore', desktopLabel: 'Maps, Tracks & Food', icon: Compass },
  { id: 'decide', label: 'Decide', desktopLabel: 'Deadlines & Send', icon: ClipboardCheck },
];

export const DesktopNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  remainingDeadlines,
}) => {
  return (
    <nav
      aria-label="Primary trip navigation"
      className="hidden border-b border-slate-200 bg-white/95 backdrop-blur md:block"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-6 py-2.5">
        <div className="flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                  active
                    ? 'bg-emerald-york text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.desktopLabel}</span>
                {item.id === 'decide' && remainingDeadlines > 0 && (
                  <span
                    className={`ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold ${
                      active
                        ? 'bg-white text-emerald-york'
                        : 'bg-crimson-rail text-white'
                    }`}
                  >
                    {remainingDeadlines}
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
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 shadow-[0_-4px_20px_rgba(17,24,39,0.08)] backdrop-blur-md safe-bottom md:hidden">
      {activeTab !== 'decide' && onOpenShare && (
        <div className="border-b border-slate-200/80 px-3.5 py-1.5">
          <button
            type="button"
            onClick={onOpenShare}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-york px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-dark active:scale-[0.98]"
          >
            <Send className="h-3.5 w-3.5 shrink-0" />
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
                className={`relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-bold transition ${
                  active ? 'text-emerald-york' : 'text-slate-500 hover:text-ink'
                }`}
              >
                {active && (
                  <span className="absolute top-0 h-1 w-10 rounded-b-full bg-emerald-york" />
                )}
                <span className="relative">
                  <Icon className={`h-5 w-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                  {item.id === 'decide' && remainingDeadlines > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-crimson-rail px-1 text-[10px] font-extrabold text-white">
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
