import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Globe2, Anchor, Warehouse, PlusCircle } from 'lucide-react';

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
        const list = Array.isArray(data) ? data : [];
        cachedPorts = list.filter(
          (item) => item.type === 'Seaport' || item.type === 'Dry Port'
        );
        return cachedPorts;
      })
      .catch(() => {
        portsFetchPromise = null;
        return [];
      });
  }
  return portsFetchPromise;
}

function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCode(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[\s-]+/g, '')
    .trim();
}

function formatPortLabel(entry) {
  return entry.code
    ? `${entry.port} (${entry.code}) — ${entry.country}`
    : `${entry.port} — ${entry.country}`;
}

/**
 * Lightweight Levenshtein edit distance with early cutoff.
 */
function editDistance(a, b, maxDist = 2) {
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  let prev = new Array(lenB + 1);
  let curr = new Array(lenB + 1);
  for (let j = 0; j <= lenB; j++) prev[j] = j;

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let minRow = curr[0];
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < minRow) minRow = curr[j];
    }
    if (minRow > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lenB];
}

function scorePortMatch(entry, q, qCode) {
  const port = normalize(entry.port);
  const code = normalizeCode(entry.code);
  const country = normalize(entry.country);
  const full = normalize(formatPortLabel(entry));

  // 1. Exact code / port / country
  if (code && qCode && code === qCode) return 100;
  if (port === q || country === q || full === q) return 95;

  // 2. Code starts-with (space & hyphen ignored)
  if (code && qCode && code.startsWith(qCode)) return 88;

  // 3. Name / country starts-with
  if (port.startsWith(q)) return 85;
  if (country.startsWith(q)) return 80;

  const targetWords = `${port} ${country}`.split(/[\s\-/(),]+/).filter(Boolean);
  if (targetWords.some((w) => w.startsWith(q))) return 75;

  // 4. Substring matches
  if (port.includes(q)) return 65;
  if (code && qCode && code.includes(qCode)) return 62;
  if (country.includes(q)) return 58;
  if (full.includes(q)) return 55;

  // 5. Multi-word & fuzzy/typo-tolerant matching
  const qWords = q.split(/\s+/).filter(Boolean);
  if (qWords.length > 0 && q.length >= 3) {
    let allWordsMatched = true;
    let totalDist = 0;

    for (const qw of qWords) {
      if (qw.length < 2) continue;
      const maxAllowed = qw.length >= 6 ? 2 : 1;
      let bestWordDist = maxAllowed + 1;

      for (const tw of targetWords) {
        if (tw.includes(qw)) {
          bestWordDist = 0;
          break;
        }
        const d = editDistance(qw, tw, maxAllowed);
        if (d < bestWordDist) bestWordDist = d;
      }

      if (bestWordDist > maxAllowed) {
        allWordsMatched = false;
        break;
      }
      totalDist += bestWordDist;
    }

    if (allWordsMatched) {
      return 45 - totalDist * 5;
    }

    const portDist = editDistance(q, port, 2);
    if (portDist <= 2) {
      return 40 - portDist * 5;
    }
  }

  return 0;
}

const TYPE_STYLES = {
  Seaport: 'bg-sky-50 text-sky-700 border-sky-200',
  'Dry Port': 'bg-amber-50 text-amber-700 border-amber-200'
};

function PortTypeIcon({ type }) {
  if (type === 'Dry Port') {
    return <Warehouse className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />;
  }
  return <Anchor className="w-3.5 h-3.5 text-[#00a8cc] mt-0.5 flex-shrink-0" />;
}

