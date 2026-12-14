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
      className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pt-16 pb-10 text-center transition-colors duration-700 ${
        isBright ? "bg-[#f5efe6] text-plum" : "bg-[#0c0a0e] text-white"
      }`}
    >
      {/* Draped Glowing Fairy Lights Garland when Bright */}
      {isBright && (
        <svg
          viewBox="0 0 360 70"
          className="pointer-events-none absolute inset-x-0 top-0 w-full"
          aria-hidden="true"
        >
          <path
            d="M0 16 Q90 58 180 26 Q270 58 360 16"
            fill="none"
            stroke="#c4a47c"
            strokeWidth="2"
          />
          {[45, 95, 145, 215, 265, 315].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy={i % 2 === 0 ? 38 : 30}
              r="5.5"
              fill={i % 2 === 0 ? "#ffd978" : "#ff8ec4"}
            />
          ))}
        </svg>
      )}

      {/* Header Narration */}
      <div className="relative z-10 mt-4">
        <p
          className={`font-editorial italic text-xl font-bold leading-snug ${
            isBright ? "text-plum" : "text-[#ffd978]"
          }`}
        >
          {phase === "light" && "Sengaja lampunya dimatikan dulu…"}
          {phase === "blow" && `Buat permohonan untuk ${gift.recipientName || "Kamu"} ✨`}
          {phase === "cut" && "Lampunya nyala! Potong kuenya 🎂"}
          {phase === "done" && "Selamat ulang tahun!! 🎉"}
        </p>
      </div>

      {/* Interactive Layered Cake on Wooden Table */}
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
        className="relative z-10 flex flex-col items-center select-none"
      >
        {phase === "blow" && (
          <span className="pointer-events-none absolute -top-10 h-44 w-44 rounded-full bg-[#ffb547]/35 blur-3xl" />
        )}

        <div className="relative z-10 flex items-end gap-4">
          {Array.from({ length: TOTAL_CANDLES }).map((_, i) => {
            const isLit =
              (phase === "light" && i < litCount) ||
              (phase === "blow" && i >= blownCount);
            const isSmoky = phase === "blow" && i < blownCount;
            return (
              <div key={i} className="flex flex-col items-center">
                <div className="h-8 flex items-end justify-center">
                  {isLit ? (
                    <motion.div
                      animate={{ scale: [1, 1.18, 0.94, 1] }}
                      transition={{ duration: 0.65, repeat: Infinity }}
                    >
                      <Flame className="w-7 h-7 text-[#ff8b2e] fill-[#ffd978]" />
                    </motion.div>
                  ) : isSmoky ? (
                    <span className="text-sm opacity-60">💨</span>
                  ) : null}
                </div>
                <span className="h-12 w-4 rounded-t-sm border border-white/70 bg-gradient-to-b from-[#ff8ec4] to-[#ffd978]" />
              </div>
            );
          })}
        </div>

        <div className="relative mt-0.5 flex items-center justify-center">
          <motion.div
            animate={sliced ? { x: -10, rotate: -3 } : {}}
            className="h-16 w-28 rounded-l-2xl bg-[#6e3f2a] border-t-[7px] border-[#fff5e4] shadow-lg"
          />
          <motion.div
            animate={sliced ? { x: 10, rotate: 3 } : {}}
            className="h-16 w-28 rounded-r-2xl bg-[#6e3f2a] border-t-[7px] border-[#fff5e4] shadow-lg"
          />
          {sliced && (
            <Sparkles className="absolute w-8 h-8 text-[#ff5fa2] animate-pulse" />
          )}
        </div>
        <div className="h-3 w-60 rounded-full bg-[#d9c7b2] shadow-sm" />
      </div>

      {/* Warm Wooden Tabletop Floor at Bottom */}
      {isBright && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#d6b792] to-[#e6ccb0]" />
      )}

      {/* Phase Action Button */}
      <div className="relative z-10 w-full max-w-[260px]">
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
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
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
            💨 Tahan untuk meniup ({blownCount}/{TOTAL_CANDLES})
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
            className="sticker-pill w-full rounded-full bg-[#ff5fa2] py-3 font-display text-xs font-black text-white cursor-pointer"
          >
            🔪 Geser ke bawah / ketuk potong kue
          </button>
        )}

        {phase === "done" && (
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill w-full rounded-full bg-plum py-3 font-display text-xs font-black text-white cursor-pointer"
          >
            Buka kartu ucapan →
          </button>
        )}
      </div>
    </motion.div>
  );
}
