"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const CAPSULES = [
  { id: 0, x: 18, color: "#ff8ec4", note: "Kapsul Pink: Kamu lucu banget tiap lagi cerita!" },
  { id: 1, x: 50, color: "#9ef0c8", note: "Kapsul Mint: Makasih selalu sabar & pengertian." },
  { id: 2, x: 82, color: "#ffd978", note: "Kapsul Emas: Hadiah spesial menanti di surat utama! ✨" },
];

export function ClawMachineStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [coinInserted, setCoinInserted] = useState(false);
  const [clawX, setClawX] = useState(50);
  const [grabbing, setGrabbing] = useState(false);
  const [grabbedIds, setGrabbedIds] = useState<number[]>([]);
  const [lastNote, setLastNote] = useState<string | null>(null);

  const handleGrab = () => {
    if (grabbing) return;
    soundEngine.pinKey();
    setGrabbing(true);

    setTimeout(() => {
      const target = CAPSULES.find(
        (c) => !grabbedIds.includes(c.id) && Math.abs(c.x - clawX) <= 22
      );
      if (target) {
        soundEngine.sparkle();
        setGrabbedIds((prev) => [...prev, target.id]);
        setLastNote(target.note);
      } else {
        soundEngine.error();
        setLastNote("Hampir kena! Geser capit tepat di atas kapsul ya.");
      }
      setGrabbing(false);
    }, 550);
  };

  return (
    <motion.div
      key="claw-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#21102d] px-5 text-center text-white"
    >
      <span className="font-display text-[11px] font-black uppercase tracking-[0.2em] text-[#9ef0c8]">
        KAPSUL {grabbedIds.length}/{CAPSULES.length}
      </span>

      {/* Neon Mint-Framed Claw Machine Window */}
      <div className="mt-3 w-full max-w-[275px] overflow-hidden rounded-[26px] border-[4px] border-[#9ef0c8] bg-[#140a1f] shadow-[0_0_28px_rgba(158,240,200,0.22)]">
        <div className="relative h-48 w-full overflow-hidden">
          {/* Moving Metal Claw */}
          <motion.div
            animate={{ left: `${clawX}%`, y: grabbing ? 88 : 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
          >
            <span className="h-8 w-1 bg-white/60" />
            <span className="text-2xl leading-none">🪝</span>
          </motion.div>

          {/* Pastel Gachapon Capsules at bottom */}
          <div className="absolute inset-x-0 bottom-3 h-14">
            {CAPSULES.map((c) => {
              const taken = grabbedIds.includes(c.id);
              return (
                <span
                  key={c.id}
                  style={{
                    left: `${c.x}%`,
                    backgroundColor: c.color,
                  }}
                  className={`absolute bottom-0 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white font-display text-xs font-black text-plum shadow-md transition-all ${
                    taken ? "scale-0 opacity-0" : "scale-100 opacity-100"
                  }`}
                >
                  {c.id === 2 ? "★" : "♥"}
                </span>
              );
            })}
          </div>
        </div>

        {/* Arcade Controls Panel */}
        <div className="bg-[#2c1640] p-3">
          {!coinInserted ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                setCoinInserted(true);
              }}
              className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              🪙 Masukkan koin hati untuk main
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setClawX((x) => Math.max(18, x - 32));
                }}
                className="flex h-10 w-12 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
                aria-label="Kiri"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                disabled={grabbing}
                onClick={handleGrab}
                className="flex-1 rounded-full bg-[#ff5fa2] py-2.5 font-display text-xs font-black text-white shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                {grabbing ? "CAPIT..." : "GRAB!"}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setClawX((x) => Math.min(82, x + 32));
                }}
                className="flex h-10 w-12 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
                aria-label="Kanan"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {lastNote && (
        <p className="mt-3 max-w-[270px] rounded-2xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#ffd978]">
          {lastNote}
        </p>
      )}

      {grabbedIds.length >= CAPSULES.length && (
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            onComplete();
          }}
          className="sticker-pill mt-4 w-full max-w-[250px] rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
        >
          Buka surat untuk {gift.recipientName || "Kamu"} →
        </button>
      )}
    </motion.div>
  );
}
