"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const COINS = [
  "Koin #1: Pertama kali kita ketawa lepas bareng",
  "Koin #2: Hal kecil yang selalu bikin aku kangen",
  "Koin #3: Semua harapan baik untuk kita ke depan",
];

export function PiggyBankStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [lampLit, setLampLit] = useState(false);
  const [coinsDropped, setCoinsDropped] = useState(0);
  const [crackProgress, setCrackProgress] = useState(0);
  const [broken, setBroken] = useState(false);
  const holdRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCrack = () => {
    if (holdRef.current || broken) return;
    holdRef.current = setInterval(() => {
      setCrackProgress((p) => {
        const next = p + 25;
        soundEngine.sealCrack();
        if (next >= 100) {
          if (holdRef.current) {
            clearInterval(holdRef.current);
            holdRef.current = null;
          }
          soundEngine.unlock();
          setBroken(true);
        }
        return Math.min(100, next);
      });
    }, 220);
  };

  const stopCrack = () => {
    if (holdRef.current) {
      clearInterval(holdRef.current);
      holdRef.current = null;
    }
  };

  return (
    <motion.div
      key="piggy-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`flex w-full max-w-xs flex-col items-center rounded-[28px] p-5 text-center transition-all duration-700 border ${
        lampLit
          ? "border-[#e0a526]/40 bg-gradient-to-b from-[#3d2817] via-[#4a2e1c] to-[#24150c] text-[#fff8ec]"
          : "border-white/10 bg-[#0f0b07] text-[#f2e3c6]"
      } shadow-2xl`}
    >
      {/* STEP 1: LIGHT THE ANTIQUE OIL LAMP */}
      {!lampLit ? (
        <div className="py-5 space-y-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setLampLit(true);
            }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#e0a526]/15 border border-[#e0a526]/40 text-5xl hover:scale-105 transition-transform cursor-pointer"
          >
            🪔
          </button>
          <p className="font-editorial italic text-base leading-relaxed text-[#f2e3c6]">
            {gift.recipientName || "Kamu"}, ada sesuatu yang menunggumu di sini. Gelap ya? Nyalakan lampunya dulu.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setLampLit(true);
            }}
            className="sticker-pill rounded-full bg-[#ffd978] px-6 py-2 font-display text-xs font-black text-plum cursor-pointer"
          >
            KETUK LAMPU MINYAK
          </button>
        </div>
      ) : (
        /* STEP 2: WOVEN BAMBOO WALL + TERRACOTTA ROOSTER PIGGY BANK */
        <div className="w-full space-y-4">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#ffd978]">
            <span>🪔 Lampu menyala</span>
            <span>🪙 {coinsDropped}/{COINS.length} koin</span>
          </div>

          <motion.div
            animate={
              crackProgress > 0 && !broken
                ? { x: [-3, 3, -3, 3, 0] }
                : broken
                ? { scale: 1.08 }
                : {}
            }
            transition={{ duration: 0.25 }}
            className="relative mx-auto flex h-36 w-full flex-col items-center justify-center rounded-2xl border border-[#e0a526]/25 bg-[#2e1c10]/70 p-4"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(224,165,38,0.06) 0 8px, transparent 8px 16px)",
            }}
          >
            <span className="text-5xl">
              {broken ? "💌" : "🐓"}
            </span>
            <p className="mt-2 font-hand text-lg text-[#ffd978]">
              {broken
                ? "Celengan pecah! Ada surat di dalamnya."
                : coinsDropped > 0
                ? COINS[coinsDropped - 1]
                : "Celengan ayam jago kenangan kita…"}
            </p>
          </motion.div>

          {coinsDropped < COINS.length ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.pinKey();
                setCoinsDropped((c) => c + 1);
              }}
              className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              🪙 Goyangkan / jatuhkan koin ({coinsDropped}/{COINS.length})
            </button>
          ) : !broken ? (
            <button
              type="button"
              onPointerDown={startCrack}
              onPointerUp={stopCrack}
              onPointerLeave={stopCrack}
              className="sticker-pill w-full rounded-full bg-[#b85c38] py-3 font-display text-xs font-black text-white active:scale-95 transition-transform cursor-pointer"
            >
              🔨 Tahan untuk memecahkan celengan ({crackProgress}%)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                onComplete();
              }}
              className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              Buka surat di dalamnya →
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
