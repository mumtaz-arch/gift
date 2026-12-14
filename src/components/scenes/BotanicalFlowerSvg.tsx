"use client";

import React from "react";

interface FlowerStemProps {
  flower: string;
  className?: string;
  horizontal?: boolean;
  trimmed?: boolean;
}

export function BotanicalFlowerSvg({
  flower,
  className = "w-14 h-20",
  horizontal = false,
  trimmed = false,
}: FlowerStemProps) {
  const key = flower.toLowerCase();

  return (
    <svg
      viewBox={horizontal ? "0 0 180 70" : "0 0 70 110"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={horizontal ? "translate(18, 68) rotate(-90)" : undefined}>
        {/* Slender green botanical stem */}
        <path
          d={trimmed ? "M35 38 C34 58 36 74 35 88" : "M35 38 C34 62 36 86 35 106"}
          stroke="#468553"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Botanical leaves */}
        <path
          d="M35 64 C24 58 17 62 19 69 C22 74 30 71 35 67 Z"
          fill="#5ca36a"
        />
        <path
          d="M35 76 C46 70 53 74 51 81 C48 86 40 83 35 79 Z"
          fill="#4a8c57"
        />

        {/* Flower Head by Species */}
        {key.includes("matahari") || key.includes("sun") ? (
          <g>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <ellipse
                key={deg}
                cx="35"
                cy="15"
                rx="4.2"
                ry="11"
                fill="#f6c438"
                stroke="#e09f1f"
                strokeWidth="0.8"
                transform={`rotate(${deg} 35 28)`}
              />
            ))}
            <circle cx="35" cy="28" r="10.5" fill="#59341d" />
            <circle cx="35" cy="28" r="7.5" fill="#704326" stroke="#8a5634" strokeWidth="1.2" strokeDasharray="2 2" />
          </g>
        ) : key.includes("lili") || key.includes("lily") ? (
          <g>
            <path d="M35 4 C26 14 24 28 35 38 C46 28 44 14 35 4 Z" fill="#fffdf7" stroke="#e4dac8" strokeWidth="1.2" />
            <path d="M12 18 C18 28 26 36 35 38 C30 26 24 18 12 18 Z" fill="#f7f1e3" stroke="#e4dac8" strokeWidth="1.2" />
            <path d="M58 18 C52 28 44 36 35 38 C40 26 46 18 58 18 Z" fill="#f7f1e3" stroke="#e4dac8" strokeWidth="1.2" />
            <line x1="35" y1="34" x2="31" y2="18" stroke="#c89e3c" strokeWidth="1.3" />
            <line x1="35" y1="34" x2="39" y2="18" stroke="#c89e3c" strokeWidth="1.3" />
            <circle cx="31" cy="17" r="2.2" fill="#e0a526" />
            <circle cx="39" cy="17" r="2.2" fill="#e0a526" />
          </g>
        ) : key.includes("tulip") ? (
          <g>
            <path d="M21 16 C18 32 25 40 35 40 C45 40 52 32 49 16 C44 21 40 16 35 11 C30 16 26 21 21 16 Z" fill="#ff74a8" />
            <path d="M26 18 C25 32 29 39 35 40 C41 39 45 32 44 18 C40 22 38 18 35 14 C32 18 30 22 26 18 Z" fill="#ff9ac0" />
          </g>
        ) : key.includes("lavender") ? (
          <g>
            {[12, 18, 24, 30, 36].map((y, i) => (
              <g key={y}>
                <ellipse cx={31 - (i % 2)} cy={y} rx="3.5" ry="4.5" fill="#9c7cf4" />
                <ellipse cx={39 + (i % 2)} cy={y + 1} rx="3.5" ry="4.5" fill="#7f5ee0" />
              </g>
            ))}
            <ellipse cx="35" cy="9" rx="3.5" ry="5" fill="#b499ff" />
          </g>
        ) : key.includes("baby") ? (
          <g>
            <path d="M35 42 L22 24 M35 42 L48 24 M35 42 L35 16" stroke="#5ca36a" strokeWidth="1.8" />
            {[
              [22, 22], [17, 28], [27, 18], [35, 14], [31, 24],
              [42, 19], [48, 24], [52, 30], [40, 29], [25, 31],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4.2"
                fill="#ffffff"
                stroke="#e8e2d5"
                strokeWidth="1"
              />
            ))}
          </g>
        ) : (
          /* Default: Layered Crimson Red Rose */
          <g>
            <circle cx="35" cy="26" r="15" fill="#b82538" />
            <circle cx="31" cy="23" r="11" fill="#d93449" />
            <circle cx="39" cy="24" r="10.5" fill="#c92a3f" />
            <circle cx="35" cy="25" r="8" fill="#ea4b5f" />
            <path
              d="M31 24 C32 20 38 20 39 24 C39 28 33 29 32 26 C32 24 36 23 36 25"
              stroke="#8c1625"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}

export function TinBucketSvg({
  flower,
  done,
}: {
  flower: string;
  done: boolean;
}) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Flower blooming out of tin bucket */}
      <div className={`-mb-5 transition-all duration-300 ${done ? "opacity-20 scale-75" : "opacity-100"}`}>
        <BotanicalFlowerSvg flower={flower} className="w-12 h-16 drop-shadow-sm" />
      </div>
      {/* Galvanized Tin Bucket */}
      <svg width="56" height="40" viewBox="0 0 56 40" fill="none" aria-hidden="true">
        <path
          d="M8 6 H48 L43 37 H13 L8 6 Z"
          fill="#c4ccd4"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <rect x="6" y="4" width="44" height="5" rx="2.5" fill="#dde3e8" />
        <line x1="11" y1="16" x2="45" y2="16" stroke="#9aa4ae" strokeWidth="1.5" />
        <line x1="12" y1="26" x2="44" y2="26" stroke="#9aa4ae" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
