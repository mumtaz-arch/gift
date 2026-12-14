"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const STEMS = [
  { id: "rose", emoji: "🌹", name: "Mawar Merah", meaning: "“Aku sayang kamu”" },
  { id: "lily", emoji: "🪷", name: "Lili Putih", meaning: "“Terima kasih selalu tulus”" },
  { id: "sun", emoji: "🌻", name: "Bunga Matahari", meaning: "“Kamu bikin hariku cerah”" },
  { id: "tulip", emoji: "🌷", name: "Tulip Merah Muda", meaning: "“Semoga selalu bahagia”" },
];

export function BouquetShopStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"door" | "pick" | "wrap" | "bloom">("door");
  const [picked, setPicked] = useState<string[]>([]);
  const [wrappedLeft, setWrappedLeft] = useState(false);
  const [wrappedRight, setWrappedRight] = useState(false);

  // Dynamic sky lighting: morning blue -> dusk amber/purple -> starry midnight
  const skyClass =
    phase === "door"
      ? "from-[#6d8b6a] to-[#4e694b]"
      : phase === "pick" && picked.length < 2
      ? "from-[#7cc4f5] via-[#a7dafc] to-[#f4e9d8]"
      : phase === "pick" || phase === "wrap"
      ? "from-[#4e387e] via-[#a85c7a] to-[#f2a973]"
      : "from-[#0c0a24] via-[#1c1646] to-[#2e2466]";

  const latestStem = STEMS.find((s) => s.id === picked[picked.length - 1]);

  return (
    <motion.div
      key="bouquet-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`flex w-full max-w-xs flex-col items-center rounded-[28px] bg-gradient-to-b ${skyClass} p-5 text-center text-white border-[3px] border-white shadow-2xl transition-all duration-700`}
    >
      {/* PHASE 1: FLORIST STOREFRONT DOOR */}
      {phase === "door" && (
        <div className="w-full space-y-4 py-2">
          <div className="mx-auto w-fit rounded-xl border-2 border-[#fff8ec] bg-[#3f2c1f] px-4 py-1.5 font-editorial text-sm font-bold text-[#ffd978]">
            Dewdrop Florist
          </div>
          <div className="mx-auto flex h-44 w-36 flex-col items-center justify-center rounded-t-full border-4 border-[#fff8ec] bg-white/15 backdrop-blur-xs">
            <span className="rounded-md bg-[#c9344c] px-2.5 py-0.5 font-display text-[10px] font-black tracking-widest text-white">
              OPEN
            </span>
            <span className="mt-2 text-3xl">💐</span>
            <p className="mt-2 px-2 text-[10px] font-bold text-white/90">
              1 pesanan spesial untuk {gift.recipientName || "Kamu"} ♥
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setPhase("pick");
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
          >
            🚪 Ketuk pintu masuk toko
          </button>
        </div>
      )}

      {/* PHASE 2: PICK 4 STEMS FROM BUCKETS */}
      {phase === "pick" && (
        <div className="w-full space-y-3">
          <span className="rounded-full bg-plum/75 px-3 py-0.5 font-display text-[10px] font-black uppercase tracking-wider">
            TANGKAI {picked.length}/{STEMS.length}
          </span>

          <div className="min-h-[68px] rounded-2xl bg-white/90 p-3 text-plum shadow-md">
            {latestStem ? (
              <>
                <p className="font-display text-xs font-black text-violet-brand">
                  {latestStem.emoji} {latestStem.name}
                </p>
                <p className="mt-1 font-editorial italic text-xs text-plum/85">
                  {latestStem.meaning}
                </p>
              </>
            ) : (
              <p className="text-xs font-bold text-plum/75 pt-2">
                Pilih bunga dari ember untuk merangkai buketmu
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {STEMS.map((stem) => {
              const isPicked = picked.includes(stem.id);
              return (
                <button
                  key={stem.id}
                  type="button"
                  disabled={isPicked}
                  onClick={() => {
                    soundEngine.sparkle();
                    const next = [...picked, stem.id];
                    setPicked(next);
                    if (next.length >= STEMS.length) {
                      setTimeout(() => setPhase("wrap"), 550);
                    }
                  }}
                  className={`rounded-2xl border-2 border-white p-3 font-display text-xs font-extrabold transition-all cursor-pointer ${
                    isPicked
                      ? "bg-white/25 text-white/60 scale-95"
                      : "bg-white text-plum hover:scale-[1.03]"
                  }`}
                >
                  <span className="text-2xl block mb-1">{stem.emoji}</span>
                  {stem.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PHASE 3: KRAFT PAPER WRAP & RIBBON */}
      {phase === "wrap" && (
        <div className="w-full space-y-4 py-2">
          <p className="font-editorial text-base font-bold text-[#fff8ec]">
            Bungkus buket dengan kertas kraft
          </p>
          <div className="relative mx-auto flex h-40 w-40 items-center justify-center rounded-3xl bg-white/15">
            <span className="text-5xl">💐</span>
            {wrappedLeft && (
              <motion.span
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: -12, opacity: 1 }}
                className="absolute bottom-2 left-4 h-20 w-16 -rotate-12 rounded-xl bg-[#b9926b] border-2 border-[#fff8ec]"
              />
            )}
            {wrappedRight && (
              <motion.span
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 12, opacity: 1 }}
                className="absolute bottom-2 right-4 h-20 w-16 rotate-12 rounded-xl bg-[#c9a37c] border-2 border-[#fff8ec]"
              />
            )}
          </div>

          {!wrappedLeft ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setWrappedLeft(true);
              }}
              className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              Lipat kertas kiri ke tengah →
            </button>
          ) : !wrappedRight ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setWrappedRight(true);
              }}
              className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              ← Lipat kertas kanan & ikat pita
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                setPhase("bloom");
              }}
              className="sticker-pill w-full rounded-full bg-[#ffb3d6] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
            >
              🌙 Lihat bunga mekar tengah malam
            </button>
          )}
        </div>
      )}

      {/* PHASE 4: MIDNIGHT BLOOM */}
      {phase === "bloom" && (
        <div className="w-full space-y-4 py-3">
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-6xl"
          >
            🌺
          </motion.div>
          <p className="font-editorial text-lg font-bold text-[#ffd978]">
            Wijaya Kusuma mekar tengah malam ✨
          </p>
          <p className="text-xs text-white/80">
            Pita bertuliskan: “{gift.recipientName || "Kamu"}, terima kasih sudah mekar di hidupku.”
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
          >
            Buka kartu ucapan →
          </button>
        </div>
      )}
    </motion.div>
  );
}
