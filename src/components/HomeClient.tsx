"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Sparkles, Play, ArrowRight } from "lucide-react";
import {
  OCCASIONS,
  TEMPLATES,
  TESTIMONIALS,
  type OccasionId,
} from "@/data/templates";
import { StickerIllustration } from "./StickerIllustration";
import { useLanguage } from "@/lib/i18n";

export function HomeClient() {
  const { locale, t } = useLanguage();
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionId>("all");
  const [query, setQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((item) => {
      const matchesOccasion =
        selectedOccasion === "all" || item.occasions.includes(selectedOccasion);
      if (!matchesOccasion) return false;
      if (!q) return true;

      const haystack = [
        item.title.id,
        item.title.en,
        item.title.my,
        item.summary.id,
        item.summary.en,
        item.slug,
        ...item.occasions,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedOccasion, query]);

  return (
    <main className="flex-1">
      {/* HERO & CATALOG INTRO */}
      <section
        id="katalog"
        className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-8"
      >
        <div className="flex flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <h1 className="heading-rubik text-4xl sm:text-6xl font-black text-plum leading-[0.98]">
              {t.heroTitle}
            </h1>
            <span className="sticker-pill -rotate-3 rounded-full bg-[#9ef0c8] px-4 py-1.5 font-display text-sm sm:text-base font-extrabold text-plum">
              {t.heroCount}
            </span>
          </div>

          <p className="max-w-2xl text-base sm:text-lg text-plum/80 leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* 3 Rotated Pastel Sticker Pills */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="sticker-pill -rotate-2 rounded-full bg-[#ffd978] px-3.5 py-1 font-display text-xs sm:text-sm font-bold text-plum">
              ✨ {t.pillNoApp}
            </span>
            <span className="sticker-pill rotate-2 rounded-full bg-[#9ef0c8] px-3.5 py-1 font-display text-xs sm:text-sm font-bold text-plum">
              🔒 {t.pillPrivate}
            </span>
            <span className="sticker-pill -rotate-1 rounded-full bg-[#ffb3d6] px-3.5 py-1 font-display text-xs sm:text-sm font-bold text-plum">
              💛 {t.pillPrice}
            </span>
          </div>
        </div>

        {/* OCCASION FILTERS & SEARCH */}
        <div className="mt-9 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {OCCASIONS.map((occ) => {
                const active = selectedOccasion === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setSelectedOccasion(occ.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#ffd978] text-plum border-2 border-plum shadow-[0_3px_0_#2b1d52]"
                        : "bg-white/90 text-plum/80 border border-plum/12 hover:bg-white hover:text-plum"
                    }`}
                  >
                    {occ.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-plum/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-full border-2 border-plum/12 bg-white py-2.5 pl-11 pr-4 text-sm font-medium text-plum placeholder:text-plum/45 shadow-xs focus:border-violet-brand focus:outline-none"
            />
          </div>
        </div>

        {/* 34-TEMPLATE CATALOG GRID */}
        {filteredTemplates.length === 0 ? (
          <div className="mt-10 rounded-3xl border-2 border-dashed border-plum/15 bg-white/70 p-12 text-center">
            <p className="font-display text-lg font-bold text-plum/70">
              {t.noResults}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredTemplates.map((tpl, idx) => (
              <motion.article
                key={tpl.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.25) }}
                className="stationery-card group flex flex-col overflow-hidden rounded-[26px] p-3.5"
              >
                {/* Square Pastel Preview Thumbnail */}
                <Link
                  href={`/template/${tpl.slug}#coba`}
                  className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[20px] transition-transform duration-300 group-hover:scale-[1.015]"
                  style={{ backgroundColor: tpl.cardBg }}
                >
                  {/* Top-left ribbon badge */}
                  {tpl.badge === "best-seller" && (
                    <span className="sticker-pill absolute left-2.5 top-2.5 z-10 -rotate-3 rounded-full bg-[#5b3df5] px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wide text-white">
                      {t.bestSeller}
                    </span>
                  )}
                  {tpl.badge === "new" && (
                    <span className="sticker-pill absolute left-2.5 top-2.5 z-10 -rotate-3 rounded-full bg-[#ff5fa2] px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wide text-white">
                      {t.newBadge}
                    </span>
                  )}

                  {/* Top-right circular yellow 'try it now' sticker */}
                  <span className="sticker-pill absolute right-2.5 top-2.5 z-10 flex h-12 w-12 rotate-6 flex-col items-center justify-center rounded-full bg-[#ffd978] text-center font-display text-[10px] font-black leading-[1.05] text-plum transition-transform group-hover:rotate-12 group-hover:scale-105">
                    {t.tryItNow}
                  </span>

                  <div className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <StickerIllustration
                      slug={tpl.slug}
                      motif={tpl.motif}
                      accent={tpl.accent}
                      secondary={tpl.secondary}
                      size="md"
                    />
                  </div>
                </Link>

                {/* Card Copy */}
                <div className="mt-3.5 flex flex-1 flex-col px-1">
                  <Link href={`/template/${tpl.slug}`}>
                    <h2 className="heading-rubik text-lg font-extrabold text-plum group-hover:text-violet-brand transition-colors">
                      {tpl.title[locale]}
                    </h2>
                  </Link>
                  <p className="mt-1 text-xs font-medium text-plum/65 leading-relaxed">
                    {tpl.summary[locale]}
                  </p>

                  {/* Occasion tags */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {tpl.occasions.slice(0, 2).map((occId) => {
                      const occObj = OCCASIONS.find((o) => o.id === occId);
                      return (
                        <span
                          key={occId}
                          className="rounded-full bg-lavender px-2 py-0.5 text-[10px] font-bold text-plum/75"
                        >
                          {occObj ? occObj.label[locale] : occId}
                        </span>
                      );
                    })}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-2 flex items-center gap-2">
                    <Link
                      href={`/buat/${tpl.slug}`}
                      className="flex-1 inline-flex items-center justify-center rounded-full bg-plum px-3.5 py-2 font-display text-xs font-bold text-white transition-colors hover:bg-violet-brand"
                    >
                      {t.makeGift}
                    </Link>
                    <Link
                      href={`/template/${tpl.slug}#coba`}
                      className="inline-flex items-center justify-center rounded-full border border-plum/15 bg-lavender/60 px-3.5 py-2 font-display text-xs font-bold text-plum transition-colors hover:bg-lavender"
                    >
                      {t.demoBtn}
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="mb-8">
          <h2 className="heading-rubik text-3xl sm:text-4xl font-black text-plum">
            {t.testimonialsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-plum/70">
            {t.testimonialsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className={`stationery-card relative flex flex-col justify-between rounded-[28px] p-6 ${item.tilt}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-3 font-editorial text-7xl font-bold text-plum/6 select-none"
              >
                “
              </span>

              <div className="flex flex-col items-start gap-2">
                {item.messages.map((msg, i) => (
                  <span
                    key={i}
                    className="inline-block rounded-2xl rounded-tl-md bg-[#ede5ff] px-3.5 py-2 text-sm font-semibold text-plum"
                  >
                    {msg}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-plum/8 pt-4">
                {locale === "en" && (
                  <p className="mb-2 text-xs italic text-plum/65">
                    “{item.translationEn}”
                  </p>
                )}
                <p className="text-xs font-bold text-plum/55">
                  {t.buyerLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS ("THREE STEPS.") */}
      <section
        id="cara-kerja"
        className="mx-auto max-w-6xl px-4 sm:px-6 py-14"
      >
        <h2 className="heading-rubik text-3xl sm:text-5xl font-black text-plum">
          {t.howTitle}
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="sticker-pill -rotate-1 rounded-[28px] bg-[#ffd978] p-7 text-plum">
            <h3 className="heading-rubik text-2xl font-black">
              {t.step1Title}
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium text-plum/85 leading-relaxed">
              {t.step1Desc}
            </p>
          </div>

          <div className="sticker-pill rotate-1 rounded-[28px] bg-[#9ef0c8] p-7 text-plum">
            <h3 className="heading-rubik text-2xl font-black">
              {t.step2Title}
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium text-plum/85 leading-relaxed">
              {t.step2Desc}
            </p>
          </div>

          <div className="sticker-pill -rotate-1 rounded-[28px] bg-[#ffb3d6] p-7 text-plum">
            <h3 className="heading-rubik text-2xl font-black">
              {t.step3Title}
            </h3>
            <p className="mt-3 text-sm sm:text-base font-medium text-plum/85 leading-relaxed">
              {t.step3Desc}
            </p>
          </div>
        </div>

        {/* 46-Second Walkthrough Banner */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] items-center gap-8 rounded-[32px] border-2 border-white bg-white/90 p-6 sm:p-10 shadow-[0_14px_34px_-12px_rgba(43,29,82,0.16)]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 font-display text-xs font-extrabold text-violet-brand">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Walkthrough
            </span>
            <h3 className="heading-rubik mt-4 text-3xl sm:text-4xl font-black text-plum">
              {t.videoTitle}
            </h3>
            <p className="mt-3 max-w-lg text-sm sm:text-base text-plum/75 leading-relaxed">
              {t.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/buat/surat-bersegel"
                className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 font-display text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-violet-brand"
              >
                {t.videoCta}
              </Link>
              <Link
                href="/demo/celengan"
                className="inline-flex items-center gap-2 rounded-full border-2 border-plum/15 bg-lavender/60 px-5 py-2.5 font-display text-sm font-bold text-plum hover:bg-lavender"
              >
                <Play className="w-4 h-4 fill-plum" />
                Live Demo
              </Link>
            </div>
          </div>

          {/* Interactive Mini Phone Preview Card */}
          <Link
            href="/demo/celengan"
            className="group relative mx-auto flex h-72 w-52 flex-col items-center justify-between overflow-hidden rounded-[34px] border-[6px] border-plum bg-gradient-to-b from-[#2b1d52] to-[#1a1033] p-5 text-white shadow-2xl transition-transform hover:-translate-y-1"
          >
            <span className="h-1.5 w-14 rounded-full bg-white/20" />
            <div className="flex flex-col items-center text-center">
              <div className="scale-75 -my-4">
                <StickerIllustration
                  motif="envelope"
                  accent="#7c5cff"
                  secondary="#ffd978"
                  size="md"
                />
              </div>
              <p className="mt-2 font-editorial text-sm font-semibold text-[#ffd978]">
                Untuk Sekar
              </p>
              <p className="text-[11px] text-white/70">dari Bima · PIN 1234</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ffd978] px-3.5 py-1.5 font-display text-xs font-extrabold text-plum group-hover:scale-105 transition-transform">
              Coba buka <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
