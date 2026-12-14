"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3, MapPin } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function YearInReviewStage({
  gift,
  initialSlide = 0,
  onComplete,
}: {
  gift: GiftRecord;
  initialSlide?: number;
  onComplete: () => void;
}) {
  const [step, setStep] = useState<number>(initialSlide);
  const [pickedTrivia, setPickedTrivia] = useState<string | null>(null);
  const [momentIdx, setMomentIdx] = useState<number>(0);
  const [fireworksFired, setFireworksFired] = useState(false);

  useEffect(() => {
    setStep(initialSlide);
  }, [initialSlide]);

  const stats = gift.payload.chatStats;
  const targetCount = stats?.sayangCount || 312;
  const targetLabel = stats ? "sayang" : "kangen";
  const optLow = Math.max(12, Math.round(targetCount * 0.45));
  const optHigh = Math.round(targetCount * 1.45);
  const triviaOptions = [
    `${optLow.toLocaleString("id-ID")} kali`,
    `${targetCount.toLocaleString("id-ID")} kali`,
    `${optHigh.toLocaleString("id-ID")} kali`,
  ];
  const correctOpt = triviaOptions[1];

  const moments =
    gift.payload.photos.length > 0
      ? gift.payload.photos
      : [
          { id: "m1", url: "", caption: "Momen pertama yang nggak pernah lupa" },
          { id: "m2", url: "", caption: "Hari hujan & kopi hangat berdua" },
          { id: "m3", url: "", caption: "Momen nomor satu tahun ini 💛" },
        ];

  const currentMoment = moments[Math.min(momentIdx, moments.length - 1)];
  const rankNumber = moments.length - Math.min(momentIdx, moments.length - 1);
  const isDarkSlide = step === 5 || step === 6;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Story-style segmented progress bar (7 slides) */}
      <div className="absolute inset-x-4 top-3 z-20 flex gap-1 pr-20">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= step
                ? isDarkSlide
                  ? "bg-[#ffd978]"
                  : "bg-plum"
                : isDarkSlide
                ? "bg-white/25"
                : "bg-plum/20"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* SLIDE 0: THIS YEAR, WE... (OPENING) */}
        {step === 0 && (
          <motion.div
            key="r0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#ebe2ff] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(43,29,82,0.09) 1.25px, transparent 1.25px)",
              backgroundSize: "16px 16px",
            }}
          >
            <span className="pointer-events-none absolute left-6 top-16 text-xl rotate-12">✨</span>
            <span className="pointer-events-none absolute right-8 top-24 h-4 w-14 rotate-12 rounded-xs bg-[#9ef0c8]/80" />
            <span className="pointer-events-none absolute left-8 bottom-24 h-4 w-16 -rotate-6 rounded-xs bg-[#ffb3d6]/80" />

            <span className="sticker-pill -rotate-3 rounded-full bg-[#ffd978] px-4 py-1 font-display text-xs font-black text-plum">
              {stats ? `${stats.streakDays} HARI TANPA PUTUS` : "REKAP KITA · 2026"}
            </span>

            <h2 className="heading-rubik mt-5 text-4xl font-black leading-[1.02] text-plum">
              Tahun ini,
              <br />
              kita…
            </h2>

            <div className="relative mt-6 w-full max-w-[265px] rotate-1 rounded-2xl border-2 border-white bg-[#fffdf8] p-4 shadow-[0_12px_28px_-10px_rgba(43,29,82,0.18)]">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]/85" />
              <p className="font-hand text-xl font-bold text-plum leading-snug">
                {stats
                  ? stats.dateRange
                  : `Cerita kecil untuk ${gift.recipientName || "Kamu"}`}
              </p>
              <p className="mt-1.5 text-xs font-medium text-plum/70 leading-relaxed">
                {gift.payload.windowNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setStep(1);
              }}
              className="mt-8 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg hover:bg-plum-deep cursor-pointer"
            >
              Mulai rekap →
            </button>
          </motion.div>
        )}

        {/* SLIDE 1: RECAP CARDS — TOTAL MESSAGES & LATE NIGHT */}
        {step === 1 && (
          <motion.div
            key="r1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#fde5cf] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(43,29,82,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(43,29,82,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <span className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-plum/60">
              TOTAL OBROLAN KITA
            </span>

            <motion.p
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260 }}
              className="heading-rubik mt-3 text-5xl font-black text-[#5b3df5]"
            >
              {(stats?.totalMessages || 12480).toLocaleString("id-ID")}
            </motion.p>
            <p className="font-editorial italic text-base font-bold text-plum">
              pesan yang kita kirim berdua
            </p>

            <div className="mt-6 flex flex-col items-center gap-2.5 w-full max-w-[255px]">
              <div className="sticker-pill -rotate-2 self-start rounded-2xl bg-white px-4 py-2 text-xs font-extrabold text-plum">
                🌙 {(stats?.lateNightCount || 4120).toLocaleString("id-ID")} chat malam
              </div>
              <div className="sticker-pill rotate-2 self-end rounded-2xl bg-[#9ef0c8] px-4 py-2 text-xs font-extrabold text-plum">
                💌 {(stats?.stickerCount || 1840).toLocaleString("id-ID")} stiker dikirim
              </div>
              <div className="sticker-pill -rotate-1 self-center rounded-2xl bg-[#ffd978] px-4 py-2 text-xs font-extrabold text-plum">
                🔥 {stats?.streakDays || 154} hari streak tanpa putus!
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setStep(2);
              }}
              className="mt-8 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Lanjut main tebak-tebakan →
            </button>
          </motion.div>
        )}

        {/* SLIDE 2: GUESS-FIRST TRIVIA */}
        {step === 2 && (
          <motion.div
            key="r2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#dff6ea] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(43,29,82,0.08) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            <span className="font-display text-[11px] font-black uppercase tracking-[0.2em] text-plum/60">
              TEBAK DULU!
            </span>

            <div className="relative mt-4 w-full max-w-[265px] -rotate-2 rounded-3xl border-2 border-white bg-[#fffdf8] p-5 shadow-[0_14px_30px_-10px_rgba(43,29,82,0.18)]">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 rounded-xs bg-[#ffb3d6]/85" />
              <p className="heading-rubik text-5xl font-black text-[#5b3df5]">
                {pickedTrivia ? `${targetCount.toLocaleString("id-ID")}×` : "???"}
              </p>
              <p className="mt-2 text-xs font-bold text-plum/80 leading-snug">
                Berapa kali kata “{targetLabel}” muncul di chat kita?
              </p>
            </div>

            {!pickedTrivia ? (
              <div className="mt-5 flex w-full max-w-[255px] flex-col gap-2.5">
                {triviaOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      soundEngine.sparkle();
                      setPickedTrivia(opt);
                    }}
                    className={`sticker-pill rounded-2xl bg-white py-2.5 font-display text-xs font-black text-plum hover:bg-[#ffd978] transition-colors cursor-pointer ${
                      idx === 1 ? "rotate-1" : "-rotate-1"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 w-full max-w-[255px] space-y-3"
              >
                <p className="rounded-2xl bg-white/85 px-4 py-2.5 text-xs font-extrabold text-plum shadow-xs">
                  {pickedTrivia === correctOpt
                    ? `🎯 Tepat banget! ${correctOpt} kita bilang ${targetLabel}.`
                    : `😄 Jawabannya ${correctOpt}! Nggak pernah bosan ya.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setStep(3);
                  }}
                  className="w-full rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
                >
                  Lihat bulan paling seru →
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* SLIDE 3: BEST MONTH CALENDAR */}
        {step === 3 && (
          <motion.div
            key="r3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#fff3d1] px-6 text-center text-plum"
          >
            <div className="w-full max-w-[265px] rotate-1 overflow-hidden rounded-3xl border-[3px] border-white bg-white shadow-[0_16px_34px_-12px_rgba(43,29,82,0.2)]">
              <div className="bg-[#ff5fa2] py-2 font-display text-xs font-black uppercase tracking-widest text-white">
                BULAN PALING SERU
              </div>
              <div className="p-5">
                <p className="heading-rubik text-3xl font-black text-plum">
                  {stats ? stats.bestMonth : "Oktober 2026"}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-plum/70">
                  {(stats?.bestMonthCount || 22710).toLocaleString("id-ID")} pesan · puncak jam{" "}
                  <strong>{stats?.peakHour || "22:00 WIB"}</strong>
                </p>

                <div className="mt-4 flex items-end justify-center gap-2 h-14 px-2">
                  {[58, 48, 44, 100, 42, 30].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className={`w-6 rounded-t-md ${
                        i === 3 ? "bg-[#5b3df5]" : "bg-[#ebe2ff]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="sticker-pill mt-4 -rotate-1 rounded-2xl bg-[#9ef0c8] px-4 py-2 text-xs font-extrabold text-plum">
              🏆 Hari terheboh: {stats?.busiestDay || "16 Juli 2026"} (
              {(stats?.busiestDayCount || 1882).toLocaleString("id-ID")} pesan!)
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setStep(4);
              }}
              className="mt-6 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Lagu & tempat kita →
            </button>
          </motion.div>
        )}

        {/* SLIDE 4: SONG & PLACE (STEP 4 IN CREATOR) */}
        {step === 4 && (
          <motion.div
            key="r4-song-place"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center gap-4 bg-[#fce9f3] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,95,162,0.12) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Spinning Vinyl Song Card */}
            <div className="w-full max-w-[270px] -rotate-1 rounded-3xl border-[3px] border-white bg-white p-4 text-left shadow-lg flex items-center gap-3.5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-plum text-[#ffd978] shadow-md"
              >
                <Disc3 className="w-8 h-8" />
              </motion.div>
              <div className="min-w-0">
                <p className="font-display text-[10px] font-black uppercase tracking-wider text-[#ff5fa2]">
                  LAGU KITA TAHUN INI
                </p>
                <p className="heading-rubik truncate text-base font-black text-plum">
                  {gift.payload.songTitle || "Bergema Sampai Selamanya"}
                </p>
                <p className="truncate text-xs font-semibold text-plum/60">
                  {gift.payload.songArtist || "Lagu favorit kita"}
                </p>
              </div>
            </div>

            {/* Favorite Place Map Pin Card */}
            <div className="w-full max-w-[270px] rotate-1 rounded-3xl border-[3px] border-white bg-[#fffdf8] p-4 text-left shadow-lg">
              <div className="flex items-center gap-2 text-violet-brand">
                <MapPin className="w-4 h-4 fill-[#ffd978]" />
                <span className="font-display text-[10px] font-black uppercase tracking-wider">
                  TEMPAT FAVORIT KITA
                </span>
              </div>
              <p className="heading-rubik mt-1.5 text-lg font-black text-plum">
                {gift.payload.favoritePlace || "Kafe langganan berdua"}
              </p>
              <p className="mt-1 font-hand text-lg font-bold text-plum/75 leading-snug">
                “{gift.payload.favoritePlaceNote || "Tempat paling sering bikin lupa waktu."}”
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                setMomentIdx(0);
                setStep(5);
              }}
              className="mt-2 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Hitung mundur Top Momen →
            </button>
          </motion.div>
        )}

        {/* SLIDE 5: TOP MOMENTS COUNTDOWN (#5 -> #1) */}
        {step === 5 && (
          <motion.div
            key={`r5-moment-${momentIdx}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#33247a] via-[#4636a8] to-[#24185e] px-6 text-center text-white"
          >
            <span className="sticker-pill -rotate-3 rounded-full bg-[#ffd978] px-4 py-1 font-display text-xs font-black text-plum">
              {rankNumber === 1 ? "🏆 MOMEN TERBAIK #1" : `MOMEN TERBAIK #${rankNumber}`}
            </span>

            <div className="relative mt-5 w-full max-w-[255px] rotate-1 rounded-2xl bg-white p-3 pb-5 text-plum shadow-2xl">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]" />
              <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#ebe2ff]">
                {currentMoment.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={currentMoment.url}
                    alt={currentMoment.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="heading-rubik text-6xl font-black text-[#5b3df5]">
                    #{rankNumber}
                  </span>
                )}
              </div>
              <p className="mt-3 font-hand text-2xl font-bold text-plum leading-tight">
                {currentMoment.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                if (momentIdx < moments.length - 1) {
                  setMomentIdx((m) => m + 1);
                } else {
                  setStep(6);
                }
              }}
              className="sticker-pill mt-6 w-full max-w-[240px] rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
            >
              {momentIdx < moments.length - 1
                ? `Lanjut ke #${rankNumber - 1} →`
                : "Hitung mundur tahun baru →"}
            </button>
          </motion.div>
        )}

        {/* SLIDE 6: COUNTDOWN, FIREWORKS & NEXT YEAR'S PROMISE */}
        {step === 6 && (
          <motion.div
            key="r6-countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#09061b] via-[#130e36] to-[#1e154d] px-6 pt-14 pb-7 text-center text-white"
          >
            <span className="pointer-events-none absolute right-8 top-12 h-11 w-11 rounded-full bg-[#fff3c4] shadow-[0_0_38px_#ffd978]" />
            {[12, 24, 38, 54, 68, 82, 18, 46, 74, 90].map((l, idx) => (
              <motion.span
                key={idx}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8 + (idx % 3) * 0.6, repeat: Infinity }}
                style={{ left: `${l}%`, top: `${10 + (idx % 4) * 11}%` }}
                className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#ffd978]"
              />
            ))}

            {fireworksFired && (
              <div className="pointer-events-none absolute inset-x-0 top-14 flex justify-around">
                {["#ffd978", "#ff5fa2", "#9ef0c8"].map((color, fIdx) => (
                  <div key={color} className="relative h-24 w-24 flex items-center justify-center">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <motion.span
                        key={deg}
                        initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                        animate={{
                          scale: [0, 1.4, 0],
                          x: Math.cos((deg * Math.PI) / 180) * 58,
                          y: Math.sin((deg * Math.PI) / 180) * 58,
                          opacity: [1, 1, 0],
                        }}
                        transition={{
                          duration: 1.15,
                          repeat: Infinity,
                          delay: fIdx * 0.35,
                          repeatDelay: 0.35,
                        }}
                        style={{ backgroundColor: color }}
                        className="absolute h-2 w-2 rounded-full"
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}

            <div className="relative z-10 mt-8 w-full max-w-[270px]">
              <p className="font-editorial italic text-2xl font-bold text-white">
                {fireworksFired
                  ? "Selamat tahun baru! 🎆"
                  : "2026 hampir berakhir."}
              </p>

              {fireworksFired ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border border-white/20 bg-white/12 p-4 text-left backdrop-blur-md"
                >
                  <p className="font-display text-[10px] font-black uppercase tracking-widest text-[#ffd978]">
                    JANJI TAHUN DEPAN
                  </p>
                  <p className="mt-2 font-editorial text-xs leading-relaxed text-white/95">
                    “{gift.payload.nextYearPromise || gift.payload.letterBody}”
                  </p>
                  <p className="mt-2 text-right font-hand text-xl font-bold text-[#ffd978]">
                    — {gift.senderName || "Aku"}
                  </p>
                </motion.div>
              ) : (
                <p className="mt-2 text-xs text-white/75 leading-relaxed">
                  Nyalakan kembang api untuk membuka janji tahun depan dari{" "}
                  <strong className="text-[#ffd978]">{gift.senderName || "Aku"}</strong>.
                </p>
              )}
            </div>

            <div className="relative z-10 w-full max-w-[250px] mb-12">
              {!fireworksFired ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    setFireworksFired(true);
                  }}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  🎆 Nyalakan kembang api!
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onComplete();
                  }}
                  className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Buka lembar stiker →
                </button>
              )}
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 px-1">
              {[48, 76, 56, 94, 68, 86, 52, 74, 44].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}px` }}
                  className="flex-1 rounded-t-sm bg-[#0f0a29] p-1.5 grid grid-cols-2 gap-1 content-start"
                >
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/85 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/35 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/50 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/80 rounded-[1px]" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
