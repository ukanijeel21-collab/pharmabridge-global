import React, { useState, useEffect, useRef } from 'react';
import { Globe2, MapPin } from 'lucide-react';

/**
 * Format a Photon GeoJSON feature into "Name, State/City — Country",
 * removing duplicate segments (case-insensitive).
 */
function formatPhotonFeature(feature) {
  const props = feature && feature.properties ? feature.properties : {};
  const rawLeft = [props.name, props.city, props.state];
  const seen = new Set();
  const leftParts = [];

  for (const part of rawLeft) {
    const clean = typeof part === 'string' ? part.trim() : '';
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      leftParts.push(clean);
    }
  }

  const country = typeof props.country === 'string' ? props.country.trim() : '';
  const countryLower = country.toLowerCase();

  // Remove country from leftParts if it already appears there
  const filteredLeft = leftParts.filter((p) => p.toLowerCase() !== countryLower);

  if (filteredLeft.length > 0 && country) {
    return `${filteredLeft.join(', ')} — ${country}`;
  }
  if (filteredLeft.length > 0) {
    return filteredLeft.join(', ');
  }
  return country;
}

export default function DestinationPortInput({ value, onChange, variant = 'modal' }) {
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const skipNextFetchRef = useRef(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  // Debounced Photon API live search (300ms)
  useEffect(() => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const query = (value || '').trim();
    if (query.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      setIsOpen(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setIsOpen(true);
      try {
        const res = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Photon API error');
        const data = await res.json();
        const features = Array.isArray(data.features) ? data.features : [];
        const unique = [];
        const seenLabels = new Set();

        for (const f of features) {
          const label = formatPhotonFeature(f);
          if (!label) continue;
          const lower = label.toLowerCase();
          if (!seenLabels.has(lower)) {
            seenLabels.add(lower);
            unique.push(label);
          }
        }

        setSuggestions(unique);
        setIsOpen(unique.length > 0);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setSuggestions([]);
          setIsOpen(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  const handleSelect = (item) => {
    skipNextFetchRef.current = true;
    onChange(item);
    setSuggestions([]);
    setIsOpen(false);
  };

  const isSidebar = variant === 'sidebar';

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between mb-1">
        <label
          className={`block font-bold text-slate-700 ${
            isSidebar ? 'text-[11px]' : 'text-xs'
          }`}
        >
          Destination Port &amp; Country{isSidebar ? '' : ' *'}
        </label>
        {isSearching && (
          <span className="text-[10px] font-medium text-[#00a8cc]">
            Searching...
          </span>
        )}
      </div>

      <div className="relative">
        {isSidebar && (
          <Globe2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        <input
          type="text"
          required
          maxLength={150}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setIsOpen(false);
          }}
          placeholder="Search any global port, city, or country..."
          className={
            isSidebar
              ? 'w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none'
              : 'w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none'
          }
        />
      </div>

      {isOpen && (isSearching || suggestions.length > 0) && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg max-h-56 overflow-y-auto z-50">
          {isSearching && suggestions.length === 0 ? (
            <div className="px-3.5 py-2.5 text-xs text-slate-500">
              Searching...
            </div>
          ) : (
            <ul className="py-1 divide-y divide-slate-100">
              {suggestions.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(item);
                    }}
                    className="w-full text-left px-3.5 py-2.5 text-xs text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc] transition-colors flex items-start gap-2"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#00a8cc] mt-0.5 flex-shrink-0" />
                    <span className="leading-snug">{item}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
