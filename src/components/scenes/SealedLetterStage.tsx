"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function SealedLetterStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wipedCount, setWipedCount] = useState(0);
  const [cleared, setCleared] = useState(false);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw frosted condensation glass
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "rgba(218, 232, 245, 0.90)");
    grad.addColorStop(1, "rgba(182, 204, 224, 0.93)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle condensation droplets
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 67) % canvas.width);
      const ry = ((i * 43) % canvas.height);
      const rr = (i % 3) + 1.2;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || cleared) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    const radial = ctx.createRadialGradient(x, y, 6, x, y, 30);
    radial.addColorStop(0, "rgba(0,0,0,1)");
    radial.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    setWipedCount((prev) => {
      const next = prev + 1;
      if (next % 8 === 0) soundEngine.tap();
      if (next >= 22 && !cleared) {
        setCleared(true);
        soundEngine.sparkle();
      }
      return next;
    });
  };

  return (
    <motion.div
      key="sealed-letter-window"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex w-full max-w-xs flex-col items-center text-center"
    >
      <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ffd978]">
        {cleared ? "Hujan mulai reda ✨" : "Usap embunnya"}
      </p>

      {/* Rainy Night Window Frame */}
      <div
        className={`relative mt-3 h-72 w-full overflow-hidden rounded-[28px] border-4 border-[#2b3b4e] shadow-2xl transition-colors duration-700 ${
          cleared
            ? "bg-gradient-to-b from-[#2f3d5e] via-[#6e5a7c] to-[#f4b387]"
            : "bg-gradient-to-b from-[#111a24] via-[#16202a] to-[#1f2c3a]"
        }`}
      >
        {/* Warm Street Bokeh Lights outside window */}
        <span className="pointer-events-none absolute left-6 bottom-10 h-14 w-14 rounded-full bg-[#ffb547]/40 blur-xl" />
        <span className="pointer-events-none absolute right-8 bottom-14 h-16 w-16 rounded-full bg-[#ff7a59]/35 blur-xl" />
        <span className="pointer-events-none absolute left-1/2 top-10 h-12 w-12 -translate-x-1/2 rounded-full bg-[#ffd978]/30 blur-xl" />

        {/* Falling rain streaks */}
        {!cleared && (
          <div className="pointer-events-none absolute inset-0 opacity-35">
            {[12, 28, 46, 63, 78, 90].map((left, idx) => (
              <motion.span
                key={left}
                initial={{ y: -40 }}
                animate={{ y: 310 }}
                transition={{
                  duration: 1.1 + (idx % 3) * 0.25,
                  repeat: Infinity,
                  delay: idx * 0.18,
                  ease: "linear",
                }}
                style={{ left: `${left}%` }}
                className="absolute top-0 h-10 w-[1.5px] rounded-full bg-sky-200"
              />
            ))}
          </div>
        )}

        {/* Hidden Message Behind Mist */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
          <p className="font-hand text-2xl font-bold text-[#ffd978]">
            Untuk {gift.recipientName || "Kamu"}
          </p>
          <p className="mt-2 font-editorial text-base leading-relaxed text-[#fff8ec]">
            “{gift.payload.windowNote}”
          </p>
        </div>

        {/* Interactive Frosted Mist Canvas */}
        <canvas
          ref={canvasRef}
          width={300}
          height={288}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            wipeAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            wipeAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
          }}
          onPointerLeave={() => {
            isDrawingRef.current = false;
          }}
          className={`absolute inset-0 z-20 h-full w-full touch-none cursor-crosshair transition-opacity duration-700 ${
            cleared ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        {!cleared && wipedCount < 5 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center">
            <span className="rounded-full bg-[#16202a]/85 px-3.5 py-1 font-display text-[11px] font-bold text-white shadow">
              ☁️ Geser jarimu untuk mengusap kaca
            </span>
          </div>
        )}
      </div>

      {cleared ? (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          type="button"
          onClick={() => {
            soundEngine.tap();
            onComplete();
          }}
          className="sticker-pill mt-5 rounded-full bg-[#ffd978] px-6 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          Buka amplop bersegel →
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={() => {
            soundEngine.sparkle();
            setCleared(true);
          }}
          className="mt-3 text-[11px] font-semibold text-white/60 underline underline-offset-2 hover:text-white cursor-pointer"
        >
          atau ketuk di sini untuk bersihkan
        </button>
      )}
    </motion.div>
  );
}
