"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Locale = "id" | "en" | "my";

interface Dictionary {
  bannerTag: string;
  bannerTitle: string;
  bannerText: string;
  bannerCountdown: string;
  navTemplates: string;
  navHowItWorks: string;
  navMyGifts: string;
  navCta: string;
  backToTemplates: string;
  heroTitle: string;
  heroCount: string;
  heroSubtitle: string;
  pillNoApp: string;
  pillPrivate: string;
  pillPrice: string;
  searchPlaceholder: string;
  noResults: string;
  tryItNow: string;
  bestSeller: string;
  newBadge: string;
  makeGift: string;
  demoBtn: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  buyerLabel: string;
  howTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  videoTitle: string;
  videoCta: string;
  footerTagline: string;
  footerTerms: string;
  footerPrivacy: string;
  howItPlays: string;
  useTemplate: string;
  tryDemo: string;
  relatedTitle: string;
  demoCodeLabel: string;
  saved: string;
  startOver: string;
  giftLanguage: string;
  livePreview: string;
  replayFromStart: string;
  everythingFilled: string;
  publishBtn: string;
  giveMeIdea: string;
  myGiftsTitle: string;
  myGiftsSubtitle: string;
  myGiftsEmpty: string;
  openGift: string;
  copyLink: string;
  copied: string;
  openedTimes: string;
}

