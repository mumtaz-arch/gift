"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const TRIVIA_OPTIONS = ["108 kali", "312 kali", "520 kali"];

export function YearInReviewStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [pickedTrivia, setPickedTrivia] = useState<string | null>(null);
  const [fireworksFired, setFireworksFired] = useState(false);

  return (
    <motion.div
      key="rekap-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full max-w-xs flex-col items-center text-center"
    >
      {/* Story-style segmented progress bar */}
      <div className="mb-3 flex w-full gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-[#ffd978]" : "bg-white/25"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Slide 0: Intro Collage Card */}
        {step === 0 && (
          <motion.div
            key="r0"
            initial={{ rotate: -3, opacity: 0, y: 12 }}
            animate={{ rotate: -1, opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="w-full rounded-[28px] border-[3px] border-white bg-[#e9dff8] p-6 text-plum shadow-2xl"
          >
            <span className="sticker-pill inline-block rotate-2 rounded-full bg-[#ffd978] px-3 py-0.5 font-display text-[11px] font-black text-plum">
              REKAP KITA · 2026
            </span>
            <h3 className="heading-rubik mt-4 text-3xl font-black leading-tight">
              Tahun ini, kita…
            </h3>
            <p className="mt-3 text-xs font-medium text-plum/80 leading-relaxed">
              {gift.payload.windowNote}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setStep(1);
              }}
              className="mt-6 w-full rounded-full bg-plum py-2.5 font-display text-xs font-black text-white cursor-pointer"
            >
              Mulai rekap →
            </button>
          </motion.div>
        )}

        {/* Slide 1: Interactive Guess-First Trivia */}
        {step === 1 && (
          <motion.div
            key="r1"
            initial={{ rotate: 2, opacity: 0, x: 24 }}
            animate={{ rotate: 0, opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="w-full rounded-[28px] border-[3px] border-white bg-[#fde2c8] p-5 text-plum shadow-2xl"
          >
            <p className="font-display text-[10px] font-extrabold uppercase tracking-widest text-plum/60">
              TEBAK DULU!
            </p>
            <div className="my-3 rounded-2xl bg-[#fffdf8] p-4 shadow-sm -rotate-1">
              <p className="heading-rubik text-4xl font-black text-[#5b3df5]">
                {pickedTrivia ? "312×" : "???"}
              </p>
              <p className="mt-1 text-xs font-bold text-plum/80">
                Berapa kali aku bilang kangen tahun ini?
              </p>
            </div>

            {!pickedTrivia ? (
              <div className="mt-3 flex flex-col gap-2">
                {TRIVIA_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      soundEngine.sparkle();
                      setPickedTrivia(opt);
                    }}
                    className="rounded-xl border-2 border-plum/15 bg-white py-2 font-display text-xs font-extrabold text-plum hover:bg-[#ffd978] transition-colors cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 space-y-3"
              >
                <p className="text-xs font-bold text-plum">
                  {pickedTrivia === "312 kali"
                    ? "🎯 Tepat banget! Hampir tiap hari ya."
                    : "😄 Jawabannya 312 kali — hampir tiap hari!"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setStep(2);
                  }}
                  className="w-full rounded-full bg-plum py-2.5 font-display text-xs font-black text-white cursor-pointer"
                >
                  Lihat momen #1 kita →
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Slide 2: Top #1 Moment */}
        {step === 2 && (
          <motion.div
            key="r2"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -24 }}
            className="w-full rounded-[28px] border-[3px] border-white bg-[#4636a8] p-6 text-white shadow-2xl"
          >
            <span className="inline-block rounded-full bg-[#ffd978] px-3 py-0.5 font-display text-xs font-black text-plum">
              MOMEN TERBAIK #1
            </span>
            <p className="heading-rubik mt-4 text-5xl font-black text-[#ffd978]">
              #1
            </p>
            <p className="mt-3 font-editorial text-lg font-bold leading-snug">
              Waktu bareng {gift.recipientName || "Kamu"} tanpa buru-buru.
            </p>
            <p className="mt-2 text-xs text-white/80">
              Bulan favorit: semua bulan yang ada kamu di dalamnya.
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                setStep(3);
              }}
              className="mt-6 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              Lanjut ke hitung mundur →
            </button>
          </motion.div>
        )}

        {/* Slide 3: Midnight Skyline & Fireworks */}
        {step === 3 && (
          <motion.div
            key="r3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full overflow-hidden rounded-[28px] border-2 border-white/25 bg-[#0d0a26] p-6 pb-8 text-white shadow-2xl"
          >
            {/* Moon & twinkling stars */}
            <span className="absolute right-6 top-5 h-8 w-8 rounded-full bg-[#fff2c2] shadow-[0_0_24px_#ffd978]" />
            {[15, 35, 55, 72, 24, 82].map((l, idx) => (
              <span
                key={idx}
                style={{ left: `${l}%`, top: `${12 + (idx % 3) * 14}%` }}
                className="absolute h-1 w-1 rounded-full bg-[#ffd978]"
              />
            ))}

            {/* Animated Firework Bursts */}
            {fireworksFired && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <motion.span
                    key={deg}
                    initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                    animate={{
                      scale: [0, 1.3, 0],
                      x: Math.cos((deg * Math.PI) / 180) * 78,
                      y: Math.sin((deg * Math.PI) / 180) * 78,
                      opacity: [1, 1, 0],
                    }}
                    transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.4 }}
                    className="absolute h-2.5 w-2.5 rounded-full bg-[#ffd978]"
                  />
                ))}
              </div>
            )}

            <p className="relative z-10 mt-6 font-editorial italic text-xl font-bold text-white">
              {fireworksFired
                ? "Selamat tahun baru bersama! 🎆"
                : "2026 hampir berakhir."}
            </p>
            <p className="relative z-10 mt-2 text-xs text-white/75">
              {fireworksFired
                ? "Semoga tahun depan makin banyak cerita seru bareng kamu."
                : "Nyalakan kembang api untuk menyambut tahun baru kita."}
            </p>

            {/* City Skyline Silhouette */}
            <div className="mt-6 flex items-end justify-center gap-1 opacity-75">
              {[28, 46, 36, 56, 40, 50, 30].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}px` }}
                  className="w-7 rounded-t-sm bg-[#21184a] p-1 grid grid-cols-2 gap-1"
                >
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/80 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/40 rounded-[1px]" />
                </div>
              ))}
            </div>

            {!fireworksFired ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  setFireworksFired(true);
                }}
                className="relative z-10 mt-5 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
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
                className="relative z-10 mt-5 w-full rounded-full bg-[#9ef0c8] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
              >
                Buka surat penutup →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
