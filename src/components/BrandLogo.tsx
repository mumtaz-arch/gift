"use client";

import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export function GiftMascotIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* White die-cut backing */}
      <rect x="7" y="21" width="50" height="37" rx="10" fill="#ffffff" />
      <rect x="4" y="13" width="56" height="14" rx="6" fill="#ffffff" />
      {/* Box body */}
      <rect x="10" y="24" width="44" height="31" rx="7" fill="#5b3df5" />
      {/* Ribbon vertical */}
      <rect x="27" y="24" width="10" height="31" fill="#ffd978" />
      {/* Slightly lifted lid */}
      <g transform="rotate(-6 32 18)">
        <rect x="7" y="14" width="50" height="11" rx="4.5" fill="#7c5cff" />
        <rect x="27" y="14" width="10" height="11" fill="#ffce3a" />
        {/* Cute ribbon bow loops */}
        <path
          d="M32 14C26 14 21 9 23 6C25 3 31 8 32 14Z"
          fill="#ff5fa2"
        />
        <path
          d="M32 14C38 14 43 9 41 6C39 3 33 8 32 14Z"
          fill="#ff5fa2"
        />
      </g>
      {/* Peeking eyes under the lid */}
      <circle cx="21" cy="31" r="4.2" fill="#ffffff" />
      <circle cx="43" cy="31" r="4.2" fill="#ffffff" />
      <circle cx="22.2" cy="30.5" r="2.1" fill="#1d123b" />
      <circle cx="44.2" cy="30.5" r="2.1" fill="#1d123b" />
      {/* Rosy cheeks */}
      <ellipse cx="16.5" cy="37" rx="2.8" ry="1.6" fill="#ff8ec4" opacity="0.8" />
      <ellipse cx="47.5" cy="37" rx="2.8" ry="1.6" fill="#ff8ec4" opacity="0.8" />
    </svg>
  );
}

export function BrandLogo({ size = "md", light = false }: BrandLogoProps) {
  const iconSize =
    size === "lg" ? "w-14 h-14" : size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const textSize =
    size === "lg"
      ? "text-4xl sm:text-5xl"
      : size === "sm"
      ? "text-xl"
      : "text-2xl";

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <GiftMascotIcon className={iconSize} />
      <span
        className={`heading-rubik font-black lowercase tracking-[-0.045em] ${textSize} ${
          light ? "text-white" : "text-plum"
        }`}
      >
        giftmu
      </span>
    </span>
  );
}