export default function DestinationPortInput({ value, onChange, variant = 'modal' }) {
  const [ports, setPorts] = useState(() => cachedPorts || []);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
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

  const rawTrimmed = (value || '').trim();
  const normalizedQuery = normalize(value);
  const normalizedQueryCode = normalizeCode(value);

  const exactCodeEntry = useMemo(() => {
    if (!normalizedQueryCode || normalizedQueryCode.length < 4) return null;
    return ports.find((p) => p.code && normalizeCode(p.code) === normalizedQueryCode) || null;
  }, [ports, normalizedQueryCode]);

  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    const scored = [];
    for (const item of ports) {
      const score = scorePortMatch(item, normalizedQuery, normalizedQueryCode);
      if (score > 0) {
        scored.push({ item, score });
      }
    }
    scored.sort((a, b) => b.score - a.score || a.item.port.localeCompare(b.item.port));
    return scored.slice(0, 10).map((s) => s.item);
  }, [ports, normalizedQuery, normalizedQueryCode]);

  useEffect(() => {
    setActiveIndex(matches.length > 0 ? 0 : -1);
  }, [matches]);

  const handleInputChange = (nextVal) => {
    skipOpenRef.current = false;
    onChange(nextVal);
    setIsOpen(normalize(nextVal).length > 0);
  };

  const handleSelect = (selectedText) => {
    skipOpenRef.current = true;
    onChange(selectedText);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleBlur = () => {
    if (exactCodeEntry && normalize(value) !== normalize(formatPortLabel(exactCodeEntry))) {
      handleSelect(formatPortLabel(exactCodeEntry));
    }
  };

  const hasExactMatch = matches.some(
    (m) => normalize(formatPortLabel(m)) === normalizedQuery
  );

  const showCustomFallback = normalizedQuery.length > 0 && !hasExactMatch;
  const totalOptions = matches.length + (showCustomFallback ? 1 : 0);

  const handleKeyDown = (e) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp') && normalizedQuery.length > 0) {
      setIsOpen(true);
      return;
    }

    if (e.key === 'Enter' && exactCodeEntry) {
      e.preventDefault();
      handleSelect(formatPortLabel(exactCodeEntry));
      return;
    }

    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, totalOptions));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? totalOptions - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && activeIndex < totalOptions) {
      e.preventDefault();
      if (activeIndex < matches.length) {
        handleSelect(formatPortLabel(matches[activeIndex]));
      } else if (showCustomFallback) {
        handleSelect(rawTrimmed);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const isSidebar = variant === 'sidebar';

  return (
    <div ref={containerRef} className="relative">
      <label
        className={`block font-bold text-slate-700 mb-1 ${
          isSidebar ? 'text-[11px]' : 'text-xs'
        }`}
      >
        Destination Seaport &amp; Country{isSidebar ? '' : ' *'}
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
            if (!skipOpenRef.current && normalizedQuery.length > 0) {
              setIsOpen(true);
            }
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="Search port name or UN/LOCODE (e.g., Jebel Ali, AEJEA, Mombasa, KEMBA)..."
          className={
            isSidebar
              ? 'w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none'
              : 'w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none'
          }
        />
      </div>

      {isOpen && normalizedQuery.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg max-h-64 overflow-y-auto z-50">
          <ul className="py-1 divide-y divide-slate-100">
            {matches.map((item, idx) => {
              const label = formatPortLabel(item);
              const portType = item.type === 'Dry Port' ? 'Dry Port' : 'Seaport';
              const badgeClass = TYPE_STYLES[portType];
              const isActive = idx === activeIndex;

              return (
                <li key={`${item.code}-${item.port}-${portType}`}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(label);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-xs transition-colors flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-sky-50 text-[#00a8cc]'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]'
                    }`}
                  >
                    <span className="flex items-start gap-2 min-w-0">
                      <PortTypeIcon type={portType} />
                      <span className="leading-snug truncate">{label}</span>
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border flex-shrink-0 ${badgeClass}`}
                    >
                      {portType}
                    </span>
                  </button>
                </li>
              );
            })}

            {showCustomFallback && (
              <li>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(rawTrimmed);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 text-xs transition-colors flex items-center gap-2 font-medium ${
                    activeIndex === matches.length
                      ? 'bg-sky-50 text-[#00a8cc]'
                      : 'text-slate-600 hover:bg-sky-50 hover:text-[#00a8cc]'
                  }`}
                >
                  <PlusCircle className="w-3.5 h-3.5 text-[#00a8cc] flex-shrink-0" />
                  <span>Use &ldquo;{rawTrimmed}&rdquo; as custom port</span>
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
