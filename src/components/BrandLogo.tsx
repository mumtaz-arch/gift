"use client";

import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export function GiftMascotIcon({
  className = "w-8 h-8",
  variant = "purple",
}: {
  className?: string;
  variant?: "purple" | "burgundy";
}) {
  const bodyColor = variant === "burgundy" ? "#8b2242" : "#5b3df5";
  const lidColor = variant === "burgundy" ? "#a62b50" : "#7c5cff";
  const ribbonColor = variant === "burgundy" ? "#f4d793" : "#ffd978";
  const bowColor = variant === "burgundy" ? "#fce6ad" : "#ff5fa2";
  const dotColor = variant === "burgundy" ? "#d96b88" : "#9d85ff";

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
      <rect x="15" y="33" width="50" height="36" rx="8" fill={bodyColor} />

      {/* Subtle Polka-dot Wrapping Paper Pattern */}
      <circle cx="22" cy="44" r="2.1" fill={dotColor} opacity="0.65" />
      <circle cx="29" cy="52" r="2.1" fill={dotColor} opacity="0.65" />
      <circle cx="22" cy="61" r="2.1" fill={dotColor} opacity="0.65" />
      <circle cx="58" cy="44" r="2.1" fill={dotColor} opacity="0.65" />
      <circle cx="51" cy="52" r="2.1" fill={dotColor} opacity="0.65" />
      <circle cx="58" cy="61" r="2.1" fill={dotColor} opacity="0.65" />

      {/* Vertical Ribbon */}
      <rect x="35" y="33" width="10" height="36" fill={ribbonColor} />

      {/* Dark Peeking Gap under Lid */}
      <rect x="17" y="31" width="46" height="9" rx="3" fill="#18122b" />

      {/* Cute Peeking Eyes */}
      <circle cx="27" cy="36" r="4.3" fill="#ffffff" />
      <circle cx="37" cy="36" r="4.3" fill="#ffffff" />
      <circle cx="28.3" cy="35.6" r="2.1" fill="#18122b" />
      <circle cx="38.3" cy="35.6" r="2.1" fill="#18122b" />

      {/* Slightly Lifted Tilted Lid + Bow */}
      <g transform="rotate(-7 40 24)">
        <rect x="12" y="17" width="56" height="12" rx="4.5" fill={lidColor} />
        <rect x="35" y="17" width="10" height="12" fill={ribbonColor} />
        <path
          d="M40 17C33 17 27 11 29.5 7.5C32 4 38.5 10 40 17Z"
          fill={bowColor}
        />
        <path
          d="M40 17C47 17 53 11 50.5 7.5C48 4 41.5 10 40 17Z"
          fill={bowColor}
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
