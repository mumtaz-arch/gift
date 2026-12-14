"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const STAR_NOTES = [
  "Bintang #1: Terima kasih selalu jadi penyemangatku.",
  "Bintang #2: Semoga semua mimpimu pelan-pelan terwujud.",
  "Bintang #3: Aku selalu bangga sama kamu.",
  "Bintang #4: Jangan lupa istirahat & jaga kesehatan ya 💛",
];

const HEART_POINTS = [
  { x: 50, y: 34 },
  { x: 34, y: 24 },
  { x: 20, y: 36 },
  { x: 26, y: 54 },
  { x: 50, y: 74 },
  { x: 74, y: 54 },
  { x: 80, y: 36 },
  { x: 66, y: 24 },
];

export function JarOfStarsStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [opened, setOpened] = useState(0);
  const [poured, setPoured] = useState(false);

  return (
    <motion.div
      key="jar-of-stars-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#091428] via-[#102347] to-[#1a1838] px-6 pt-14 pb-8 text-center text-white"
    >
      {/* Top Glowing Fairy Lights */}
      <div className="pointer-events-none absolute inset-x-4 top-3 flex justify-between opacity-85">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full bg-[#ffd79a] shadow-[0_0_12px_#ffd79a]"
          />
        ))}
      </div>

      <div className="relative z-10 mt-2">
        <p className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[#ffd79a]">
          {poured
            ? "RASI BINTANG HATI ✨"
            : `BINTANG KERTAS ${opened}/${STAR_NOTES.length}`}
        </p>
        <p className="mt-1.5 font-hand text-xl font-bold text-white/95 min-h-[52px]">
          {poured
            ? `Setiap bintang kulipat khusus untuk ${gift.recipientName || "Kamu"}.`
            : opened > 0
            ? STAR_NOTES[opened - 1]
            : "Ketuk toples untuk membuka bintang harapan dariku."}
        </p>
      </div>

      {/* Center: Corked Glass Jar OR Heart Constellation */}
      {!poured ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.94, rotate: -4 }}
          onClick={() => {
            soundEngine.sparkle();
            setOpened((o) => Math.min(STAR_NOTES.length, o + 1));
          }}
          className="relative z-10 flex flex-col items-center cursor-pointer"
        >
          <span className="h-5 w-16 rounded-t-md bg-[#c69964] border-2 border-[#fff8ec]" />
          <span className="h-3 w-20 rounded-full bg-[#f4a9be] -mt-1 z-10 shadow-sm" />
          <div className="relative -mt-1 flex h-40 w-32 flex-wrap content-end justify-center gap-1.5 rounded-[28px] border-[3px] border-white/60 bg-white/12 p-3 backdrop-blur-xs shadow-2xl">
            {["#ffd978", "#ff8ec4", "#9ef0c8", "#b497ff", "#ffd978", "#9ef0c8", "#ff8ec4"].map(
              (c, idx) => (
                <span
                  key={idx}
                  style={{ color: c }}
                  className="text-xl drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]"
                >
                  ★
                </span>
              )
            )}
          </div>
        </motion.button>
      ) : (
        <div className="relative z-10 h-48 w-56">
          {HEART_POINTS.map((pt, i) => (
            <motion.span
              key={i}
              initial={{ left: "50%", top: "90%", scale: 0, opacity: 0 }}
              animate={{ left: `${pt.x}%`, top: `${pt.y}%`, scale: 1.25, opacity: 1 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 180 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-xl text-[#ffd978] drop-shadow-[0_0_12px_#ffd978]"
            >
              ✦
            </motion.span>
          ))}
        </div>
      )}

      {/* Action Controls */}
      <div className="relative z-10 w-full max-w-[250px]">
        {opened < STAR_NOTES.length ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setOpened((o) => o + 1);
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
          >
            ⭐ Ambil bintang ({opened}/{STAR_NOTES.length})
          </button>
        ) : !poured ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              setPoured(true);
            }}
            className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
          >
            ✨ Tuang bintang ke langit malam!
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
          >
            Baca surat utama →
          </button>
        )}
      </div>
    </motion.div>
  );
}
