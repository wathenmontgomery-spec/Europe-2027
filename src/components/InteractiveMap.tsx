import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, WifiOff } from 'lucide-react';
import { MAP_LOCATIONS } from '../data/tripData';
import { MapLocation } from '../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../utils/mapLinks';

interface InteractiveMapProps {
  mode: 'full' | 'campus';
  initialRegion?: 'yorkshire' | 'london';
}

const CATEGORY_COLORS: Record<MapLocation['category'], string> = {
  hotel: '#0F5132',
  campus: '#9B1C1C',
  transit: '#111827',
  landmark: '#B45309',
  dining: '#7C2D12',
};

const CATEGORY_LABELS: Record<MapLocation['category'], string> = {
  hotel: 'Marriott',
  campus: 'Campus / Move-In',
  transit: 'Rail Hub',
  landmark: 'Landmark',
  dining: 'Zero-Oyster Dining',
};

function createPinIcon(category: MapLocation['category']): L.DivIcon {
  const fill = CATEGORY_COLORS[category];
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<svg width="28" height="36" viewBox="0 0 28 36" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 1C6.8 1 1 6.8 1 14c0 9.6 13 21 13 21s13-11.4 13-21C27 6.8 21.2 1 14 1z" fill="${fill}" stroke="#FFFFFF" stroke-width="2.2"/>
      <circle cx="14" cy="13.5" r="4.8" fill="#FFFFFF"/>
    </svg>`,
    iconSize: [28, 36],
    iconAnchor: [14, 35],
    popupAnchor: [0, -32],
  });
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  mode,
  initialRegion = 'yorkshire',
}) => {
  const [region, setRegion] = useState<'yorkshire' | 'london'>(
    mode === 'campus' ? 'yorkshire' : initialRegion
  );
  const [selectedLocId, setSelectedLocId] = useState<string>(
    mode === 'campus' ? 'map-the-green' : 'map-leeds-marriott'
  );
  const [tileOffline, setTileOffline] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  const visibleLocations = useMemo(() => {
    if (mode === 'campus') {
      return MAP_LOCATIONS.filter(
        (loc) =>
          loc.region === 'yorkshire' &&
          [
            'map-the-green',
            'map-bradford-campus',
            'map-mylahore',
            'map-my-peshawar',
            'map-leeds-marriott',
          ].includes(loc.id)
      );
    }
    return MAP_LOCATIONS.filter((loc) => loc.region === region);
  }, [mode, region]);

  const activeLocation =
    visibleLocations.find((l) => l.id === selectedLocId) ?? visibleLocations[0];

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet once
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      });

      const tileLayer = L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18,
        }
      );

      tileLayer.on('tileerror', () => {
        setTileOffline(true);
      });
      tileLayer.on('tileload', () => {
        setTileOffline(false);
      });

      tileLayer.addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    const bounds = L.latLngBounds([]);

    visibleLocations.forEach((loc) => {
      const appleUrl = getAppleMapsUrl(loc.name, loc.lat, loc.lng);
      const googleUrl = getGoogleMapsUrl(loc.name, loc.address, loc.lat, loc.lng);
      const badgeColor = CATEGORY_COLORS[loc.category];

      const popupHtml = `
        <div style="min-width:210px;max-width:250px;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:${badgeColor};margin-bottom:2px;">
            ${CATEGORY_LABELS[loc.category]}
          </div>
          <div style="font-weight:800;font-size:14px;color:#111827;margin-bottom:4px;">
            ${loc.name}
          </div>
          <div style="font-size:12px;color:#475569;margin-bottom:8px;">
            ${loc.subtitle}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <a href="${appleUrl}" target="_blank" rel="noopener noreferrer"
              style="display:inline-flex;align-items:center;padding:6px 10px;border-radius:8px;background:#111827;color:#FFFFFF;font-size:11px;font-weight:700;text-decoration:none;">
              Apple Maps ↗
            </a>
            <a href="${googleUrl}" target="_blank" rel="noopener noreferrer"
              style="display:inline-flex;align-items:center;padding:6px 10px;border-radius:8px;background:#0F5132;color:#FFFFFF;font-size:11px;font-weight:700;text-decoration:none;">
              Google Maps ↗
            </a>
          </div>
        </div>
      `;

      const marker = L.marker([loc.lat, loc.lng], {
        icon: createPinIcon(loc.category),
      })
        .addTo(map)
        .bindPopup(popupHtml);

      marker.on('click', () => {
        setSelectedLocId(loc.id);
      });

      markersRef.current[loc.id] = marker;
      bounds.extend([loc.lat, loc.lng]);
    });

    if (mode === 'campus') {
      map.setView([53.7908, -1.766], 15);
    } else if (bounds.isValid()) {
      map.fitBounds(bounds.pad(0.18), { maxZoom: 13 });
    }

    // Ensure proper layout inside tabs
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visibleLocations, mode]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const focusLocation = (loc: MapLocation) => {
    setSelectedLocId(loc.id);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[loc.id];
    if (map && marker) {
      map.flyTo([loc.lat, loc.lng], 15, { duration: 0.65 });
      marker.openPopup();
    }
  };

  return (
    <div className="editorial-card overflow-hidden p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-york">
            {mode === 'campus'
              ? 'University of Bradford Campus Map'
              : 'Interactive Live Pin Map (OpenStreetMap)'}
          </p>
          <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
            {mode === 'campus'
              ? 'The Green & Campus Surroundings'
              : region === 'yorkshire'
              ? 'Yorkshire: Leeds & Bradford Pins'
              : 'London: Marriotts, Sights & Dining'}
          </h3>
        </div>

        {mode === 'full' && (
          <div className="inline-flex rounded-xl border border-slate-200 bg-mist p-1">
            <button
              type="button"
              onClick={() => {
                setRegion('yorkshire');
                setSelectedLocId('map-leeds-marriott');
              }}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                region === 'yorkshire'
                  ? 'bg-emerald-york text-white shadow-sm'
                  : 'text-slate-600 hover:text-ink'
              }`}
            >
              Yorkshire (8)
            </button>
            <button
              type="button"
              onClick={() => {
                setRegion('london');
                setSelectedLocId('map-st-pancras');
              }}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                region === 'london'
                  ? 'bg-emerald-york text-white shadow-sm'
                  : 'text-slate-600 hover:text-ink'
              }`}
            >
              London (10)
            </button>
          </div>
        )}
      </div>

      {tileOffline && (
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-brass-luggage/30 bg-brass-light px-3 py-2 text-xs font-semibold text-brass-dark">
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>
            Map tiles paused on offline/ship Wi-Fi — all pins and Apple/Google Maps
            direction buttons below still work!
          </span>
        </div>
      )}

      {/* Map Viewport */}
      <div
        ref={mapContainerRef}
        className="h-[290px] w-full overflow-hidden rounded-xl border border-slate-200 sm:h-[340px]"
        aria-label="Interactive geographical map"
      />

      {/* Quick Tap Pin Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {visibleLocations.map((loc) => {
          const isSelected = activeLocation?.id === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => focusLocation(loc)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                isSelected
                  ? 'border-ink bg-ink text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[loc.category] }}
              />
              <span className="truncate max-w-[180px]">{loc.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Pin Native Maps Bar */}
      {activeLocation && (
        <div className="mt-3 rounded-xl border border-slate-200 bg-mist p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-york">
                {CATEGORY_LABELS[activeLocation.category]}
              </p>
              <h4 className="text-sm font-extrabold text-ink">{activeLocation.name}</h4>
              <p className="mt-0.5 text-xs text-slate-600">{activeLocation.subtitle}</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{activeLocation.address}</span>
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={getAppleMapsUrl(
                activeLocation.name,
                activeLocation.lat,
                activeLocation.lng
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Open in Apple Maps</span>
            </a>
            <a
              href={getGoogleMapsUrl(
                activeLocation.name,
                activeLocation.address,
                activeLocation.lat,
                activeLocation.lng
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-york px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-dark"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Google Maps & Photos</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
