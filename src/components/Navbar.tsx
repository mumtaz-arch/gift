"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useLanguage, type Locale } from "@/lib/i18n";

interface NavbarProps {
  showBackLink?: boolean;
}

const LOCALE_OPTIONS: { code: Locale; label: string; flag: string }[] = [
  { code: "id", label: "ID", flag: "🇮🇩" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "my", label: "MY", flag: "🇲🇾" },
];

export function Navbar({ showBackLink = false }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current =
    LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#f3ecff]/85 border-b border-plum/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-5 sm:gap-7">
          <Link href="/" className="focus:outline-none">
            <BrandLogo size="md" />
          </Link>

          {showBackLink ? (
            <Link
              href="/#katalog"
              className="text-sm font-semibold text-plum/75 hover:text-plum transition-colors"
            >
              {t.backToTemplates}
            </Link>
          ) : (
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-plum/80">
              <Link
                href="/#katalog"
                className="hover:text-violet-brand transition-colors"
              >
                {t.navTemplates}
              </Link>
              <Link
                href="/#cara-kerja"
                className="hover:text-violet-brand transition-colors"
              >
                {t.navHowItWorks}
              </Link>
              <Link
                href="/kado-saya"
                className="hover:text-violet-brand transition-colors"
              >
                {t.navMyGifts}
              </Link>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-white/90 px-3 py-1.5 text-xs sm:text-sm font-bold text-plum shadow-xs hover:bg-white transition-colors cursor-pointer"
              aria-label="Switch language"
            >
              <span>{current.flag}</span>
              <span>{current.label}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-28 overflow-hidden rounded-2xl border border-plum/10 bg-white p-1.5 shadow-xl">
                {LOCALE_OPTIONS.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLocale(item.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      item.code === locale
                        ? "bg-lavender text-violet-brand"
                        : "text-plum hover:bg-lavender/50"
                    }`}
                  >
                    <span>{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/#katalog"
            className="inline-flex items-center justify-center rounded-full bg-plum px-4 sm:px-5 py-2 font-display text-xs sm:text-sm font-bold text-white shadow-[0_6px_16px_-4px_rgba(43,29,82,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-plum-deep active:translate-y-0"
          >
            {t.navCta}
          </Link>
        </div>
      </div>
    </header>
  );
}
