"use client";

import React from "react";

const ILLUSTRATED_STICKERS: Record<string, string> = {
  "surat-bersegel": "/stickers/surat-bersegel.jpg",
  "rekap-kita": "/stickers/rekap-kita.jpg",
  "album-foto": "/stickers/album-foto.jpg",
  "bikin-buket": "/stickers/bikin-buket.jpg",
  "kue-ulang-tahun": "/stickers/kue-ulang-tahun.jpg",
  celengan: "/stickers/celengan.jpg",
};

interface StickerIllustrationProps {
  slug?: string;
  motif: string;
  accent: string;
  secondary?: string;
  size?: "sm" | "md" | "lg";
}

export function StickerIllustration({
  slug,
  motif,
  accent,
  secondary = "#ffd978",
  size = "md",
}: StickerIllustrationProps) {
  const imgSrc = slug ? ILLUSTRATED_STICKERS[slug] : undefined;

  if (imgSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={slug || motif}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const dim =
    size === "lg"
      ? "w-52 h-52 sm:w-64 sm:h-64"
      : size === "sm"
      ? "w-20 h-20"
      : "w-36 h-36 sm:w-40 sm:h-40";

  return (
    <div className={`relative flex items-center justify-center ${dim} select-none`}>
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_14px_rgba(43,29,82,0.16)]"
      >
        {/* Subtle sparkles around sticker */}
        <path
          d="M28 42L31 34L34 42L42 45L34 48L31 56L28 48L20 45L28 42Z"
          fill="#ffd978"
        />
        <path
          d="M148 128L150 122L152 128L158 130L152 132L150 138L148 132L142 130L148 128Z"
          fill="#ffffff"
        />
        <circle cx="146" cy="40" r="4.5" fill={secondary} />

        {/* Die-cut white sticker backing */}
        <g transform="rotate(-3 90 90)">
          <rect
            x="24"
            y="26"
            width="132"
            height="128"
            rx="28"
            fill="#ffffff"
          />
          <rect
            x="32"
            y="34"
            width="116"
            height="112"
            rx="22"
            fill={accent}
            fillOpacity="0.16"
          />
        </g>

        {/* Motif-specific vector art */}
        {renderMotif(motif, accent, secondary)}
      </svg>
    </div>
  );
}

