"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  decodeGiftFromUrl,
  getGiftBySlug,
  recordGiftOpen,
  type GiftRecord,
} from "@/lib/gift-storage";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { InteractiveGiftExperience } from "./InteractiveGiftExperience";
import { GiftMascotIcon } from "./BrandLogo";

export function GiftOpenerClient({ slug }: { slug: string }) {
  const [gift, setGift] = useState<GiftRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchGift() {
      let found = await getGiftBySlug(slug);
      if (!found && typeof window !== "undefined") {
        const encoded = new URLSearchParams(window.location.search).get("d");
        if (encoded) {
          found = decodeGiftFromUrl(encoded);
        }
      }
      if (!active) return;
      setGift(found);
      setLoading(false);
      if (found) {
        recordGiftOpen(slug).catch(() => {});
      }
    }
    fetchGift();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#2b1d52] text-white">
        <GiftMascotIcon className="w-16 h-16 animate-bounce" />
        <p className="mt-4 font-display text-sm font-bold text-[#ffd978]">
          Menyiapkan kadomu...
        </p>
      </div>
    );
  }

  if (!gift) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stationery px-6 text-center">
        <GiftMascotIcon className="w-20 h-20" />
        <h1 className="heading-rubik mt-5 text-3xl font-black text-plum">
          Kado tidak ditemukan.
        </h1>
        <p className="mt-2 max-w-md text-sm text-plum/70">
          Link kado ini mungkin sudah kedaluwarsa atau dibuat secara lokal di
          perangkat lain tanpa koneksi Supabase.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-plum px-6 py-3 font-display text-sm font-bold text-white hover:bg-violet-brand"
        >
          Buat kado baru →
        </Link>
      </div>
    );
  }

  const template = getTemplateBySlug(gift.templateSlug) ?? TEMPLATES[0];

  return (
    <InteractiveGiftExperience gift={gift} template={template} fullScreen />
  );
}
