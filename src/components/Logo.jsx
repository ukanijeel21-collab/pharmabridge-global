import React from 'react';

export default function Logo({ size = 'default', variant = 'dark', showTagline = true, className = '' }) {
  // size options: 'small', 'default', 'large'
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const iconSize = isLarge ? 50 : isSmall ? 32 : 36;
  const brandSize = isLarge
    ? 'text-xl sm:text-3xl'
    : isSmall
    ? 'text-base sm:text-lg'
    : 'text-base sm:text-xl md:text-2xl';
  const taglineSize = isLarge
    ? 'text-[9.5px] sm:text-[11px]'
    : isSmall
    ? 'text-[7.5px] sm:text-[8px]'
    : 'text-[7.5px] sm:text-[9.5px]';

  const isLight = variant === 'light';

  return (
    <div className={`flex items-center gap-2 sm:gap-3 select-none group min-w-0 ${className}`}>
      {/* Precision Scalable Vector Emblem */}
      <div className="relative flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="pbIconCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C2E8" />
              <stop offset="100%" stopColor="#008EA6" />
            </linearGradient>
            <linearGradient id="pbOrbitSwoop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00A8CC" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#00A8CC" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <filter id="pbEmblemShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#00A8CC" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* 1. Dynamic Global Orbital Swoop / The "Bridge" */}
          <path
            d="M 8,72 C 14,84 36,92 56,88 C 76,84 89,68 91,50 C 92,36 84,24 73,24 C 62,24 58,34 62,43"
            fill="none"
            stroke="url(#pbOrbitSwoop)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* 2. Precision Rounded Medical Cross (MedsPrimeHub Style) */}
          <rect
            x="38"
            y="15"
            width="22"
            height="58"
            rx="10"
            fill="url(#pbIconCyan)"
            filter="url(#pbEmblemShadow)"
          />
          <rect
            x="20"
            y="33"
            width="58"
            height="22"
            rx="10"
            fill="url(#pbIconCyan)"
            filter="url(#pbEmblemShadow)"
          />

          {/* 3. Tilted Pharmaceutical Capsule Pill */}
          <g transform="translate(63, 60) rotate(-38)">
            {/* White Half */}
            <path
              d="M -16,-9 L 0,-9 A 9,9 0 0,1 0,9 L -16,9 A 9,9 0 0,1 -16,-9 Z"
              fill={isLight ? '#FFFFFF' : '#FFFFFF'}
              stroke="#008EA6"
              strokeWidth="2.5"
            />
            {/* Cyan Half */}
            <path
              d="M 0,-9 L 16,-9 A 9,9 0 0,1 16,9 L 0,9 Z"
              fill="url(#pbIconCyan)"
              stroke="#008EA6"
              strokeWidth="2.5"
            />
            {/* Pill Dividing Line */}
            <line x1="0" y1="-9" x2="0" y2="9" stroke="#007A8F" strokeWidth="2" />
          </g>

          {/* 4. Global Satellites / Orbit Dots */}
          <circle cx="88" cy="20" r="4.2" fill="#00A8CC" />
          <circle cx="95" cy="35" r="2.8" fill="#38BDF8" />
          <circle cx="80" cy="10" r="2.2" fill="#0284C7" />
        </svg>
      </div>

      {/* Typography: PharmaBridge (Cyan) + Global (Navy/White) */}
      <div className="flex flex-col">
        <div className={`font-black tracking-tight leading-none ${brandSize}`}>
          <span className="text-[#00a8cc]">PharmaBridge</span>
          <span className={`ml-1 ${isLight ? 'text-white' : 'text-slate-900'}`}>Global</span>
        </div>
        {showTagline && (
          <span
            className={`font-bold tracking-[0.08em] sm:tracking-[0.16em] uppercase mt-0.5 sm:mt-1 leading-none truncate ${taglineSize} ${
              isLight ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Pharmaceutical &amp; Medical Supplies
          </span>
        )}
      </div>
    </div>
  );
}
