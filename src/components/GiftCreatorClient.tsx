"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  Copy,
  ExternalLink,
  X,
} from "lucide-react";
import { HeartQrCode } from "./HeartQrCode";
import type { GiftTemplate } from "@/data/templates";
import {
  clearDraft,
  createDefaultDraft,
  encodeGiftForUrl,
  loadDraft,
  publishGift,
  saveDraft,
  type BouquetPaperColor,
  type GiftRecord,
  type LockType,
  type WrapStyle,
} from "@/lib/gift-storage";
import {
  getScenesForTemplate,
  InteractiveGiftExperience,
  type GiftSceneId,
} from "./InteractiveGiftExperience";
import { useLanguage, type Locale } from "@/lib/i18n";
import { BrandLogo, GiftMascotIcon } from "./BrandLogo";
import { StickerIllustration } from "./StickerIllustration";
import { parseWhatsAppChat } from "@/lib/wa-parser";

const IDEA_LETTERS = [
  "Terima kasih sudah jadi tempat pulang paling nyaman di tahun ini. Setiap hal kecil bareng kamu selalu terasa cukup dan hangat.\n\nSemoga kita terus punya banyak alasan untuk ketawa bareng.",
  "Maaf kalau akhir-akhir ini aku sering bikin kamu capek atau salah paham. Aku benar-benar menghargai kesabaran dan kehadiranmu di hidupku.\n\nYuk kita mulai lagi pelan-pelan ya.",
  "Selamat bertambah usia! Semoga tahun ini membawa lebih banyak ketenangan, tawa, dan mimpi yang satu per satu terwujud. Aku selalu bangga sama kamu.",
];

const IDEA_WINDOWS = [
  "Usap embunnya pelan-pelan ya, ada sesuatu di baliknya.",
  "Hujan di luar deras banget, tapi ingat kamu selalu bikin hangat.",
  "Pelan-pelan aja bukanya, jangan buru-buru ya ✨",
];

const WRAP_OPTIONS: { id: WrapStyle; label: string }[] = [
  { id: "auto", label: "Sesuai template" },
  { id: "lavender", label: "Lilac" },
  { id: "sunny", label: "Kuning" },
  { id: "mint", label: "Mint" },
  { id: "rose", label: "Pink" },
  { id: "red", label: "Merah" },
  { id: "midnight", label: "Biru malam" },
  { id: "kraft", label: "Kertas kraft" },
];

