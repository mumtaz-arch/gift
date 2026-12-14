"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function TopBanner() {
  const { t } = useLanguage();

  return (
    <div className="w-full px-3 sm:px-6 pt-3">
      <Link
        href="/template/rekap-kita"
        className="group relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border-2 border-white bg-gradient-to-r from-[#4b2fd6] via-[#5b3df5] to-[#7456ff] px-4 py-2.5 text-white shadow-[0_8px_22px_-8px_rgba(75,47,214,0.55)] transition-transform hover:-translate-y-0.5"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Mini #1 Year in Review sticker */}
          <span className="hidden sm:inline-flex h-9 w-9 shrink-0 -rotate-6 items-center justify-center rounded-xl border-2 border-white bg-[#2b1d52] font-display text-xs font-black text-[#ffd978] shadow-sm">
            #1
          </span>
          <div className="min-w-0 text-xs sm:text-sm leading-snug">
            <span className="font-display font-bold text-[#ffd978] mr-2">
              {t.bannerTag}
            </span>
            <span className="text-white/95">
              {t.bannerTitle}{" "}
              <strong className="font-bold text-white underline decoration-[#ffd978] decoration-2 underline-offset-2 group-hover:text-[#ffd978] transition-colors">
                {t.bannerText}
              </strong>
            </span>
          </div>
        </div>

        {/* Tilted yellow countdown sticker overlapping top-right */}
        <span className="sticker-pill shrink-0 rotate-3 rounded-full bg-[#ffd978] px-3 py-1 font-display text-[11px] sm:text-xs font-extrabold text-plum whitespace-nowrap">
          {t.bannerCountdown}
        </span>
      </Link>
    </div>
  );
}
