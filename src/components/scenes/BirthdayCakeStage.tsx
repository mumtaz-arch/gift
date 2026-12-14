"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function BirthdayCakeStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"light" | "blow" | "cut" | "done">("light");
  const [litCount, setLitCount] = useState(0);
  const [blownCount, setBlownCount] = useState(0);
  const [sliced, setSliced] = useState(false);
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const swipeStartY = useRef<number | null>(null);

  const TOTAL_CANDLES = 5;

  const startBlowing = () => {
    if (holdTimerRef.current) return;
    holdTimerRef.current = setInterval(() => {
      setBlownCount((prev) => {
        const next = prev + 1;
        soundEngine.tap();
        if (next >= TOTAL_CANDLES) {
          if (holdTimerRef.current) {
            clearInterval(holdTimerRef.current);
            holdTimerRef.current = null;
          }
          soundEngine.unlock();
          setTimeout(() => setPhase("cut"), 450);
        }
        return Math.min(TOTAL_CANDLES, next);
      });
    }, 240);
  };

  const stopBlowing = () => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const isBright = phase === "cut" || phase === "done";

  return (
    <motion.div
      key="cake-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`flex w-full max-w-xs flex-col items-center rounded-[28px] p-5 text-center transition-colors duration-700 ${
        isBright
          ? "bg-[#f5efe6] text-plum border-[3px] border-white shadow-2xl"
          : "bg-[#0c0a0e] text-white border border-white/15 shadow-2xl"
      }`}
    >
      <p
        className={`font-editorial italic text-base font-bold ${
          isBright ? "text-plum" : "text-[#ffd978]"
        }`}
      >
        {phase === "light" && "Sengaja lampunya dimatikan dulu…"}
        {phase === "blow" && `Buat permohonan untuk ${gift.recipientName || "Kamu"} ✨`}
        {phase === "cut" && "Lampunya nyala! Potong kuenya 🎂"}
        {phase === "done" && "Selamat ulang tahun!! 🎉"}
      </p>

      {/* Cake Visual with Ambient Halo */}
      <div
        onPointerDown={(e) => {
          if (phase === "cut") swipeStartY.current = e.clientY;
        }}
        onPointerUp={(e) => {
          if (phase === "cut" && swipeStartY.current !== null) {
            if (e.clientY - swipeStartY.current > 24) {
              soundEngine.sparkle();
              setSliced(true);
              setPhase("done");
            }
            swipeStartY.current = null;
          }
        }}
        className="relative my-6 flex flex-col items-center select-none"
      >
        {/* Warm candlelight radial halo */}
        {phase === "blow" && (
          <span className="pointer-events-none absolute -top-6 h-36 w-36 rounded-full bg-[#ffb547]/30 blur-2xl" />
        )}

        {/* Candles Row */}
        <div className="relative z-10 flex items-end gap-3.5">
          {Array.from({ length: TOTAL_CANDLES }).map((_, i) => {
            const isLit =
              (phase === "light" && i < litCount) ||
              (phase === "blow" && i >= blownCount);
            const isSmoky = phase === "blow" && i < blownCount;
            return (
              <div key={i} className="flex flex-col items-center">
                <div className="h-7 flex items-end justify-center">
                  {isLit ? (
                    <motion.div
                      animate={{ scale: [1, 1.16, 0.94, 1] }}
                      transition={{ duration: 0.65, repeat: Infinity }}
                    >
                      <Flame className="w-6 h-6 text-[#ff8b2e] fill-[#ffd978]" />
                    </motion.div>
                  ) : isSmoky ? (
                    <span className="text-xs opacity-60">💨</span>
                  ) : null}
                </div>
                <span className="h-10 w-3.5 rounded-t-sm border border-white/60 bg-gradient-to-b from-[#ff8ec4] to-[#ffd978]" />
              </div>
            );
          })}
        </div>

        {/* Layered Cake Body */}
        <div className="relative mt-0.5 flex items-center justify-center">
          <motion.div
            animate={sliced ? { x: -8, rotate: -2 } : {}}
            className="h-14 w-24 rounded-l-2xl bg-[#6e3f2a] border-t-[6px] border-[#fff5e4]"
          />
          <motion.div
            animate={sliced ? { x: 8, rotate: 2 } : {}}
            className="h-14 w-24 rounded-r-2xl bg-[#6e3f2a] border-t-[6px] border-[#fff5e4]"
          />
          {sliced && (
            <Sparkles className="absolute w-7 h-7 text-[#ff5fa2] animate-pulse" />
          )}
        </div>
        <div className="h-2.5 w-52 rounded-full bg-[#d9c7b2]" />
      </div>

      {/* Phase Controls */}
      {phase === "light" && (
        <button
          type="button"
          onClick={() => {
            soundEngine.sparkle();
            const next = litCount + 1;
            setLitCount(next);
            if (next >= TOTAL_CANDLES) {
              setTimeout(() => setPhase("blow"), 350);
            }
          }}
          className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          🕯️ Nyalakan lilin ({litCount}/{TOTAL_CANDLES})
        </button>
      )}

      {phase === "blow" && (
        <button
          type="button"
          onPointerDown={startBlowing}
          onPointerUp={stopBlowing}
          onPointerLeave={stopBlowing}
          className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum active:scale-95 transition-transform cursor-pointer"
        >
          💨 Tahan tombol ini untuk meniup ({blownCount}/{TOTAL_CANDLES})
        </button>
      )}

      {phase === "cut" && (
        <button
          type="button"
          onClick={() => {
            soundEngine.sparkle();
            setSliced(true);
            setPhase("done");
          }}
          className="sticker-pill w-full rounded-full bg-[#ff5fa2] py-2.5 font-display text-xs font-black text-white cursor-pointer"
        >
          🔪 Geser ke bawah / ketuk untuk potong kue
        </button>
      )}

      {phase === "done" && (
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onComplete();
          }}
          className="sticker-pill w-full rounded-full bg-plum py-2.5 font-display text-xs font-black text-white cursor-pointer"
        >
          Buka kartu ucapan →
        </button>
      )}
    </motion.div>
  );
}
