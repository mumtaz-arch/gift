"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function TicketFlightStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"ticket" | "takeoff" | "window">("ticket");
  const [knots, setKnots] = useState(0);
  const [shadeOpen, setShadeOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startThrottle = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      setKnots((k) => {
        const next = k + 30;
        soundEngine.pinKey();
        if (next >= 180) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          soundEngine.unlock();
          setTimeout(() => setPhase("window"), 350);
        }
        return Math.min(180, next);
      });
    }, 180);
  };

  const stopThrottle = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <motion.div
      key="ticket-flight-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`relative flex h-full w-full flex-col items-center justify-center px-5 text-center transition-colors duration-700 ${
        phase === "window"
          ? "bg-gradient-to-b from-[#2f3c6e] via-[#c77b88] to-[#f4b982] text-white"
          : "bg-[#141518] text-white"
      }`}
    >
      {/* PHASE 1: SPLIT-FLAP DEPARTURES + BOARDING PASS STUB TEAR */}
      {phase === "ticket" && (
        <div className="w-full max-w-[275px] space-y-4">
          {/* Mechanical Split-Flap Board */}
          <div className="rounded-2xl border border-white/15 bg-black p-3 font-mono text-left text-[11px] text-[#f5b942] shadow-lg">
            <div className="flex justify-between border-b border-white/10 pb-1.5">
              <span>DEPARTURES</span>
              <span>GATE: HATIMU</span>
            </div>
            <div className="mt-2 flex justify-between font-bold text-xs">
              <span>TUJUAN: RAHASIA</span>
              <span className="text-[#9ef0c8]">BOARDING</span>
            </div>
          </div>

          {/* Off-white Boarding Pass */}
          <div className="overflow-hidden rounded-2xl bg-[#faf6ee] text-left text-plum shadow-2xl">
            <div className="flex items-center justify-between bg-[#131b2e] px-4 py-2 text-white">
              <span className="font-display text-xs font-black tracking-wider">
                BOARDING PASS
              </span>
              <Plane className="w-4 h-4 text-[#ffd978]" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="heading-rubik text-2xl font-black">KITA</span>
                <span className="text-xs font-bold text-plum/40">✈︎</span>
                <span className="heading-rubik text-2xl font-black text-[#ff6b4a]">???</span>
              </div>
              <p className="mt-2 text-[11px] font-semibold text-plum/70">
                PENUMPANG: <strong>{gift.recipientName || "Kamu"} & {gift.senderName || "Aku"}</strong>
              </p>
            </div>
            <div className="border-t-2 border-dashed border-plum/25 bg-[#f2eadb] px-4 py-2.5 text-center">
              <button
                type="button"
                onClick={() => {
                  soundEngine.ribbonPull();
                  setPhase("takeoff");
                }}
                className="w-full rounded-full bg-plum py-2 font-display text-xs font-black text-white cursor-pointer"
              >
                ✂️ Sobek ujung tiket & naik pesawat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: RUNWAY THROTTLE TAKEOFF */}
      {phase === "takeoff" && (
        <div className="w-full max-w-[265px] space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#f5b942]">
            SIAP LEPAS LANDAS
          </p>
          <p className="heading-rubik text-5xl font-black text-white">
            {knots} <span className="text-base text-[#ffd978]">KNOTS</span>
          </p>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              animate={{ width: `${(knots / 180) * 100}%` }}
              className="h-full bg-gradient-to-r from-[#ffd978] to-[#ff6b4a]"
            />
          </div>
          <button
            type="button"
            onPointerDown={startThrottle}
            onPointerUp={stopThrottle}
            onPointerLeave={stopThrottle}
            className="sticker-pill w-full rounded-full bg-[#ffd978] py-3.5 font-display text-xs font-black text-plum active:scale-95 transition-transform cursor-pointer"
          >
            ✈️ TAHAN THROTTLE UNTUK TAKEOFF
          </button>
        </div>
      )}

      {/* PHASE 3: AIRPLANE CABIN WINDOW SHADE */}
      {phase === "window" && (
        <div className="w-full max-w-[260px] space-y-5">
          <p className="font-display text-[11px] font-extrabold uppercase tracking-widest text-white/90">
            {shadeOpen ? "SELAMAT MENDARAT ✨" : "DI ATAS AWAN SENJA"}
          </p>

          {/* Oval Cabin Window */}
          <div className="relative mx-auto h-52 w-40 overflow-hidden rounded-[72px] border-[8px] border-[#f4ede2] bg-gradient-to-b from-[#3f5291] via-[#d9858d] to-[#ffd29d] shadow-2xl">
            <div className="flex h-full flex-col items-center justify-center p-4 text-center">
              <span className="text-3xl">🌅</span>
              <p className="mt-2 font-hand text-xl font-bold text-white drop-shadow">
                Siap jalan berdua?
              </p>
            </div>

            {/* Pull-up Window Shade */}
            <motion.button
              type="button"
              animate={{ y: shadeOpen ? -175 : 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              onClick={() => {
                soundEngine.sparkle();
                setShadeOpen(true);
              }}
              className="absolute inset-0 flex flex-col items-center justify-end bg-[#e8dfd0] pb-4 text-plum cursor-pointer"
            >
              <span className="h-1.5 w-10 rounded-full bg-plum/30 mb-2" />
              <span className="font-display text-[10px] font-black uppercase">
                ↑ Buka tirai
              </span>
            </motion.button>
          </div>

          {shadeOpen && (
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                onComplete();
              }}
              className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
            >
              Buka kartu pos & surat →
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
