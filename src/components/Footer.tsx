"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { useLanguage, type Locale } from "@/lib/i18n";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="mt-20 w-full bg-plum text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo size="lg" light />
            </Link>
            <p className="max-w-sm text-sm sm:text-base text-white/75 leading-relaxed">
              {t.footerTagline}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5">
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-white/85">
              <Link href="/#katalog" className="hover:text-[#ffd978] transition-colors">
                {t.navTemplates}
              </Link>
              <Link href="/#cara-kerja" className="hover:text-[#ffd978] transition-colors">
                {t.navHowItWorks}
              </Link>
              <Link
                href="/demo/celengan"
                className="hover:text-[#ffd978] transition-colors"
              >
                Demo
              </Link>
              <Link
                href="/kado-saya"
                className="hover:text-[#ffd978] transition-colors"
              >
                {t.navMyGifts}
              </Link>
              <Link
                href="/#katalog"
                className="hover:text-[#ffd978] transition-colors"
              >
                {t.footerTerms}
              </Link>
              <Link
                href="/#katalog"
                className="hover:text-[#ffd978] transition-colors"
              >
                {t.footerPrivacy}
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              {(["id", "en", "my"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase transition-colors cursor-pointer ${
                    locale === code
                      ? "bg-[#ffd978] text-plum"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} giftmu. Built with Next.js, Framer Motion & Supabase.</p>
          <p>Digital stationery · Sticker-book experience</p>
        </div>
      </div>
    </footer>
  );
}
