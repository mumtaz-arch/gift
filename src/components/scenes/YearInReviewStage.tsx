"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function YearInReviewStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [pickedTrivia, setPickedTrivia] = useState<string | null>(null);
  const [fireworksFired, setFireworksFired] = useState(false);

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

  const isDarkSlide = step === 4 || step === 5;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Story-style segmented progress bar at very top */}
      <div className="absolute inset-x-4 top-3 z-20 flex gap-1 pr-20">
        {[0, 1, 2, 3, 4, 5].map((i) => (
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
        {/* SLIDE 0: FULL-BLEED LAVENDER CUT-PAPER INTRO */}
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
            {/* Decorative floating printilan */}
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

            {/* Tilted torn-paper cream note */}
            <div className="relative mt-6 w-full max-w-[265px] rotate-1 rounded-2xl border-2 border-white bg-[#fffdf8] p-4 shadow-[0_12px_28px_-10px_rgba(43,29,82,0.18)]">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]/85" />
              <p className="font-hand text-xl font-bold text-plum leading-snug">
                {stats
                  ? `${stats.dateRange}`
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

        {/* SLIDE 1: FULL-BLEED PEACH NOTEBOOK GRID STATS */}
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

            {/* Floating speech-bubble stickers */}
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

        {/* SLIDE 2: FULL-BLEED MINT PAPER GUESS-FIRST TRIVIA */}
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

            {/* Tilted Cream Index Card with Pink Washi Tape */}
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

        {/* SLIDE 3: FULL-BLEED BUTTERCREAM BEST MONTH CALENDAR */}
        {step === 3 && (
          <motion.div
            key="r3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#fff3d1] px-6 text-center text-plum"
          >
            {/* Tear-off Calendar Card */}
            <div className="w-full max-w-[265px] rotate-1 overflow-hidden rounded-3xl border-[3px] border-white bg-white shadow-[0_16px_34px_-12px_rgba(43,29,82,0.2)]">
              <div className="bg-[#ff5fa2] py-2 font-display text-xs font-black uppercase tracking-widest text-white">
                BULAN PALING SERU
              </div>
              <div className="p-5">
                <p className="heading-rubik text-3xl font-black text-plum">
                  {stats ? stats.bestMonth : "Oktober 2026"}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-plum/70">
                  {(stats?.bestMonthCount || 22710).toLocaleString("id-ID")} pesan dalam sebulan · puncak jam{" "}
                  <strong>{stats?.peakHour || "22:00 WIB"}</strong>
                </p>

                {/* Mini Activity Bar Chart */}
                <div className="mt-4 flex items-end justify-center gap-2 h-16 px-2">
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
                soundEngine.sparkle();
                setStep(4);
              }}
              className="mt-6 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Momen nomor satu →
            </button>
          </motion.div>
        )}

        {/* SLIDE 4: FULL-BLEED ROYAL INDIGO #1 MOMENT */}
        {step === 4 && (
          <motion.div
            key="r4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#33247a] via-[#4636a8] to-[#24185e] px-6 text-center text-white"
          >
            <span className="sticker-pill -rotate-3 rounded-full bg-[#ffd978] px-4 py-1 font-display text-xs font-black text-plum">
              MOMEN TERBAIK #1
            </span>

            <p className="heading-rubik mt-4 text-7xl font-black text-[#ffd978] drop-shadow-[0_8px_18px_rgba(0,0,0,0.3)]">
              #1
            </p>

            <div className="relative mt-4 w-full max-w-[260px] rotate-1 rounded-2xl bg-white p-4 text-plum shadow-2xl">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]" />
              <p className="font-editorial text-base font-bold leading-snug">
                Setiap hari biasa yang terasa spesial karena ada{" "}
                {gift.recipientName || "Kamu"}.
              </p>
              <p className="mt-2 font-hand text-xl font-bold text-[#ff5fa2]">
                — {gift.senderName || "Aku"} 💛
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                setStep(5);
              }}
              className="sticker-pill mt-7 w-full max-w-[240px] rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
            >
              Hitung mundur tahun baru →
            </button>
          </motion.div>
        )}

        {/* SLIDE 5: FULL-BLEED MIDNIGHT SKYLINE & FIREWORKS */}
        {step === 5 && (
          <motion.div
            key="r5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#09061b] via-[#130e36] to-[#1e154d] px-6 pt-16 pb-7 text-center text-white"
          >
            {/* Glowing Full Moon & Twinkling Stars */}
            <span className="pointer-events-none absolute right-8 top-12 h-12 w-12 rounded-full bg-[#fff3c4] shadow-[0_0_38px_#ffd978]" />
            {[12, 24, 38, 54, 68, 82, 18, 46, 74, 90].map((l, idx) => (
              <motion.span
                key={idx}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8 + (idx % 3) * 0.6, repeat: Infinity }}
                style={{ left: `${l}%`, top: `${10 + (idx % 4) * 11}%` }}
                className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#ffd978]"
              />
            ))}

            {/* Multi-color Animated Firework Bursts */}
            {fireworksFired && (
              <div className="pointer-events-none absolute inset-x-0 top-16 flex justify-around">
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

            <div className="relative z-10 mt-12">
              <p className="font-editorial italic text-2xl font-bold text-white">
                {fireworksFired
                  ? "Selamat tahun baru bersama! 🎆"
                  : "2026 hampir berakhir."}
              </p>
              <p className="mt-2 max-w-[250px] mx-auto text-xs text-white/75 leading-relaxed">
                {fireworksFired
                  ? "Semoga tahun depan makin banyak tawa dan cerita bareng kamu."
                  : "Ketuk tombol di bawah untuk menyalakan kembang api bersama."}
              </p>
            </div>

            {/* Bottom Controls + Full-Width City Skyline Silhouette */}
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
                  Buka surat penutup →
                </button>
              )}
            </div>

            {/* Layered City Skyline Silhouette anchored to bottom edge */}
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