const DICTIONARIES: Record<Locale, Dictionary> = {
  id: {
    bannerTag: "Akhir Tahun · 31 Desember",
    bannerTitle: "Kenang lagi setahun penuh bersama lewat",
    bannerText: "Rekap Kita →",
    bannerCountdown: "17 hari lagi",
    navTemplates: "Template",
    navHowItWorks: "Cara kerja",
    navMyGifts: "Kado saya",
    navCta: "Buat kado",
    backToTemplates: "← Semua template",
    heroTitle: "Pilih kado.",
    heroCount: "34 template",
    heroSubtitle:
      "Kado digital interaktif: masukkan kenanganmu, kirim satu link privat, dan biarkan mereka membukanya pelan-pelan di HP.",
    pillNoApp: "tanpa aplikasi",
    pillPrivate: "link privat",
    pillPrice: "mulai Rp25.000",
    searchPlaceholder: "Cari: ultah, maaf, ldr, lebaran…",
    noResults: "Belum ada template yang cocok dengan pencarianmu.",
    tryItNow: "coba dulu",
    bestSeller: "🔥 TERLARIS",
    newBadge: "BARU",
    makeGift: "Buat kado →",
    demoBtn: "Demo",
    testimonialsTitle: "Dari mereka yang sudah kirim.",
    testimonialsSubtitle:
      "Dikutip apa adanya dari DM Instagram pembeli giftmu.",
    buyerLabel: "Pembeli giftmu · DM Instagram",
    howTitle: "Tiga langkah.",
    step1Title: "1. Pilih template",
    step1Desc:
      "Pilih dari 34 kado interaktif sesuai momennya — ulang tahun, anniversary, minta maaf, sampai kado grup.",
    step2Title: "2. Isi kenangan",
    step2Desc:
      "Tulis pesan, unggah foto, pilih musik latar, bungkus kado, dan pasang kunci rahasia (PIN, tanggal, atau tebakan).",
    step3Title: "3. Kirim link-nya",
    step3Desc:
      "Bagikan satu link privat atau QR code. Kamu juga bisa tahu kapan kadomu sudah dibuka oleh penerima.",
    videoTitle: "Lihat caranya, dalam 46 detik.",
    videoCta: "Mulai buat kado →",
    footerTagline: "Kado digital interaktif, dibuka pelan-pelan.",
    footerTerms: "Syarat & Ketentuan",
    footerPrivacy: "Privasi",
    howItPlays: "CARA MAINNYA",
    useTemplate: "Pakai template ini →",
    tryDemo: "Coba demo",
    relatedTitle: "Untuk momen yang sama.",
    demoCodeLabel: "kode demo: 1234",
    saved: "Tersimpan",
    startOver: "Ulangi",
    giftLanguage: "Bahasa kado",
    livePreview: "Preview langsung",
    replayFromStart: "Putar dari awal",
    everythingFilled: "Semua bagian sudah terisi.",
    publishBtn: "Terbitkan kado",
    giveMeIdea: "Beri saya ide",
    myGiftsTitle: "Kado saya.",
    myGiftsSubtitle:
      "Daftar kado yang sudah kamu buat dari browser ini. Tanpa perlu login.",
    myGiftsEmpty: "Kamu belum membuat kado apa pun. Yuk pilih template dulu!",
    openGift: "Buka kado",
    copyLink: "Salin link",
    copied: "Tersalin!",
    openedTimes: "dibuka",
  },
  en: {
    bannerTag: "Year End · 31 December",
    bannerTitle: "Look back on your year together with",
    bannerText: "Our Year in Review →",
    bannerCountdown: "17 days to go",
    navTemplates: "Templates",
    navHowItWorks: "How it works",
    navMyGifts: "My gifts",
    navCta: "Make a gift",
    backToTemplates: "← All templates",
    heroTitle: "Pick a gift.",
    heroCount: "34 templates",
    heroSubtitle:
      "Interactive digital gifts: add your memories, send one link, and they open it slowly on their phone.",
    pillNoApp: "no app needed",
    pillPrivate: "private link",
    pillPrice: "from $2.99",
    searchPlaceholder: "Search: eid, teacher, sorry…",
    noResults: "No templates match your search yet.",
    tryItNow: "try it now",
    bestSeller: "🔥 BEST SELLER",
    newBadge: "NEW",
    makeGift: "Make a gift →",
    demoBtn: "Demo",
    testimonialsTitle: "From people who sent one.",
    testimonialsSubtitle:
      "Quoted as-is (in Indonesian) from Giftmu buyers' Instagram DMs.",
    buyerLabel: "Giftmu buyer · Instagram DM",
    howTitle: "Three steps.",
    step1Title: "1. Pick a template",
    step1Desc:
      "Choose from 34 interactive digital gifts for birthdays, anniversaries, apologies, LDR, or group surprises.",
    step2Title: "2. Add memories",
    step2Desc:
      "Write your note, add photos, pick background music, choose a gift wrap, and set an optional lock challenge.",
    step3Title: "3. Send the link",
    step3Desc:
      "Share one private link or QR code. You'll see when the gift is opened by your recipient.",
    videoTitle: "See how, in 46 seconds.",
    videoCta: "Start making a gift →",
    footerTagline: "Digital gifts, opened slowly.",
    footerTerms: "Terms",
    footerPrivacy: "Privacy",
    howItPlays: "HOW IT PLAYS",
    useTemplate: "Use this template →",
    tryDemo: "Try the demo",
    relatedTitle: "For the same occasion.",
    demoCodeLabel: "demo code: 1234",
    saved: "Saved",
    startOver: "Start over",
    giftLanguage: "Gift language",
    livePreview: "Live preview",
    replayFromStart: "Replay from start",
    everythingFilled: "Everything's filled in.",
    publishBtn: "Publish",
    giveMeIdea: "Give me an idea",
    myGiftsTitle: "My gifts.",
    myGiftsSubtitle:
      "Gifts you published from this browser. No account required.",
    myGiftsEmpty: "You haven't published any gifts yet. Pick a template to start!",
    openGift: "Open gift",
    copyLink: "Copy link",
    copied: "Copied!",
    openedTimes: "opened",
  },
  my: {
    bannerTag: "Akhir Tahun · 31 Disember",
    bannerTitle: "Imbas kembali setahun bersama dengan",
    bannerText: "Rekap Kita →",
    bannerCountdown: "17 hari lagi",
    navTemplates: "Templat",
    navHowItWorks: "Cara guna",
    navMyGifts: "Hadiah saya",
    navCta: "Buat hadiah",
    backToTemplates: "← Semua templat",
    heroTitle: "Pilih hadiah.",
    heroCount: "34 templat",
    heroSubtitle:
      "Hadiah digital interaktif: masukkan kenangan anda, hantar satu pautan, dan mereka membukanya perlahan-lahan di telefon.",
    pillNoApp: "tanpa aplikasi",
    pillPrivate: "pautan peribadi",
    pillPrice: "dari RM12",
    searchPlaceholder: "Cari: hari jadi, maaf, raya…",
    noResults: "Tiada templat yang sepadan dengan carian anda.",
    tryItNow: "cuba sekarang",
    bestSeller: "🔥 TERLARIS",
    newBadge: "BARU",
    makeGift: "Buat hadiah →",
    demoBtn: "Demo",
    testimonialsTitle: "Dari mereka yang sudah hantar.",
    testimonialsSubtitle:
      "Dipetik terus daripada DM Instagram pembeli giftmu.",
    buyerLabel: "Pembeli giftmu · DM Instagram",
    howTitle: "Tiga langkah.",
    step1Title: "1. Pilih templat",
    step1Desc:
      "Pilih daripada 34 hadiah digital interaktif mengikut detik istimewa anda.",
    step2Title: "2. Tambah kenangan",
    step2Desc:
      "Tulis ucapan, muat naik foto, pilih muzik, balutan hadiah dan kunci rahsia.",
    step3Title: "3. Hantar pautan",
    step3Desc:
      "Kongsi satu pautan peribadi atau kod QR. Anda akan tahu bila hadiah dibuka.",
    videoTitle: "Lihat caranya, dalam 46 saat.",
    videoCta: "Mula buat hadiah →",
    footerTagline: "Hadiah digital interaktif, dibuka perlahan-lahan.",
    footerTerms: "Terma",
    footerPrivacy: "Privasi",
    howItPlays: "CARA BERMAIN",
    useTemplate: "Guna templat ini →",
    tryDemo: "Cuba demo",
    relatedTitle: "Untuk detik yang sama.",
    demoCodeLabel: "kod demo: 1234",
    saved: "Disimpan",
    startOver: "Mula semula",
    giftLanguage: "Bahasa hadiah",
    livePreview: "Pratonton langsung",
    replayFromStart: "Main semula",
    everythingFilled: "Semua bahagian telah diisi.",
    publishBtn: "Terbitkan",
    giveMeIdea: "Beri idea",
    myGiftsTitle: "Hadiah saya.",
    myGiftsSubtitle:
      "Senarai hadiah yang telah anda terbitkan daripada pelayar ini.",
    myGiftsEmpty: "Anda belum membuat sebarang hadiah lagi.",
    openGift: "Buka hadiah",
    copyLink: "Salin pautan",
    copied: "Disalin!",
    openedTimes: "dibuka",
  },
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: DICTIONARIES.id,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem("giftmu_locale") as Locale | null;
    if (saved && (saved === "id" || saved === "en" || saved === "my")) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("giftmu_locale", next);
    }
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: DICTIONARIES[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
