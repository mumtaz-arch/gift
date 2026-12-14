"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const STATIONS = [
  { freq: 89.3, title: "89.3 FM · Awal Kita", note: "Pertama kali ngobrol panjang dan lupa waktu." },
  { freq: 94.7, title: "94.7 FM · Malam Hujan", note: "Obrolan receh jam 10 malam yang selalu bikin tenang." },
  { freq: 100.0, title: "100.0 FM · OUR FM", note: "Siaran spesial cuma buat kamu — terima kasih sudah hadir." },
];

export function MemoryRadioStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [freq, setFreq] = useState(88.0);
  const [foundFreqs, setFoundFreqs] = useState<number[]>([]);
  const [onAir, setOnAir] = useState(false);

  const activeStation = STATIONS.find((s) => Math.abs(s.freq - freq) <= 0.35);
  const nearestDist = Math.min(...STATIONS.map((s) => Math.abs(s.freq - freq)));
  const signalBars = nearestDist <= 0.35 ? 5 : nearestDist <= 1.2 ? 3 : nearestDist <= 2.5 ? 2 : 1;

  const updateFreq = (next: number) => {
    const clamped = Math.round(Math.max(88.0, Math.min(100.5, next)) * 10) / 10;
    setFreq(clamped);
    const hit = STATIONS.find((s) => Math.abs(s.freq - clamped) <= 0.35);
    if (hit && !foundFreqs.includes(hit.freq)) {
      soundEngine.sparkle();
      setFoundFreqs((prev) => [...prev, hit.freq]);
    } else {
      soundEngine.tap();
    }
  };

  return (
    <motion.div
      key="radio-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#19120d] px-5 text-center text-white"
    >
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2b346]">
        STASIUN DITEMUKAN {foundFreqs.length}/{STATIONS.length}
      </span>

      {/* Retro Cream & Burnt-Orange Transistor Radio */}
      <div className="mt-4 w-full max-w-[280px] rounded-[28px] border-[4px] border-white bg-[#e8dec8] p-4 text-plum shadow-2xl">
        {/* Backlit Amber Frequency Display */}
        <div className="rounded-2xl bg-[#1f1712] p-3 text-left text-[#f2b346] shadow-inner">
          <div className="flex items-center justify-between">
            <span className="font-mono text-2xl font-bold">
              {freq.toFixed(1)} <span className="text-xs">FM</span>
            </span>
            {/* Signal Strength Bars */}
            <div className="flex items-end gap-1 h-5">
              {[1, 2, 3, 4, 5].map((b) => (
                <span
                  key={b}
                  style={{ height: `${b * 3 + 3}px` }}
                  className={`w-1.5 rounded-xs ${
                    b <= signalBars ? "bg-[#9ef0c8]" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="mt-2 min-h-[34px] text-[11px] leading-snug text-[#fff3d1]">
            {activeStation
              ? `📻 ${activeStation.title}: “${activeStation.note}”`
              : "Ssshhh… geser tuner untuk cari 89.3 · 94.7 · 100.0 FM"}
          </p>
        </div>

        {/* Burnt-Orange Speaker Grille */}
        <div className="my-3.5 grid grid-cols-8 gap-1.5 rounded-xl bg-[#c84b2c] p-3">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#732312]" />
          ))}
        </div>

        {/* Interactive Frequency Tuner Slider + Quick Jump */}
        <input
          type="range"
          min={88.0}
          max={100.5}
          step={0.1}
          value={freq}
          onChange={(e) => updateFreq(parseFloat(e.target.value))}
          className="w-full accent-[#c84b2c] cursor-pointer"
        />

        <div className="mt-2.5 flex justify-between gap-1.5">
          {STATIONS.map((s) => {
            const found = foundFreqs.includes(s.freq);
            return (
              <button
                key={s.freq}
                type="button"
                onClick={() => updateFreq(s.freq)}
                className={`flex-1 rounded-full py-1 font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                  found
                    ? "bg-[#2b1d52] text-[#ffd978]"
                    : "bg-white text-plum hover:bg-[#ffd978]"
                }`}
              >
                {s.freq.toFixed(1)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Broadcast On Air Button */}
      {foundFreqs.length >= 2 && !onAir && (
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            setOnAir(true);
            updateFreq(100.0);
          }}
          className="sticker-pill mt-5 inline-flex items-center gap-2 rounded-full bg-[#c84b2c] px-6 py-2.5 font-display text-xs font-black text-white cursor-pointer"
        >
          <Radio className="w-4 h-4" /> NYALAKAN SIARAN OUR FM
        </button>
      )}

      {onAir && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 w-full max-w-[270px] space-y-3"
        >
          <div className="rounded-2xl bg-[#fff8ec] p-3 text-xs font-bold text-plum">
            🔴 ON AIR untuk {gift.recipientName || "Kamu"} — dari {gift.senderName || "Aku"} 💛
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
          >
            Buka kartu request & surat →
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
