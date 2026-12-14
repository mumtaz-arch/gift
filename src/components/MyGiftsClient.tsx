"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, ExternalLink, Eye, QrCode } from "lucide-react";
import { HeartQrCode } from "./HeartQrCode";
import { getLocalGifts, type GiftRecord } from "@/lib/gift-storage";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { StickerIllustration } from "./StickerIllustration";
import { useLanguage } from "@/lib/i18n";

export function MyGiftsClient() {
  const { locale, t } = useLanguage();
  const [gifts, setGifts] = useState<GiftRecord[]>([]);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [qrSlug, setQrSlug] = useState<string | null>(null);

  useEffect(() => {
    setGifts(getLocalGifts());
  }, []);

  const handleCopy = (slug: string) => {
    const url = `${window.location.origin}/kado/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 1600);
  };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="heading-rubik text-4xl sm:text-5xl font-black text-plum">
          {t.myGiftsTitle}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-plum/75">
          {t.myGiftsSubtitle}
        </p>
      </div>

      {gifts.length === 0 ? (
        <div className="rounded-[32px] border-2 border-dashed border-plum/15 bg-white/80 p-12 text-center">
          <p className="font-display text-lg font-bold text-plum/75">
            {t.myGiftsEmpty}
          </p>
          <Link
            href="/#katalog"
            className="mt-5 inline-flex items-center rounded-full bg-plum px-6 py-3 font-display text-sm font-bold text-white hover:bg-violet-brand"
          >
            {t.navCta} →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gifts.map((gift) => {
            const tpl = getTemplateBySlug(gift.templateSlug) ?? TEMPLATES[0];
            const shareUrl =
              typeof window !== "undefined"
                ? `${window.location.origin}/kado/${gift.slug}`
                : `/kado/${gift.slug}`;

            return (
              <div
                key={gift.id}
                className="stationery-card flex flex-col gap-4 rounded-[28px] p-5"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl"
                    style={{ backgroundColor: tpl.cardBg }}
                  >
                    <StickerIllustration
                      slug={tpl.slug}
                      motif={tpl.motif}
                      accent={tpl.accent}
                      secondary={tpl.secondary}
                      size="sm"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-lavender px-2.5 py-0.5 text-[10px] font-bold text-violet-brand">
                      {tpl.title[locale]}
                    </span>
                    <h2 className="heading-rubik mt-1 truncate text-xl font-black text-plum">
                      Untuk {gift.recipientName}
                    </h2>
                    <p className="text-xs text-plum/65">
                      dari {gift.senderName} ·{" "}
                      <span className="inline-flex items-center gap-1 font-bold text-plum">
                        <Eye className="w-3 h-3" /> {gift.openCount || 0}x{" "}
                        {t.openedTimes}
                      </span>
                    </p>
                  </div>
                </div>

                {qrSlug === gift.slug && (
                  <div className="flex justify-center rounded-2xl bg-[#fff5fa] p-3">
                    <HeartQrCode
                      url={shareUrl}
                      recipientName={gift.recipientName}
                      senderName={gift.senderName}
                      size={132}
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href={`/kado/${gift.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 font-display text-xs font-bold text-white hover:bg-violet-brand"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t.openGift}
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleCopy(gift.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-lavender/60 px-4 py-2 font-display text-xs font-bold text-plum hover:bg-lavender cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedSlug === gift.slug ? t.copied : t.copyLink}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setQrSlug(qrSlug === gift.slug ? null : gift.slug)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-white px-3.5 py-2 font-display text-xs font-bold text-plum hover:bg-lavender/40 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    QR
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
