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

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "rgba(214, 228, 242, 0.92)");
    grad.addColorStop(1, "rgba(176, 198, 220, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255,255,255,0.45)";
    for (let i = 0; i < 65; i++) {
      const rx = (i * 73) % canvas.width;
      const ry = (i * 59) % canvas.height;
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
    const radial = ctx.createRadialGradient(x, y, 10, x, y, 42);
    radial.addColorStop(0, "rgba(0,0,0,1)");
    radial.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, Math.PI * 2);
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden transition-colors duration-1000 ${
        cleared
          ? "bg-gradient-to-b from-[#2f3d5e] via-[#7c6487] to-[#f4b387]"
          : "bg-gradient-to-b from-[#0f1721] via-[#16202a] to-[#1f2c3a]"
      }`}
    >
      {/* Warm Blurred Street Bokeh Lights Outside */}
      <span className="pointer-events-none absolute left-8 bottom-24 h-20 w-20 rounded-full bg-[#ffb547]/40 blur-2xl" />
      <span className="pointer-events-none absolute right-8 bottom-32 h-24 w-24 rounded-full bg-[#ff7a59]/35 blur-2xl" />
      <span className="pointer-events-none absolute left-1/2 top-24 h-16 w-16 -translate-x-1/2 rounded-full bg-[#ffd978]/30 blur-2xl" />

      {/* Subtle Window Frame Mullions */}
      <span className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-black/25" />
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-black/25" />

      {/* Animated Rain Streaks */}
      {!cleared && (
        <div className="pointer-events-none absolute inset-0 opacity-40">
          {[10, 22, 36, 48, 62, 74, 86, 94].map((left, idx) => (
            <motion.span
              key={left}
              initial={{ y: -50 }}
              animate={{ y: 660 }}
              transition={{
                duration: 1.05 + (idx % 3) * 0.25,
                repeat: Infinity,
                delay: idx * 0.16,
                ease: "linear",
              }}
              style={{ left: `${left}%` }}
              className="absolute top-0 h-14 w-[1.5px] rounded-full bg-sky-200"
            />
          ))}
        </div>
      )}

      {/* Hidden Message Revealed Behind Condensation */}
      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        <p className="font-hand text-3xl font-bold text-[#ffd978]">
          Untuk {gift.recipientName || "Kamu"}
        </p>
        <p className="mt-3 font-editorial text-xl leading-relaxed text-[#fff8ec]">
          “{gift.payload.windowNote}”
        </p>

        {cleared && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={() => {
              soundEngine.tap();
              onComplete();
            }}
            className="sticker-pill mt-8 rounded-full bg-[#ffd978] px-6 py-3 font-display text-xs font-black text-plum cursor-pointer"
          >
            Buka amplop bersegel →
          </motion.button>
        )}
      </div>

      {/* Full-Screen Frosted Condensation Canvas */}
      <canvas
        ref={canvasRef}
        width={340}
        height={640}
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

      {/* Bottom Gesture Hint */}
      {!cleared && (
        <div className="absolute inset-x-0 bottom-8 z-30 flex flex-col items-center gap-2 px-6">
          {wipedCount < 5 && (
            <span className="rounded-full bg-[#16202a]/85 px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
              ☁️ Usap embun di kaca
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setCleared(true);
            }}
            className="text-[11px] font-bold text-[#16202a]/70 underline underline-offset-2 cursor-pointer"
          >
            atau ketuk di sini
          </button>
        </div>
      )}
    </motion.div>
  );
}
