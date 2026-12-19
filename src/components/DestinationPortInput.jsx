import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Globe2, Anchor, Plane, PlusCircle } from 'lucide-react';

let cachedPorts = null;
let portsFetchPromise = null;

function loadPorts() {
  if (cachedPorts) {
    return Promise.resolve(cachedPorts);
  }
  if (!portsFetchPromise) {
    portsFetchPromise = fetch('./ports.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load ports.json');
        return res.json();
      })
      .then((data) => {
        cachedPorts = Array.isArray(data) ? data : [];
        return cachedPorts;
      })
      .catch(() => {
        portsFetchPromise = null;
        return [];
      });
  }
  return portsFetchPromise;
}

function formatPortLabel(entry) {
  return `${entry.port} (${entry.code}) — ${entry.country}`;
}

export default function DestinationPortInput({ value, onChange, variant = 'modal' }) {
  const [ports, setPorts] = useState(() => cachedPorts || []);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const skipOpenRef = useRef(false);

  useEffect(() => {
    let active = true;
    loadPorts().then((list) => {
      if (active && list.length > 0) {
        setPorts(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Close dropdown on outside click or touch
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

  const trimmedQuery = (value || '').trim();

  const matches = useMemo(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return ports
      .filter((item) => {
        const formatted = formatPortLabel(item).toLowerCase();
        return (
          item.port.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q) ||
          item.country.toLowerCase().includes(q) ||
          formatted.includes(q)
        );
      })
      .slice(0, 12);
  }, [ports, trimmedQuery]);

  const handleInputChange = (nextVal) => {
    skipOpenRef.current = false;
    onChange(nextVal);
    setIsOpen(nextVal.trim().length > 0);
  };

  const handleSelect = (selectedText) => {
    skipOpenRef.current = true;
    onChange(selectedText);
    setIsOpen(false);
  };

  const isSidebar = variant === 'sidebar';

  return (
    <div ref={containerRef} className="relative">
      <label
        className={`block font-bold text-slate-700 mb-1 ${
          isSidebar ? 'text-[11px]' : 'text-xs'
        }`}
      >
        Destination Port &amp; Country{isSidebar ? '' : ' *'}
      </label>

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
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => {
            if (!skipOpenRef.current && trimmedQuery.length > 0) {
              setIsOpen(true);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setIsOpen(false);
          }}
          placeholder="Search port name, code, or country (e.g., Jebel Ali, Mombasa, AEJEA)..."
          className={
            isSidebar
              ? 'w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none'
              : 'w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none'
          }
        />
      </div>

      {isOpen && trimmedQuery.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg max-h-56 overflow-y-auto z-50">
          {matches.length > 0 ? (
            <ul className="py-1 divide-y divide-slate-100">
              {matches.map((item) => {
                const label = formatPortLabel(item);
                const isAirport = item.port.toLowerCase().includes('airport');
                return (
                  <li key={`${item.code}-${item.port}`}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(label);
                      }}
                      className="w-full text-left px-3.5 py-2.5 text-xs text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc] transition-colors flex items-start gap-2"
                    >
                      {isAirport ? (
                        <Plane className="w-3.5 h-3.5 text-[#00a8cc] mt-0.5 flex-shrink-0" />
                      ) : (
                        <Anchor className="w-3.5 h-3.5 text-[#00a8cc] mt-0.5 flex-shrink-0" />
                      )}
                      <span className="leading-snug">{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-1">
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(trimmedQuery);
                }}
                className="w-full text-left px-3.5 py-2.5 text-xs text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc] transition-colors flex items-center gap-2 font-medium"
              >
                <PlusCircle className="w-3.5 h-3.5 text-[#00a8cc] flex-shrink-0" />
                <span>Use &ldquo;{trimmedQuery}&rdquo; as custom port</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
