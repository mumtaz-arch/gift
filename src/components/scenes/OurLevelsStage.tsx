"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const STAGE_COINS = [
  "LVL 1: Pertama kali kenalan",
  "LVL 2: Chat nggak berhenti sampai malam",
  "LVL 3: Jalan pertama bareng kamu",
  "LVL 4: Lewati hari-hari berat bareng",
  "LVL ∞: Terus naik level berdua 💛",
];

export function OurLevelsStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"cartridge" | "play" | "cleared">("cartridge");
  const [plugged, setPlugged] = useState(false);
  const [coinIdx, setCoinIdx] = useState(0);
  const [jumping, setJumping] = useState(false);

  const handlePlug = () => {
    if (plugged) return;
    soundEngine.sealCrack();
    setPlugged(true);
    setTimeout(() => {
      soundEngine.unlock();
      setPhase("play");
    }, 600);
  };

  const handleJump = () => {
    if (jumping) return;
    soundEngine.sparkle();
    setJumping(true);
    setTimeout(() => {
      setJumping(false);
      const next = coinIdx + 1;
      setCoinIdx(next);
      if (next >= STAGE_COINS.length) {
        soundEngine.unlock();
        setTimeout(() => setPhase("cleared"), 350);
      }
    }, 320);
  };

  return (
    <motion.div
      key="our-levels-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#1e132b] px-5 text-center text-white"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 18px, transparent 18px 36px)",
      }}
    >
      {/* PHASE 1: PLUG IN THE PIXEL GAME CARTRIDGE */}
      {phase === "cartridge" && (
        <div className="flex w-full max-w-[270px] flex-col items-center space-y-5">
          <p className="font-pixel text-[10px] text-[#ffd978] leading-relaxed">
            GIFTMU-8 CONSOLE
          </p>

          {/* Draggable / Tappable Cartridge */}
          <motion.button
            type="button"
            animate={plugged ? { y: 38 } : { y: [0, -6, 0] }}
            transition={plugged ? { duration: 0.35 } : { duration: 1.8, repeat: Infinity }}
            onClick={handlePlug}
            className="relative z-10 w-36 rounded-t-xl border-[3px] border-white bg-[#ff5fa2] p-3 text-center shadow-xl cursor-pointer"
          >
            <div className="rounded-md bg-[#2b1d52] px-2 py-2 font-pixel text-[8px] leading-relaxed text-[#ffd978]">
              OUR LEVELS
              <br />
              {gift.recipientName || "KAMU"} ♥
            </div>
          </motion.button>

          {/* Retro Console Slot */}
          <div className="w-56 rounded-2xl border-[3px] border-white/80 bg-[#f0e6d8] p-4 text-plum shadow-2xl">
            <div className="mx-auto h-3 w-40 rounded-full bg-[#1a1026]" />
            <div className="mt-3 flex items-center justify-between px-2">
              <span className="font-pixel text-[8px] text-plum/60">GIFTMU-8</span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  plugged ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-rose-400"
                }`}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlug}
            className="font-pixel text-[9px] text-white/80 underline underline-offset-4 cursor-pointer"
          >
            {plugged ? "MEMUAT GAME..." : "KETUK KASET UNTUK PASANG"}
          </button>
        </div>
      )}

      {/* PHASE 2: PLAYABLE 8-BIT JUMPER */}
      {phase === "play" && (
        <div className="flex w-full max-w-[275px] flex-col items-center space-y-4">
          <div className="flex w-full items-center justify-between font-pixel text-[9px] text-[#ffd978]">
            <span>LEVEL {Math.min(coinIdx + 1, 5)}</span>
            <span>🪙 {coinIdx}/{STAGE_COINS.length}</span>
          </div>

          {/* CRT Pixel Screen */}
          <div className="relative h-52 w-full overflow-hidden rounded-2xl border-[4px] border-[#4b3869] bg-[#0f0a1e] p-4 shadow-inner">
            <p className="font-pixel text-[9px] leading-relaxed text-[#9ef0c8]">
              {STAGE_COINS[Math.min(coinIdx, STAGE_COINS.length - 1)]}
            </p>

            {/* Floating Pixel Coin */}
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="absolute right-10 top-16 text-2xl"
            >
              🪙
            </motion.span>

            {/* Jumping Pixel Character */}
            <motion.div
              animate={{ y: jumping ? -56 : 0, x: jumping ? 32 : 0 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-8 left-10 text-3xl"
            >
              👾
            </motion.div>

            {/* Pixel Ground */}
            <div className="absolute inset-x-0 bottom-0 h-7 border-t-4 border-[#9ef0c8] bg-[#2a1f4d]" />
          </div>

          <button
            type="button"
            onClick={handleJump}
            className="sticker-pill w-full rounded-xl bg-[#d4b038] py-3 font-pixel text-[11px] text-plum active:scale-95 transition-transform cursor-pointer"
          >
            LOMPAT & AMBIL KOIN ▶
          </button>
        </div>
      )}

      {/* PHASE 3: LEVEL INFINITY CLEARED */}
      {phase === "cleared" && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex w-full max-w-[270px] flex-col items-center space-y-4"
        >
          <span className="font-pixel text-2xl text-[#ffd978]">LEVEL ∞</span>
          <p className="font-pixel text-[10px] leading-relaxed text-[#9ef0c8]">
            ALL LEVELS CLEARED!
          </p>
          <p className="text-xs text-white/80 leading-relaxed">
            Setiap stage bareng {gift.recipientName || "Kamu"} selalu jadi level favoritku.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
          >
            Buka surat & kenangan →
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