function renderMotif(motif: string, accent: string, secondary: string) {
  switch (motif) {
    case "envelope":
      return (
        <g transform="rotate(-6 90 90)">
          {/* Soft paper shadow */}
          <rect x="34" y="54" width="112" height="78" rx="10" fill="#d9c09c" />
          {/* Kraft envelope body */}
          <rect x="36" y="50" width="108" height="76" rx="9" fill="#d8b080" stroke="#ffffff" strokeWidth="5" />
          {/* Envelope fold lines */}
          <path d="M40 54L90 94L140 54" stroke="#b38858" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 122L74 90M140 122L106 90" stroke="#b38858" strokeWidth="2.5" opacity="0.65" />
          {/* Rustic twine string */}
          <line x1="90" y1="50" x2="90" y2="126" stroke="#f6e7cb" strokeWidth="3" />
          <line x1="36" y1="88" x2="144" y2="88" stroke="#f6e7cb" strokeWidth="3" />
          {/* Glossy crimson wax seal */}
          <circle cx="90" cy="88" r="16" fill="#9e2a2b" stroke="#f7d7da" strokeWidth="2.5" />
          <circle cx="90" cy="88" r="11" fill="#b83236" />
          <path d="M85 86C85 83 89 83 90 86C91 83 95 83 95 86C95 90 90 93 90 93C90 93 85 90 85 86Z" fill="#ffd978" />
        </g>
      );
    case "rekap":
      return (
        <g transform="rotate(-4 90 90)">
          <rect x="34" y="48" width="46" height="84" rx="10" fill="#2d9d78" stroke="#ffffff" strokeWidth="4" transform="rotate(-8 57 90)" />
          <rect x="102" y="50" width="46" height="84" rx="10" fill="#ff8f6b" stroke="#ffffff" strokeWidth="4" transform="rotate(8 125 90)" />
          <rect x="58" y="38" width="64" height="104" rx="14" fill="#4636a8" stroke="#ffffff" strokeWidth="5" />
          <text x="90" y="96" textAnchor="middle" fill="#ffd978" fontSize="34" fontWeight="900" fontFamily="sans-serif">#1</text>
          <rect x="70" y="114" width="40" height="16" rx="4" fill="#ffb8c9" />
          <circle cx="132" cy="126" r="18" fill="#ffd978" stroke="#ffffff" strokeWidth="4" />
          <path d="M126 124C126 120 131 120 132 124C133 120 138 120 138 124C138 129 132 133 132 133C132 133 126 129 126 124Z" fill="#8b2635" />
        </g>
      );
    case "cake":
      return (
        <g>
          <rect x="46" y="92" width="88" height="44" rx="12" fill="#ff8ec4" stroke="#2b1d52" strokeWidth="4" />
          <path d="M46 106C56 116 66 100 76 108C86 116 96 100 106 108C116 116 126 100 134 106" stroke="#fff8ec" strokeWidth="8" strokeLinecap="round" />
          <rect x="72" y="64" width="10" height="28" rx="4" fill="#ffd978" stroke="#2b1d52" strokeWidth="3" />
          <rect x="98" y="64" width="10" height="28" rx="4" fill="#9ef0c8" stroke="#2b1d52" strokeWidth="3" />
          <path d="M77 48C82 54 82 61 77 63C72 61 72 54 77 48Z" fill="#ff7a2f" />
          <path d="M103 48C108 54 108 61 103 63C98 61 98 54 103 48Z" fill="#ff7a2f" />
        </g>
      );
    case "album":
      return (
        <g transform="rotate(-4 90 90)">
          <rect x="44" y="46" width="76" height="88" rx="10" fill="#ffffff" stroke="#2b1d52" strokeWidth="4" />
          <rect x="52" y="54" width="60" height="54" rx="6" fill="#9ef0c8" />
          <circle cx="72" cy="72" r="9" fill="#ffd978" />
          <path d="M54 104L74 84L92 98L102 88L112 104H54Z" fill="#5b3df5" opacity="0.7" />
          <rect x="86" y="76" width="52" height="60" rx="8" fill="#ffffff" stroke="#2b1d52" strokeWidth="3.5" transform="rotate(9 112 106)" />
          <rect x="93" y="83" width="38" height="34" rx="4" fill="#ff8ec4" transform="rotate(9 112 106)" />
        </g>
      );
    case "bouquet":
      return (
        <g>
          <path d="M68 92L90 144L112 92H68Z" fill="#f2d3a8" stroke="#2b1d52" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="72" cy="76" r="16" fill="#ff5fa2" stroke="#2b1d52" strokeWidth="3.5" />
          <circle cx="108" cy="76" r="16" fill="#ffd978" stroke="#2b1d52" strokeWidth="3.5" />
          <circle cx="90" cy="60" r="18" fill="#b497ff" stroke="#2b1d52" strokeWidth="3.5" />
          <circle cx="90" cy="60" r="6" fill="#ffd978" />
          <circle cx="72" cy="76" r="5" fill="#fff8ec" />
          <circle cx="108" cy="76" r="5" fill="#ff5fa2" />
          <rect x="78" y="112" width="24" height="8" rx="4" fill="#ff5fa2" />
        </g>
      );
    case "piggy":
      return (
        <g>
          <ellipse cx="90" cy="96" rx="44" ry="34" fill="#ff9ec7" stroke="#2b1d52" strokeWidth="4" />
          <ellipse cx="132" cy="96" rx="10" ry="13" fill="#ff7ab5" stroke="#2b1d52" strokeWidth="3.5" />
          <circle cx="130" cy="93" r="2" fill="#2b1d52" />
          <circle cx="135" cy="93" r="2" fill="#2b1d52" />
          <circle cx="108" cy="86" r="4" fill="#2b1d52" />
          <rect x="74" y="68" width="24" height="6" rx="3" fill="#2b1d52" />
          <circle cx="86" cy="52" r="12" fill="#ffd978" stroke="#2b1d52" strokeWidth="3.5" />
          <text x="86" y="56" textAnchor="middle" fill="#2b1d52" fontSize="12" fontWeight="900">Rp</text>
        </g>
      );
    case "receipt":
      return (
        <g transform="rotate(3 90 90)">
          <path d="M56 38H124V138L114 132L104 138L94 132L84 138L74 132L64 138L56 132V38Z" fill="#fffdf7" stroke="#2b1d52" strokeWidth="4" strokeLinejoin="round" />
          <rect x="68" y="52" width="44" height="8" rx="3" fill="#2b1d52" />
          <rect x="68" y="70" width="32" height="5" rx="2.5" fill={accent} />
          <rect x="68" y="82" width="44" height="5" rx="2.5" fill="#2b1d52" opacity="0.35" />
          <rect x="68" y="94" width="38" height="5" rx="2.5" fill="#2b1d52" opacity="0.35" />
          <path d="M84 112C84 108 89 108 90 112C91 108 96 108 96 112C96 117 90 121 90 121C90 121 84 117 84 112Z" fill="#ff5fa2" />
        </g>
      );
    case "radio":
      return (
        <g>
          <line x1="60" y1="64" x2="112" y2="42" stroke="#2b1d52" strokeWidth="4" strokeLinecap="round" />
          <rect x="40" y="64" width="100" height="66" rx="14" fill="#6b4fd8" stroke="#2b1d52" strokeWidth="4" />
          <rect x="52" y="76" width="52" height="22" rx="6" fill="#ffd978" stroke="#2b1d52" strokeWidth="3" />
          <line x1="74" y1="76" x2="74" y2="98" stroke="#ff5fa2" strokeWidth="3" />
          <circle cx="122" cy="87" r="10" fill="#9ef0c8" stroke="#2b1d52" strokeWidth="3" />
          <circle cx="66" cy="112" r="8" fill="#2b1d52" opacity="0.4" />
          <circle cx="92" cy="112" r="8" fill="#2b1d52" opacity="0.4" />
        </g>
      );
    case "lamp":
      return (
        <g>
          <circle cx="90" cy="84" r="34" fill="#ffd978" opacity="0.45" />
          <path d="M62 96L74 52H106L118 96H62Z" fill="#ffb547" stroke="#2b1d52" strokeWidth="4" strokeLinejoin="round" />
          <rect x="85" y="96" width="10" height="28" fill="#2b1d52" />
          <rect x="68" y="124" width="44" height="12" rx="6" fill="#5b3df5" stroke="#2b1d52" strokeWidth="3.5" />
        </g>
      );
    case "ticket":
      return (
        <g transform="rotate(-7 90 90)">
          <rect x="36" y="60" width="108" height="60" rx="12" fill="#ffd978" stroke="#2b1d52" strokeWidth="4" />
          <line x1="112" y1="62" x2="112" y2="118" stroke="#2b1d52" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="48" y="74" width="52" height="10" rx="4" fill="#2b1d52" />
          <rect x="48" y="92" width="38" height="7" rx="3.5" fill="#ff5fa2" />
          <circle cx="128" cy="90" r="8" fill="#5b3df5" />
        </g>
      );
    case "jar":
      return (
        <g>
          <rect x="64" y="42" width="52" height="14" rx="5" fill="#ffb547" stroke="#2b1d52" strokeWidth="3.5" />
          <rect x="52" y="56" width="76" height="84" rx="22" fill="#dff6ff" stroke="#2b1d52" strokeWidth="4" />
          <path d="M76 82L79 74L82 82L90 85L82 88L79 96L76 88L68 85L76 82Z" fill="#ffd978" />
          <path d="M102 102L104 96L106 102L112 104L106 106L104 112L102 106L96 104L102 102Z" fill="#ff5fa2" />
          <path d="M78 114L80 109L82 114L87 116L82 118L80 123L78 118L73 116L78 114Z" fill="#5b3df5" />
        </g>
      );
    case "pixel":
      return (
        <g>
          <rect x="44" y="48" width="92" height="84" rx="12" fill="#2b1d52" stroke="#ffffff" strokeWidth="4" />
          <rect x="56" y="60" width="68" height="44" rx="4" fill="#9ef0c8" />
          <rect x="74" y="74" width="10" height="10" fill="#ff5fa2" />
          <rect x="96" y="74" width="10" height="10" fill="#ff5fa2" />
          <rect x="84" y="84" width="12" height="8" fill="#2b1d52" />
          <circle cx="68" cy="118" r="6" fill="#ffd978" />
          <circle cx="112" cy="118" r="6" fill="#ff5fa2" />
        </g>
      );
    case "lock":
      return (
        <g>
          <path d="M68 84V66C68 53 78 44 90 44C102 44 112 53 112 66V84" stroke="#2b1d52" strokeWidth="8" strokeLinecap="round" />
          <rect x="52" y="80" width="76" height="58" rx="16" fill="#ff5fa2" stroke="#2b1d52" strokeWidth="4" />
          <circle cx="90" cy="105" r="8" fill="#ffd978" />
          <rect x="87" y="110" width="6" height="12" rx="3" fill="#ffd978" />
        </g>
      );
    case "lantern":
      return (
        <g>
          <line x1="90" y1="36" x2="90" y2="52" stroke="#2b1d52" strokeWidth="4" />
          <path d="M64 78L76 52H104L116 78L104 126H76L64 78Z" fill="#ffd978" stroke="#2b1d52" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="90" cy="88" r="12" fill="#ff7a2f" />
          <rect x="72" y="126" width="36" height="10" rx="5" fill="#2b1d52" />
        </g>
      );
    default:
      return (
        <g transform="rotate(-2 90 90)">
          <rect x="46" y="54" width="88" height="72" rx="18" fill={accent} stroke="#2b1d52" strokeWidth="4" />
          <rect x="82" y="54" width="16" height="72" fill={secondary} />
          <rect x="46" y="82" width="88" height="16" fill={secondary} />
          <circle cx="90" cy="54" r="10" fill="#ff5fa2" stroke="#2b1d52" strokeWidth="3.5" />
        </g>
      );
  }
}
