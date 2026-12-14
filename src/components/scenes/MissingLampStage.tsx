"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const WALL_NOTES = [
  { id: "n1", x: 24, y: 28, text: "Kangen ketawa bareng kamu", rotate: -6 },
  { id: "n2", x: 74, y: 26, text: "Jangan lupa makan ya 💛", rotate: 5 },
  { id: "n3", x: 28, y: 72, text: "Hitung mundur ketemu lagi", rotate: 4 },
  { id: "n4", x: 72, y: 70, text: "Kamu selalu di pikiranku", rotate: -5 },
];

export function MissingLampStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [lightsOn, setLightsOn] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lightsOn) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });

    WALL_NOTES.forEach((n) => {
      const dist = Math.hypot(n.x - x, n.y - y);
      if (dist < 18 && !foundIds.includes(n.id)) {
        soundEngine.sparkle();
        setFoundIds((prev) => (prev.includes(n.id) ? prev : [...prev, n.id]));
      }
    });
  };

  return (
    <motion.div
      key="lamp-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full max-w-xs flex-col items-center text-center"
    >
      <div className="mb-2 flex w-full items-center justify-between px-1">
        <span className="font-display text-[10px] font-black uppercase tracking-widest text-[#ffd978]">
          {lightsOn
            ? "Lampu kamar menyala ✨"
            : `${foundIds.length}/${WALL_NOTES.length} PESAN DITEMUKAN`}
        </span>
        {!lightsOn && (
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              setFoundIds(WALL_NOTES.map((n) => n.id));
              setLightsOn(true);
            }}
            className="text-[10px] font-bold text-white/70 underline cursor-pointer"
          >
            Nyalakan lampu
          </button>
        )}
      </div>

      {/* Dark Bedroom Wall with Pointer-Tracked Radial Flashlight */}
      <div
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        className={`relative h-72 w-full overflow-hidden rounded-[28px] border-2 transition-all duration-700 touch-none ${
          lightsOn
            ? "border-[#ffd978] bg-gradient-to-b from-[#3d2919] via-[#57381f] to-[#2e1c10]"
            : "border-white/15 bg-[#08080a] cursor-crosshair"
        }`}
      >
        {/* Hanging String Lights when illuminated */}
        {lightsOn && (
          <div className="pointer-events-none absolute inset-x-4 top-3 flex justify-between">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full bg-[#ffd978] shadow-[0_0_12px_#ffb547]"
              />
            ))}
          </div>
        )}

        {/* Polaroid Notes Pinned on the Wall */}
        {WALL_NOTES.map((n) => {
          const isDiscovered = lightsOn || foundIds.includes(n.id);
          return (
            <div
              key={n.id}
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transform: `translate(-50%, -50%) rotate(${n.rotate}deg)`,
              }}
              className={`absolute w-28 rounded-xl bg-[#fff8ec] p-2.5 text-plum shadow-lg transition-opacity duration-500 ${
                isDiscovered ? "opacity-100" : "opacity-15"
              }`}
            >
              <span className="mx-auto mb-1 block h-1.5 w-6 rounded-full bg-[#ff8ec4]/70" />
              <p className="font-hand text-sm font-bold leading-tight">
                {n.text}
              </p>
            </div>
          );
        })}

        {/* Radial Flashlight Spotlight Mask */}
        {!lightsOn && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle 66px at ${spot.x}% ${spot.y}%, rgba(255,220,140,0.22) 0%, rgba(8,8,10,0.92) 78%)`,
            }}
          />
        )}

        {/* Hanging Pull Cord on the Right */}
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            setFoundIds(WALL_NOTES.map((n) => n.id));
            setLightsOn((v) => !v);
          }}
          className="absolute right-3 top-0 z-20 flex flex-col items-center group cursor-pointer"
          aria-label="Tarik tali lampu"
        >
          <span className="h-20 w-[2px] bg-[#ffd978]/80 group-hover:h-24 transition-all" />
          <span className="h-4 w-4 rounded-full border-2 border-white bg-[#ffd978] shadow-md" />
        </button>
      </div>

      {lightsOn ? (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          type="button"
          onClick={() => {
            soundEngine.tap();
            onComplete();
          }}
          className="sticker-pill mt-4 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          Baca surat untuk {gift.recipientName || "Kamu"} →
        </motion.button>
      ) : (
        <p className="mt-3 text-[11px] text-white/70">
          🔦 Geser jari/kursor untuk menyenter dinding, atau tarik tali lampu di kanan!
        </p>
      )}
    </motion.div>
  );
}
