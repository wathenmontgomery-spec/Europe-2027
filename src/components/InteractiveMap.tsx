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
  hotel: '#1E3A2F',
  campus: '#7F1D1D',
  transit: '#1C1F24',
  landmark: '#4B5563',
  dining: '#374151',
};

const CATEGORY_LABELS: Record<MapLocation['category'], string> = {
  hotel: 'Accommodation',
  campus: 'University of Bradford',
  transit: 'Rail Station',
  landmark: 'Landmark',
  dining: 'Dining',
};

function createPinIcon(category: MapLocation['category']): L.DivIcon {
  const fill = CATEGORY_COLORS[category];
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<svg width="24" height="32" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 1C5.9 1 1 5.9 1 12c0 8.2 11 18.5 11 18.5S23 20.2 23 12C23 5.9 18.1 1 12 1z" fill="${fill}" stroke="#FAF9F6" stroke-width="1.8"/>
      <circle cx="12" cy="11.5" r="3.6" fill="#FAF9F6"/>
    </svg>`,
    iconSize: [24, 32],
    iconAnchor: [12, 31],
    popupAnchor: [0, -28],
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

      tileLayer.on('tileerror', () => setTileOffline(true));
      tileLayer.on('tileload', () => setTileOffline(false));

      tileLayer.addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    const bounds = L.latLngBounds([]);

    visibleLocations.forEach((loc) => {
      const appleUrl = getAppleMapsUrl(loc.name, loc.lat, loc.lng);
      const googleUrl = getGoogleMapsUrl(loc.name, loc.address, loc.lat, loc.lng);
      const badgeColor = CATEGORY_COLORS[loc.category];

      const popupHtml = `
        <div style="min-width:210px;max-width:250px;">
          <div style="font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:0.14em;color:${badgeColor};margin-bottom:3px;">
            ${CATEGORY_LABELS[loc.category]}
          </div>
          <div style="font-family:Georgia,serif;font-size:16px;color:#1C1F24;margin-bottom:4px;">
            ${loc.name}
          </div>
          <div style="font-size:12px;color:#555B65;margin-bottom:10px;font-weight:300;">
            ${loc.subtitle}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="${appleUrl}" target="_blank" rel="noopener noreferrer"
              style="display:inline-flex;align-items:center;padding:6px 10px;border:1px solid #1C1F24;border-radius:2px;color:#1C1F24;font-size:11px;font-weight:500;text-decoration:none;letter-spacing:0.06em;">
              Apple Maps ↗
            </a>
            <a href="${googleUrl}" target="_blank" rel="noopener noreferrer"
              style="display:inline-flex;align-items:center;padding:6px 10px;background:#1E3A2F;border-radius:2px;color:#FFFFFF;font-size:11px;font-weight:500;text-decoration:none;letter-spacing:0.06em;">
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="brochure-eyebrow">
            {mode === 'campus'
              ? 'University of Bradford · Campus Map'
              : 'Interactive Regional Map'}
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal text-charcoal sm:text-3xl">
            {mode === 'campus'
              ? 'The Green & Surrounding Campus'
              : region === 'yorkshire'
              ? 'Yorkshire — Leeds & Bradford'
              : 'London — Hotels, Landmarks & Dining'}
          </h3>
        </div>

        {mode === 'full' && (
          <div className="inline-flex border-b border-stone-hairline">
            <button
              type="button"
              onClick={() => {
                setRegion('yorkshire');
                setSelectedLocId('map-leeds-marriott');
              }}
              className={`min-h-[44px] border-b-2 px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
                region === 'yorkshire'
                  ? 'border-pine font-medium text-charcoal'
                  : 'border-transparent font-light text-graphite hover:text-charcoal'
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
              className={`min-h-[44px] border-b-2 px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
                region === 'london'
                  ? 'border-pine font-medium text-charcoal'
                  : 'border-transparent font-light text-graphite hover:text-charcoal'
              }`}
            >
              London (10)
            </button>
          </div>
        )}
      </div>

      {tileOffline && (
        <div className="flex items-center gap-2 border-l-2 border-charcoal bg-stone-soft px-3.5 py-2.5 text-xs font-light text-charcoal">
          <WifiOff className="h-4 w-4 shrink-0 stroke-[1.5]" />
          <span>
            Map tiles paused while offline—all locations and Apple / Google Maps links
            below remain available.
          </span>
        </div>
      )}

      <div
        ref={mapContainerRef}
        className="h-[300px] w-full overflow-hidden rounded-sm border border-stone-hairline sm:h-[360px]"
        aria-label="Interactive geographical map"
      />

      {/* Understated Location Directory Chips */}
      <div className="flex flex-wrap gap-2">
        {visibleLocations.map((loc) => {
          const isSelected = activeLocation?.id === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => focusLocation(loc)}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-sm border px-3 py-1.5 text-xs transition ${
                isSelected
                  ? 'border-pine bg-pine text-white font-normal'
                  : 'border-stone-hairline bg-paper text-graphite font-light hover:border-charcoal/40 hover:text-charcoal'
              }`}
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: isSelected ? '#FAF9F6' : CATEGORY_COLORS[loc.category],
                }}
              />
              <span className="max-w-[190px] truncate">{loc.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Location Detail Strip */}
      {activeLocation && (
        <div className="flex flex-col justify-between gap-4 border-t border-stone-hairline pt-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="brochure-eyebrow text-pine">
              {CATEGORY_LABELS[activeLocation.category]}
            </p>
            <h4 className="font-display text-xl font-normal text-charcoal">
              {activeLocation.name}
            </h4>
            <p className="text-sm font-light text-graphite">{activeLocation.subtitle}</p>
            <p className="flex items-center gap-1.5 pt-0.5 text-xs font-light text-stone-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.5]" />
              <span>{activeLocation.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:shrink-0">
            <a
              href={getAppleMapsUrl(
                activeLocation.name,
                activeLocation.lat,
                activeLocation.lng
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-charcoal px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition hover:bg-charcoal hover:text-white sm:flex-none"
            >
              <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Apple Maps</span>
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
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-pine px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-pine-dark sm:flex-none"
            >
              <MapPin className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