export function GiftCreatorClient({ template }: { template: GiftTemplate }) {
  const { locale, t } = useLanguage();
  const [draft, setDraft] = useState<GiftRecord>(() =>
    createDefaultDraft(template.slug, template.title.id)
  );
  const [hydrated, setHydrated] = useState(false);
  const [openStep, setOpenStep] = useState<number>(1);
  const [activeScene, setActiveScene] = useState<GiftSceneId>("gift");
  const [publishing, setPublishing] = useState(false);
  const [publishedResult, setPublishedResult] = useState<{
    gift: GiftRecord;
    storedIn: "supabase" | "local";
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [waStatus, setWaStatus] = useState<string | null>(null);

  const handleWhatsAppImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      const stats = parseWhatsAppChat(text);
      if (!stats) {
        setWaStatus("Format file .txt WhatsApp belum dikenali.");
        return;
      }
      setDraft((prev) => ({
        ...prev,
        recipientName: stats.partnerName || prev.recipientName,
        payload: {
          ...prev.payload,
          chatStats: stats,
          windowNote: `${stats.totalMessages.toLocaleString("id-ID")} pesan dalam ${stats.streakDays} hari tanpa putus — dan ${stats.sayangCount.toLocaleString("id-ID")} kali bilang sayang.`,
          letterBody: `Dari ${stats.dateRange}, kita sudah bertukar ${stats.totalMessages.toLocaleString("id-ID")} pesan selama ${stats.streakDays} hari berturut-turut tanpa putus satu hari pun.\n\nBulan paling seru kita adalah ${stats.bestMonth} (${stats.bestMonthCount.toLocaleString("id-ID")} pesan), dengan ${stats.lateNightCount.toLocaleString("id-ID")} obrolan malam dan ${stats.sayangCount.toLocaleString("id-ID")} kali kata sayang.\n\nTerima kasih sudah selalu jadi rumah paling hangat buat aku. 💛`,
        },
      }));
      setActiveScene("window");
      setWaStatus(
        `Berhasil! ${stats.totalMessages.toLocaleString("id-ID")} pesan · ${stats.streakDays} hari streak · ${stats.sayangCount.toLocaleString("id-ID")}x sayang`
      );
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    const loaded = loadDraft(template.slug, template.title[locale]);
    setDraft(loaded);
    setHydrated(true);
  }, [template.slug, template.title, locale]);

  useEffect(() => {
    if (!hydrated) return;
    saveDraft(template.slug, draft);
  }, [draft, hydrated, template.slug]);

  const updatePayload = <K extends keyof GiftRecord["payload"]>(
    key: K,
    value: GiftRecord["payload"][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      payload: { ...prev.payload, [key]: value },
    }));
  };

  const handleStartOver = () => {
    clearDraft(template.slug);
    setDraft(createDefaultDraft(template.slug, template.title[locale]));
    setActiveScene("gift");
    setOpenStep(1);
  };

  const handlePhotoUpload = (
    photoId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === "string" ? reader.result : "";
      updatePayload(
        "photos",
        draft.payload.photos.map((p) => (p.id === photoId ? { ...p, url } : p))
      );
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const res = await publishGift(draft);
      setPublishedResult(res);
    } finally {
      setPublishing(false);
    }
  };

  const shareUrl =
    publishedResult && typeof window !== "undefined"
      ? publishedResult.storedIn === "supabase"
        ? `${window.location.origin}/kado/${publishedResult.gift.slug}`
        : `${window.location.origin}/kado/${publishedResult.gift.slug}?d=${encodeGiftForUrl(publishedResult.gift)}`
      : "";

  const handleCopyLink = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isRekap = template.slug === "rekap-kita";
  const isBouquet = template.slug === "bikin-buket";
  const scenePills = getScenesForTemplate(template.slug);

  const steps = isRekap
    ? [
        { num: 1, key: "who", title: "Untuk siapa", scene: "gift" as GiftSceneId },
        { num: 2, key: "opening", title: "Pembuka", scene: "window" as GiftSceneId },
        { num: 3, key: "recap", title: "Kartu rekap", scene: "rekap-cards" as GiftSceneId },
        { num: 4, key: "songplace", title: "Lagu & tempat", scene: "rekap-cards" as GiftSceneId },
        { num: 5, key: "photos", title: "5 Momen terbaik", scene: "rekap-cards" as GiftSceneId },
        { num: 6, key: "promise", title: "Janji tahun depan", scene: "rekap-countdown" as GiftSceneId },
        { num: 7, key: "music", title: "Musik & penutup", scene: "closing" as GiftSceneId },
        { num: 8, key: "wrap", title: "Bungkus kado", scene: "gift" as GiftSceneId },
        { num: 9, key: "lock", title: "Kunci rahasia", scene: "gift" as GiftSceneId },
      ]
    : isBouquet
    ? [
        { num: 1, key: "who", title: "Untuk siapa", scene: "window" as GiftSceneId },
        { num: 2, key: "bouquet-stems", title: "Bunga & kenangan", scene: "bouquet-make" as GiftSceneId },
        { num: 3, key: "bouquet-paper", title: "Kertas & pita", scene: "bouquet-wrap" as GiftSceneId },
        { num: 4, key: "bouquet-finale", title: "Penutup Wijaya Kusuma", scene: "bouquet-midnight" as GiftSceneId },
        { num: 5, key: "music", title: "Musik & catatan", scene: "closing" as GiftSceneId },
        { num: 6, key: "wrap", title: "Bungkus kado", scene: "gift" as GiftSceneId },
        { num: 7, key: "lock", title: "Kunci rahasia", scene: "gift" as GiftSceneId },
      ]
    : [
        { num: 1, key: "who", title: "Untuk siapa", scene: "gift" as GiftSceneId },
        { num: 2, key: "opening", title: "Jendela & Momen pembuka", scene: "window" as GiftSceneId },
        { num: 3, key: "letter", title: "Surat utama", scene: "letter" as GiftSceneId },
        { num: 4, key: "question", title: "Pertanyaan interaktif", scene: "question" as GiftSceneId },
        { num: 5, key: "photos", title: "Foto kenangan kita", scene: "photos" as GiftSceneId },
        { num: 6, key: "music", title: "Musik & penutup", scene: "closing" as GiftSceneId },
        { num: 7, key: "wrap", title: "Bungkus kado", scene: "gift" as GiftSceneId },
        { num: 8, key: "lock", title: "Kunci rahasia", scene: "gift" as GiftSceneId },
      ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* TOP EDITOR BAR */}
      <header className="sticky top-0 z-40 bg-[#f3ecff]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="shrink-0">
              <BrandLogo size="sm" />
            </Link>
            <span className="truncate rounded-full bg-white px-3.5 py-1 font-display text-xs font-extrabold text-plum shadow-xs">
              {template.title[locale]}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#9ef0c8] px-3.5 py-1 font-display text-xs font-extrabold text-plum shadow-xs">
              <Check className="w-3.5 h-3.5" />
              {t.saved}
            </span>
            <button
              type="button"
              onClick={handleStartOver}
              className="font-display text-xs font-bold text-plum/65 hover:text-plum transition-colors cursor-pointer"
            >
              {t.startOver}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN 2-COLUMN CREATOR WORKSPACE */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-10 px-4 sm:px-6 pt-4 pb-10">
        {/* LEFT COLUMN: HERO + 8-STEP ACCORDION FORM */}
        <div className="flex flex-col gap-5 pb-28">
          {/* Creator Title Hero (Matches reference) */}
          <div className="space-y-4 pt-1">
            <div className="flex items-start gap-4">
              <div
                className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-[22px] border-[3px] border-white shadow-[0_10px_24px_-8px_rgba(43,29,82,0.2)]"
                style={{ backgroundColor: template.cardBg }}
              >
                <StickerIllustration
                  slug={template.slug}
                  motif={template.motif}
                  accent={template.accent}
                  secondary={template.secondary}
                  size="sm"
                />
              </div>
              <div className="min-w-0">
                <h1 className="heading-rubik text-3xl sm:text-[42px] font-black leading-[1.03] text-plum">
                  Buat {template.title[locale]}
                </h1>
                <p className="mt-2 text-sm text-plum/75 leading-relaxed">
                  {template.description[locale]}
                </p>
              </div>
            </div>

            <div className="inline-block rounded-full bg-[#ffd978] px-4 py-1.5 font-display text-xs sm:text-sm font-extrabold text-plum shadow-xs">
              Semua sudah terisi contoh — tinggal ganti dengan ceritamu.
            </div>
          </div>

          {/* Gift Language Picker Card */}
          <div className="rounded-[26px] bg-white p-5 shadow-[0_8px_24px_-12px_rgba(43,29,82,0.12)] border border-plum/5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-display text-sm font-extrabold text-plum mr-1">
                {t.giftLanguage}
              </span>
              {(
                [
                  { code: "id", tag: "ID", label: "Indonesia" },
                  { code: "en", tag: "EN", label: "English" },
                  { code: "my", tag: "MY", label: "Melayu" },
                ] as { code: Locale; tag: string; label: string }[]
              ).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, language: lang.code }))
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    draft.language === lang.code
                      ? "bg-[#ffd978] text-plum shadow-xs"
                      : "bg-[#f3efff] text-plum/80 hover:bg-lavender"
                  }`}
                >
                  <span className="opacity-60 mr-1">{lang.tag}</span>
                  {lang.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-plum/55">
              Mengatur tombol & petunjuk di dalam kado. Pesan yang kamu tulis tidak ikut diterjemahkan.
            </p>
          </div>

          {/* WhatsApp Chat Auto-Import Card */}
          <div className="rounded-3xl border-2 border-dashed border-violet-brand/35 bg-gradient-to-r from-[#f6f0ff] to-[#fff5fa] p-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-display text-xs font-black text-plum">
                  💬 Import Chat WhatsApp (.txt) — Auto-isi Rekap!
                </p>
                <p className="mt-0.5 text-[11px] text-plum/70">
                  100% diproses lokal di browser (privasi aman). Otomatis hitung total pesan, streak, & kata sayang.
                </p>
                {waStatus && (
                  <p className="mt-1.5 text-[11px] font-bold text-violet-brand">
                    ✨ {waStatus}
                  </p>
                )}
              </div>
              <label className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-plum px-4 py-2 font-display text-xs font-bold text-white hover:bg-violet-brand transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Pilih chat.txt
                <input
                  type="file"
                  accept=".txt"
                  onChange={handleWhatsAppImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* 8 Collapsible Steps */}
          {steps.map((step) => {
            const isOpen = openStep === step.num;
            return (
              <div
                key={step.num}
                className="overflow-hidden rounded-[26px] border border-plum/10 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenStep(isOpen ? 0 : step.num);
                    setActiveScene(step.scene);
                  }}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-lavender/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum font-display text-sm font-black text-white shadow-xs">
                      {step.num}
                    </span>
                    <span className="heading-rubik text-base font-extrabold text-plum">
                      {step.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-plum/60 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-plum/8 px-5 py-5 space-y-4">
                    {step.key === "who" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Nama penerima
                          </label>
                          <input
                            type="text"
                            value={draft.recipientName}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                recipientName: e.target.value,
                              }))
                            }
                            placeholder="Sekar"
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Nama pengirim (kamu)
                          </label>
                          <input
                            type="text"
                            value={draft.senderName}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                senderName: e.target.value,
                              }))
                            }
                            placeholder="Bima"
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {step.key === "bouquet-stems" && (
                      <div className="space-y-3">
                        <p className="text-xs text-plum/70">
                          Atur 6 tangkai bunga beserta arti & cerita kenangan yang muncul setelah dipotong dan dimasukkan ke vas.
                        </p>
                        {(draft.payload.bouquetStems || []).map((st, idx) => (
                          <div
                            key={st.id}
                            className="rounded-2xl border border-plum/10 bg-lavender/25 p-3.5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display text-xs font-black text-plum">
                                {st.emoji} Tangkai #{idx + 1} · {st.flower}
                              </span>
                            </div>
                            <input
                              type="text"
                              value={st.meaning}
                              onChange={(e) =>
                                updatePayload(
                                  "bouquetStems",
                                  (draft.payload.bouquetStems || []).map((item) =>
                                    item.id === st.id
                                      ? { ...item, meaning: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="Arti bunga"
                              className="w-full rounded-xl border border-plum/12 bg-white px-3 py-1.5 text-xs font-bold text-plum focus:border-violet-brand focus:outline-none"
                            />
                            <textarea
                              rows={2}
                              value={st.memory}
                              onChange={(e) =>
                                updatePayload(
                                  "bouquetStems",
                                  (draft.payload.bouquetStems || []).map((item) =>
                                    item.id === st.id
                                      ? { ...item, memory: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="Cerita kenangan untuk tangkai ini..."
                              className="w-full rounded-xl border border-plum/12 bg-white p-2.5 text-xs font-medium text-plum focus:border-violet-brand focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {step.key === "bouquet-paper" && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-2">
                            Warna kertas bungkus buket
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {(
                              [
                                { id: "kraft", label: "Kraft cokelat", swatch: "#c59b6d" },
                                { id: "blush", label: "Blush pink", swatch: "#f2b8cb" },
                                { id: "milk", label: "Putih susu", swatch: "#f7f3eb" },
                                { id: "black", label: "Hitam matte", swatch: "#2a2730" },
                                { id: "lilac", label: "Lilac", swatch: "#cbb7f7" },
                                { id: "sage", label: "Sage green", swatch: "#a9c4a3" },
                              ] as { id: BouquetPaperColor; label: string; swatch: string }[]
                            ).map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  updatePayload("bouquetPaper", p.id);
                                  setActiveScene("bouquet-wrap");
                                }}
                                className={`flex items-center gap-2 rounded-2xl border-2 p-2.5 text-left text-xs font-extrabold transition-all cursor-pointer ${
                                  (draft.payload.bouquetPaper || "kraft") === p.id
                                    ? "border-[#5b3df5] bg-white shadow-xs"
                                    : "border-transparent bg-lavender/40 hover:bg-lavender/70"
                                }`}
                              >
                                <span
                                  style={{ backgroundColor: p.swatch }}
                                  className="h-5 w-5 shrink-0 rounded-full border border-plum/15"
                                />
                                <span className="truncate text-plum">{p.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Teks yang dicetak di pita satin (maks 28 huruf)
                          </label>
                          <input
                            type="text"
                            maxLength={28}
                            value={draft.payload.bouquetRibbonText || ""}
                            onChange={(e) =>
                              updatePayload("bouquetRibbonText", e.target.value)
                            }
                            placeholder="Untuk kamu, 3 tahun kita 💛"
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {step.key === "bouquet-finale" && (
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-plum/70">
                          Pesan di dalam bunga Wijaya Kusuma (mekar tepat jam 00.00)
                        </label>
                        <textarea
                          rows={4}
                          maxLength={200}
                          value={draft.payload.bouquetFinaleNote || ""}
                          onChange={(e) =>
                            updatePayload("bouquetFinaleNote", e.target.value)
                          }
                          className="w-full rounded-2xl border border-plum/15 bg-lavender/25 p-3.5 text-sm font-medium text-plum leading-relaxed focus:border-violet-brand focus:outline-none"
                        />
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Catatan kecil di slip pesanan toko bunga
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={draft.payload.bouquetSlipNote || ""}
                            onChange={(e) =>
                              updatePayload("bouquetSlipNote", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {step.key === "opening" && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold text-plum/70">
                            Kalimat pembuka di balik kaca / kartu
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              updatePayload(
                                "windowNote",
                                IDEA_WINDOWS[
                                  Math.floor(Math.random() * IDEA_WINDOWS.length)
                                ]
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-[11px] font-bold text-violet-brand hover:bg-lavender-deep cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3" /> {t.giveMeIdea}
                          </button>
                        </div>
                        <textarea
                          rows={3}
                          maxLength={140}
                          value={draft.payload.windowNote}
                          onChange={(e) =>
                            updatePayload("windowNote", e.target.value)
                          }
                          className="w-full rounded-2xl border border-plum/15 bg-lavender/25 p-3.5 text-sm font-medium text-plum focus:border-violet-brand focus:outline-none"
                        />
                        <p className="mt-1 text-right text-[11px] text-plum/45">
                          {draft.payload.windowNote.length}/140
                        </p>
                      </div>
                    )}

                    {step.key === "recap" && (
                      <div className="space-y-3">
                        <p className="text-xs text-plum/70 leading-relaxed">
                          Kartu rekap otomatis menampilkan statistik dari file <strong>chat.txt WhatsApp</strong> yang kamu impor di atas (total pesan, streak harian, kuis kata sayang, dan bulan paling seru).
                        </p>
                        {draft.payload.chatStats ? (
                          <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-lavender/40 p-3.5 text-xs font-bold text-plum">
                            <div>💬 {draft.payload.chatStats.totalMessages.toLocaleString("id-ID")} pesan</div>
                            <div>🔥 {draft.payload.chatStats.streakDays} hari streak</div>
                            <div>💛 {draft.payload.chatStats.sayangCount.toLocaleString("id-ID")}× sayang</div>
                            <div>📅 {draft.payload.chatStats.bestMonth}</div>
                          </div>
                        ) : (
                          <div className="rounded-2xl bg-[#fff8ec] border border-plum/10 p-3.5 text-xs font-semibold text-plum/75">
                            Belum impor chat WhatsApp — sedang memakai angka contoh (312× kangen, Oktober 2026).
                          </div>
                        )}
                      </div>
                    )}

                    {step.key === "songplace" && (
                      <div className="space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-plum/70 mb-1.5">
                              Judul lagu kita tahun ini
                            </label>
                            <input
                              type="text"
                              value={draft.payload.songTitle || ""}
                              onChange={(e) => updatePayload("songTitle", e.target.value)}
                              placeholder="Bergema Sampai Selamanya"
                              className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-plum/70 mb-1.5">
                              Penyanyi / artis
                            </label>
                            <input
                              type="text"
                              value={draft.payload.songArtist || ""}
                              onChange={(e) => updatePayload("songArtist", e.target.value)}
                              placeholder="Nadhif Basalamah"
                              className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Tempat favorit kita tahun ini
                          </label>
                          <input
                            type="text"
                            value={draft.payload.favoritePlace || ""}
                            onChange={(e) => updatePayload("favoritePlace", e.target.value)}
                            placeholder="Kafe langganan & jalan malam berdua"
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Kenapa tempat ini spesial?
                          </label>
                          <input
                            type="text"
                            value={draft.payload.favoritePlaceNote || ""}
                            onChange={(e) => updatePayload("favoritePlaceNote", e.target.value)}
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {step.key === "promise" && (
                      <div>
                        <label className="block text-xs font-bold text-plum/70 mb-1.5">
                          Janji tahun depan (muncul setelah kembang api)
                        </label>
                        <textarea
                          rows={4}
                          maxLength={320}
                          value={draft.payload.nextYearPromise || ""}
                          onChange={(e) => updatePayload("nextYearPromise", e.target.value)}
                          className="w-full rounded-2xl border border-plum/15 bg-lavender/25 p-3.5 text-sm font-medium text-plum leading-relaxed focus:border-violet-brand focus:outline-none"
                        />
                      </div>
                    )}

                    {step.key === "letter" && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Judul / sapaan surat
                          </label>
                          <input
                            type="text"
                            value={draft.payload.letterTitle}
                            onChange={(e) =>
                              updatePayload("letterTitle", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-plum/70">
                              Isi surat
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updatePayload(
                                  "letterBody",
                                  IDEA_LETTERS[
                                    Math.floor(Math.random() * IDEA_LETTERS.length)
                                  ]
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-[11px] font-bold text-violet-brand hover:bg-lavender-deep cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3" /> {t.giveMeIdea}
                            </button>
                          </div>
                          <textarea
                            rows={5}
                            maxLength={600}
                            value={draft.payload.letterBody}
                            onChange={(e) =>
                              updatePayload("letterBody", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 p-3.5 text-sm font-medium text-plum leading-relaxed focus:border-violet-brand focus:outline-none"
                          />
                          <p className="mt-1 text-right text-[11px] text-plum/45">
                            {draft.payload.letterBody.length}/600
                          </p>
                        </div>
                      </div>
                    )}

                    {step.key === "question" && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Pertanyaan di akhir surat
                          </label>
                          <input
                            type="text"
                            value={draft.payload.questionPrompt}
                            onChange={(e) =>
                              updatePayload("questionPrompt", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-plum/70 mb-1.5">
                              Tombol Ya
                            </label>
                            <input
                              type="text"
                              value={draft.payload.questionYes}
                              onChange={(e) =>
                                updatePayload("questionYes", e.target.value)
                              }
                              className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-3.5 py-2 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-plum/70 mb-1.5">
                              Tombol Tidak (lucu-lucuan)
                            </label>
                            <input
                              type="text"
                              value={draft.payload.questionNo}
                              onChange={(e) =>
                                updatePayload("questionNo", e.target.value)
                              }
                              className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-3.5 py-2 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {step.key === "photos" && (
                      <div className="space-y-3">
                        {draft.payload.photos.map((photo, idx) => (
                          <div
                            key={photo.id}
                            className="flex flex-col sm:flex-row items-start sm:items-center gap-3 rounded-2xl border border-plum/10 bg-lavender/25 p-3"
                          >
                            <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-plum/20 bg-white hover:border-violet-brand">
                              {photo.url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={photo.url}
                                  alt={photo.caption}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <Upload className="w-5 h-5 text-plum/45" />
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handlePhotoUpload(photo.id, e)}
                                className="hidden"
                              />
                            </label>
                            <div className="flex-1 w-full">
                              <input
                                type="text"
                                value={photo.caption}
                                onChange={(e) =>
                                  updatePayload(
                                    "photos",
                                    draft.payload.photos.map((p) =>
                                      p.id === photo.id
                                        ? { ...p, caption: e.target.value }
                                        : p
                                    )
                                  )
                                }
                                placeholder={`Catatan foto #${idx + 1}`}
                                className="w-full rounded-xl border border-plum/12 bg-white px-3 py-2 text-xs font-semibold text-plum focus:border-violet-brand focus:outline-none"
                              />
                            </div>
                            {draft.payload.photos.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updatePayload(
                                    "photos",
                                    draft.payload.photos.filter(
                                      (p) => p.id !== photo.id
                                    )
                                  )
                                }
                                className="p-2 text-plum/45 hover:text-rose-500 cursor-pointer"
                                aria-label="Remove photo"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                        {draft.payload.photos.length < 5 && (
                          <button
                            type="button"
                            onClick={() =>
                              updatePayload("photos", [
                                ...draft.payload.photos,
                                {
                                  id: `p-${Date.now()}`,
                                  url: "",
                                  caption: "Kenangan baru kita ✨",
                                },
                              ])
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-white px-4 py-2 text-xs font-bold text-plum hover:bg-lavender/50 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> Tambah foto (maks 5)
                          </button>
                        )}
                      </div>
                    )}

                    {step.key === "music" && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Pesan penutup di lembar stiker
                          </label>
                          <input
                            type="text"
                            value={draft.payload.closingNote}
                            onChange={(e) =>
                              updatePayload("closingNote", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-plum/70 mb-1.5">
                            Catatan kecil tulisan tangan
                          </label>
                          <input
                            type="text"
                            value={draft.payload.stickerNote}
                            onChange={(e) =>
                              updatePayload("stickerNote", e.target.value)
                            }
                            className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2.5 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {step.key === "wrap" && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-plum">
                            Kertas kado
                          </span>
                          <span className="rounded-full bg-lavender px-2 py-0.5 text-[10px] font-bold text-plum/60">
                            opsional
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {WRAP_OPTIONS.map((w) => {
                            const active = draft.wrapStyle === w.id;
                            return (
                              <button
                                key={w.id}
                                type="button"
                                onClick={() => {
                                  setDraft((p) => ({ ...p, wrapStyle: w.id }));
                                  setActiveScene("gift");
                                }}
                                className={`flex flex-col items-center justify-between gap-2 rounded-2xl p-3 transition-all cursor-pointer ${
                                  active
                                    ? "bg-white border-2 border-[#5b3df5] shadow-md -rotate-1"
                                    : "bg-[#f5f2fb] border-2 border-transparent hover:bg-lavender/70"
                                }`}
                              >
                                <div className="flex h-16 w-16 items-center justify-center">
                                  {w.id === "auto" ? (
                                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-plum/25 font-display text-[11px] font-bold text-plum/50">
                                      auto
                                    </span>
                                  ) : (
                                    <GiftMascotIcon
                                      variant={w.id}
                                      className="h-16 w-16"
                                    />
                                  )}
                                </div>
                                <span className="font-display text-[11px] font-extrabold text-plum">
                                  {w.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <p className="text-[11px] text-plum/55">
                          Kotak kado yang pertama kali dilihat penerima sebelum membuka kunci.
                        </p>
                      </div>
                    )}

                    {step.key === "lock" && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              { id: "pin", label: "PIN 4 Angka" },
                              { id: "word", label: "Kata Rahasia" },
                              { id: "date", label: "Tanggal Spesial" },
                              { id: "none", label: "Tanpa Kunci" },
                            ] as { id: LockType; label: string }[]
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setDraft((p) => ({
                                  ...p,
                                  lockType: opt.id,
                                  lockCode:
                                    opt.id === "pin"
                                      ? "1234"
                                      : opt.id === "word"
                                      ? "sayang"
                                      : opt.id === "date"
                                      ? "14022026"
                                      : "",
                                }))
                              }
                              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                draft.lockType === opt.id
                                  ? "bg-plum text-white"
                                  : "bg-lavender text-plum hover:bg-lavender-deep"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>

                        {draft.lockType !== "none" && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-plum/70 mb-1.5">
                                Kode kunci
                              </label>
                              <input
                                type="text"
                                maxLength={draft.lockType === "pin" ? 4 : 24}
                                value={draft.lockCode}
                                onChange={(e) =>
                                  setDraft((p) => ({
                                    ...p,
                                    lockCode: e.target.value,
                                  }))
                                }
                                className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2 text-sm font-bold text-plum focus:border-violet-brand focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-plum/70 mb-1.5">
                                Petunjuk (hint)
                              </label>
                              <input
                                type="text"
                                value={draft.lockHint}
                                onChange={(e) =>
                                  setDraft((p) => ({
                                    ...p,
                                    lockHint: e.target.value,
                                  }))
                                }
                                placeholder="Misal: tanggal jadian kita"
                                className="w-full rounded-2xl border border-plum/15 bg-lavender/25 px-4 py-2 text-sm font-semibold text-plum focus:border-violet-brand focus:outline-none"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    {step.num < steps.length && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            const nextStep = steps[step.num];
                            setOpenStep(nextStep.num);
                            setActiveScene(nextStep.scene);
                          }}
                          className="w-full rounded-full bg-plum py-3 font-display text-sm font-extrabold text-white shadow-sm hover:bg-plum-deep transition-colors cursor-pointer"
                        >
                          Lanjut: {steps[step.num].title} →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* STICKY DARK PUBLISH BAR */}
          <div className="sticky bottom-4 z-30 flex items-center justify-between gap-4 rounded-full bg-plum px-5 py-3 text-white shadow-[0_14px_34px_-6px_rgba(43,29,82,0.55)]">
            <p className="text-xs sm:text-sm font-semibold text-white/90">
              {t.everythingFilled}
            </p>
            <button
              type="button"
              disabled={publishing}
              onClick={handlePublish}
              className="rounded-full bg-[#ffd978] px-6 py-2.5 font-display text-xs sm:text-sm font-black text-plum shadow-sm transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              {publishing ? "Menerbitkan..." : t.publishBtn}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: FLOATING SCENE PILLS + STICKY PHONE LIVE PREVIEW */}
        <div className="lg:sticky lg:top-20 lg:self-start flex flex-col items-center">
          {/* Scene-jump pills floating directly on stationery canvas */}
          <div className="mb-4 flex max-w-[360px] flex-wrap justify-center gap-1.5">
            {scenePills.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScene(s.id)}
                className={`rounded-full px-3.5 py-1.5 font-display text-xs font-extrabold transition-all cursor-pointer ${
                  activeScene === s.id
                    ? "bg-plum text-white shadow-sm"
                    : "bg-white text-plum shadow-[0_2px_6px_rgba(43,29,82,0.08)] hover:bg-lavender"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="w-full max-w-[340px]">
            <InteractiveGiftExperience
              gift={draft}
              template={template}
              controlledScene={activeScene}
              onSceneChange={setActiveScene}
            />
          </div>
        </div>
      </main>

      {/* PUBLISH SUCCESS MODAL WITH LINK & QR CODE */}
      {publishedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-[32px] border-2 border-white bg-[#f8f4ff] p-6 sm:p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setPublishedResult(null)}
              className="absolute right-4 top-4 rounded-full bg-white p-2 text-plum/60 hover:text-plum cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="sticker-pill inline-block -rotate-2 rounded-full bg-[#9ef0c8] px-3.5 py-1 font-display text-xs font-black text-plum">
              🎉 Kado siap dikirim!
            </span>

            <h2 className="heading-rubik mt-3 text-2xl sm:text-3xl font-black text-plum">
              Untuk {publishedResult.gift.recipientName}
            </h2>
            <p className="mt-1 text-xs text-plum/65">
              Tersimpan di{" "}
              <strong>
                {publishedResult.storedIn === "supabase"
                  ? "Supabase Database"
                  : "Browser Lokal (tambahkan env Supabase untuk sinkronisasi cloud)"}
              </strong>
            </p>

            {/* Scannable Heart QR Code */}
            <div className="my-3 flex justify-center">
              <HeartQrCode
                url={shareUrl || "https://giftmu.com"}
                recipientName={publishedResult.gift.recipientName}
                senderName={publishedResult.gift.senderName}
                size={148}
              />
            </div>

            {/* Shareable Link Box */}
            <div className="flex items-center gap-2 rounded-full border border-plum/15 bg-white p-1.5 pl-4">
              <span className="flex-1 truncate text-left text-xs font-bold text-plum">
                {shareUrl}
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 rounded-full bg-plum px-4 py-2 font-display text-xs font-bold text-white hover:bg-violet-brand cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? t.copied : t.copyLink}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href={`/kado/${publishedResult.gift.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd978] px-5 py-2.5 font-display text-xs font-black text-plum hover:brightness-95"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {t.openGift}
              </Link>
              <Link
                href="/kado-saya"
                className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-white px-5 py-2.5 font-display text-xs font-bold text-plum hover:bg-lavender/50"
              >
                {t.navMyGifts}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
