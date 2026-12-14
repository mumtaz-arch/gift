"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import { TEMPLATES, type GiftTemplate } from "@/data/templates";
import { StickerIllustration } from "./StickerIllustration";
import { InteractiveGiftExperience } from "./InteractiveGiftExperience";
import { createDefaultDraft } from "@/lib/gift-storage";
import { useLanguage } from "@/lib/i18n";

const STEP_PILL_STYLES = [
  "bg-[#ffd978] -rotate-2",
  "bg-[#9ef0c8] rotate-1",
  "bg-[#ffb3d6] -rotate-1",
];

export function TemplateDetailClient({ template }: { template: GiftTemplate }) {
  const { locale, t } = useLanguage();

  const demoGift = useMemo(
    () => createDefaultDraft(template.slug, template.title[locale]),
    [template.slug, template.title, locale]
  );

  const related = useMemo(() => {
    return TEMPLATES.filter(
      (item) =>
        item.slug !== template.slug &&
        item.occasions.some((occ) => template.occasions.includes(occ))
    ).slice(0, 4);
  }, [template]);

  return (
    <main className="flex-1">
      {/* HERO TWO-COLUMN SECTION (Matches screenshot) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-8 lg:gap-12">
          {/* Left Square Pastel Sticker Showcase */}
          <div
            className="relative flex aspect-square w-full max-w-md mx-auto lg:max-w-none items-center justify-center overflow-hidden rounded-[36px] border-2 border-white shadow-[0_18px_40px_-14px_rgba(43,29,82,0.18)]"
            style={{ backgroundColor: template.cardBg }}
          >
            {template.badge === "best-seller" && (
              <span className="sticker-pill absolute left-5 top-5 z-10 -rotate-3 rounded-full bg-[#5b3df5] px-3.5 py-1 font-display text-xs font-extrabold uppercase text-white">
                {t.bestSeller}
              </span>
            )}
            {template.badge === "new" && (
              <span className="sticker-pill absolute left-5 top-5 z-10 -rotate-3 rounded-full bg-[#ff5fa2] px-3.5 py-1 font-display text-xs font-extrabold uppercase text-white">
                {t.newBadge}
              </span>
            )}

            <StickerIllustration
              slug={template.slug}
              motif={template.motif}
              accent={template.accent}
              secondary={template.secondary}
              size="lg"
            />
          </div>

          {/* Right Info & HOW IT PLAYS */}
          <div>
            <h1 className="heading-rubik text-4xl sm:text-5xl font-black text-plum leading-[1.02]">
              {template.title[locale]}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-plum/80 leading-relaxed">
              {template.description[locale]}
            </p>

            {/* HOW IT PLAYS Colored Pills */}
            <div className="mt-7">
              <p className="font-display text-xs font-extrabold uppercase tracking-wider text-plum/55">
                {t.howItPlays}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {template.howItPlays[locale].map((step, idx) => (
                  <span
                    key={step}
                    className={`sticker-pill rounded-full px-4 py-1.5 font-display text-xs sm:text-sm font-extrabold text-plum ${STEP_PILL_STYLES[idx]}`}
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/buat/${template.slug}`}
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3.5 font-display text-sm sm:text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(43,29,82,0.5)] transition-transform hover:-translate-y-0.5 hover:bg-violet-brand"
              >
                {t.useTemplate}
              </Link>
              <a
                href="#coba"
                className="inline-flex items-center gap-2 rounded-full border-2 border-plum/15 bg-white px-5 py-3 font-display text-sm sm:text-base font-bold text-plum hover:bg-lavender/60 transition-colors"
              >
                <Play className="w-4 h-4 fill-plum" />
                {t.tryDemo}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EMBEDDED LIVE DEMO (#coba) */}
      <section
        id="coba"
        className="mx-auto max-w-6xl px-4 sm:px-6 py-12"
      >
        <div className="rounded-[36px] border-2 border-white bg-white/85 p-6 sm:p-10 shadow-[0_18px_40px_-16px_rgba(43,29,82,0.16)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="sticker-pill inline-block -rotate-2 rounded-full bg-[#ffd978] px-3.5 py-1 font-display text-xs font-extrabold text-plum">
                {t.demoCodeLabel}
              </span>
              <h2 className="heading-rubik mt-3 text-2xl sm:text-3xl font-black text-plum">
                {t.tryDemo} — {template.title[locale]}
              </h2>
            </div>

            <Link
              href={`/demo/${template.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-lavender/60 px-4 py-2 font-display text-xs font-bold text-plum hover:bg-lavender transition-colors"
            >
              Fullscreen demo <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mx-auto max-w-sm">
            <InteractiveGiftExperience gift={demoGift} template={template} />
          </div>
        </div>
      </section>

      {/* RELATED TEMPLATES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <h2 className="heading-rubik text-2xl sm:text-3xl font-black text-plum mb-6">
          {t.relatedTitle}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/template/${item.slug}`}
              className="stationery-card group flex flex-col rounded-[24px] p-3.5"
            >
              <div
                className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-[18px]"
                style={{ backgroundColor: item.cardBg }}
              >
                <StickerIllustration
                  slug={item.slug}
                  motif={item.motif}
                  accent={item.accent}
                  secondary={item.secondary}
                  size="sm"
                />
              </div>
              <h3 className="heading-rubik mt-3 text-base font-extrabold text-plum group-hover:text-violet-brand">
                {item.title[locale]}
              </h3>
              <p className="mt-1 text-xs text-plum/65">{item.summary[locale]}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
