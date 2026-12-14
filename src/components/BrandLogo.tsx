"use client";

import React from "react";
import type { WrapStyle } from "@/lib/gift-storage";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

const WRAP_PALETTES: Record<
  string,
  { body: string; lid: string; ribbon: string; bow: string; dot: string }
> = {
  purple: {
    body: "#7f63f4",
    lid: "#9378ff",
    ribbon: "#ffd978",
    bow: "#ffd978",
    dot: "#b4a0ff",
  },
  lavender: {
    body: "#7f63f4",
    lid: "#9378ff",
    ribbon: "#ffd978",
    bow: "#ffd978",
    dot: "#b4a0ff",
  },
  auto: {
    body: "#8b2242",
    lid: "#a62b50",
    ribbon: "#f4d793",
    bow: "#fce6ad",
    dot: "#d96b88",
  },
  burgundy: {
    body: "#8b2242",
    lid: "#a62b50",
    ribbon: "#f4d793",
    bow: "#fce6ad",
    dot: "#d96b88",
  },
  sunny: {
    body: "#f7c948",
    lid: "#ffd764",
    ribbon: "#6c4cf5",
    bow: "#6c4cf5",
    dot: "#ffe99e",
  },
  mint: {
    body: "#4cd195",
    lid: "#63dfa7",
    ribbon: "#ff8ec4",
    bow: "#ff8ec4",
    dot: "#9af0c7",
  },
  rose: {
    body: "#ff72a6",
    lid: "#ff8ab5",
    ribbon: "#ffffff",
    bow: "#ffffff",
    dot: "#ffb5d1",
  },
  red: {
    body: "#df483d",
    lid: "#f05c51",
    ribbon: "#ffd978",
    bow: "#ffd978",
    dot: "#f7958d",
  },
  midnight: {
    body: "#2c3d73",
    lid: "#3b4f8c",
    ribbon: "#f6b8cf",
    bow: "#f6b8cf",
    dot: "#6d80b8",
  },
  kraft: {
    body: "#b38754",
    lid: "#c69964",
    ribbon: "#d94336",
    bow: "#d94336",
    dot: "#dfc097",
  },
};

export function GiftMascotIcon({
  className = "w-8 h-8",
  variant = "purple",
}: {
  className?: string;
  variant?: "purple" | "burgundy" | WrapStyle;
}) {
  const p = WRAP_PALETTES[variant] ?? WRAP_PALETTES.purple;

  return (
    <svg
      viewBox="0 0 80 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp thick white die-cut sticker outline */}
      <g transform="rotate(-7 40 24)">
        <rect x="8" y="13" width="64" height="19" rx="8" fill="#ffffff" />
        <ellipse cx="33" cy="11" rx="9" ry="7" fill="#ffffff" />
        <ellipse cx="47" cy="11" rx="9" ry="7" fill="#ffffff" />
      </g>
      <rect x="11" y="29" width="58" height="44" rx="12" fill="#ffffff" />

      {/* Box Body */}
      <rect x="15" y="33" width="50" height="36" rx="8" fill={p.body} />

      {/* Polka-dot Wrapping Paper Pattern */}
      <circle cx="22" cy="44" r="2.1" fill={p.dot} opacity="0.7" />
      <circle cx="29" cy="52" r="2.1" fill={p.dot} opacity="0.7" />
      <circle cx="22" cy="61" r="2.1" fill={p.dot} opacity="0.7" />
      <circle cx="58" cy="44" r="2.1" fill={p.dot} opacity="0.7" />
      <circle cx="51" cy="52" r="2.1" fill={p.dot} opacity="0.7" />
      <circle cx="58" cy="61" r="2.1" fill={p.dot} opacity="0.7" />

      {/* Vertical Ribbon */}
      <rect x="35" y="33" width="10" height="36" fill={p.ribbon} />

      {/* Dark Peeking Gap under Lid */}
      <rect x="17" y="31" width="46" height="9" rx="3" fill="#18122b" />

      {/* Cute Peeking Eyes */}
      <circle cx="27" cy="36" r="4.3" fill="#ffffff" />
      <circle cx="37" cy="36" r="4.3" fill="#ffffff" />
      <circle cx="28.3" cy="35.6" r="2.1" fill="#18122b" />
      <circle cx="38.3" cy="35.6" r="2.1" fill="#18122b" />

      {/* Slightly Lifted Tilted Lid + Bow */}
      <g transform="rotate(-7 40 24)">
        <rect x="12" y="17" width="56" height="12" rx="4.5" fill={p.lid} />
        <rect x="35" y="17" width="10" height="12" fill={p.ribbon} />
        <path
          d="M40 17C33 17 27 11 29.5 7.5C32 4 38.5 10 40 17Z"
          fill={p.bow}
        />
        <path
          d="M40 17C47 17 53 11 50.5 7.5C48 4 41.5 10 40 17Z"
          fill={p.bow}
        />
      </g>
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
      <GiftMascotIcon className={iconSize} variant="purple" />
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
