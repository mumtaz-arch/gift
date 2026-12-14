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
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Frosted humid condensation mist with warm bokeh bleed-through
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "rgba(170, 184, 200, 0.90)");
    grad.addColorStop(0.55, "rgba(182, 186, 194, 0.91)");
    grad.addColorStop(1, "rgba(176, 168, 162, 0.93)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle warm city-light haze diffused through the fog
    const haze1 = ctx.createRadialGradient(80, 440, 10, 80, 440, 130);
    haze1.addColorStop(0, "rgba(255, 204, 138, 0.45)");
    haze1.addColorStop(1, "rgba(255, 204, 138, 0)");
    ctx.fillStyle = haze1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const haze2 = ctx.createRadialGradient(255, 480, 10, 255, 480, 120);
    haze2.addColorStop(0, "rgba(255, 178, 118, 0.38)");
    haze2.addColorStop(1, "rgba(255, 178, 118, 0)");
    ctx.fillStyle = haze2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Realistic glistening water droplet beads on the fogged glass
    for (let i = 0; i < 110; i++) {
      const rx = ((i * 89 + 17) % canvas.width);
      const ry = ((i * 67 + 29) % canvas.height);
      const rr = (i % 4) * 0.75 + 1.1;
      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(30, 42, 60, 0.14)";
      ctx.beginPath();
      ctx.arc(rx + 0.8, ry + 1.2, rr * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const getCanvasPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const wipeTo = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || cleared) return;
    const ctx = canvas.getContext("2d");
    const pos = getCanvasPos(clientX, clientY);
    if (!ctx || !pos) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 54;
    ctx.strokeStyle = "rgba(0,0,0,1)";

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.arc(pos.x, pos.y, 27, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPosRef.current = pos;

    setWipedCount((prev) => {
      const next = prev + 1;
      if (next % 10 === 0) soundEngine.tap();
      if (next >= 28 && !cleared) {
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
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#101824]"
    >
      {/* Realistic Moody Rainy Night City Bokeh Backdrop */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/scenes/rainy-night.jpg"
        alt="Rainy night window"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1320]/45 via-transparent to-[#0b1320]/55" />

      {/* Crisp Handwritten Message Revealed Behind the Condensation */}
      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        <p className="font-hand text-4xl font-bold text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.7)]">
          Untuk {gift.recipientName || "Kamu"},
        </p>
        <p className="mt-3 font-editorial italic text-lg leading-relaxed text-[#fff8ec] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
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

      {/* Full-Screen Continuous Smooth Finger-Swipe Condensation Canvas */}
      <canvas
        ref={canvasRef}
        width={340}
        height={640}
        onPointerDown={(e) => {
          isDrawingRef.current = true;
          lastPosRef.current = null;
          wipeTo(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!isDrawingRef.current) return;
          wipeTo(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          isDrawingRef.current = false;
          lastPosRef.current = null;
        }}
        onPointerLeave={() => {
          isDrawingRef.current = false;
          lastPosRef.current = null;
        }}
        className={`absolute inset-0 z-20 h-full w-full touch-none cursor-crosshair transition-opacity duration-700 ${
          cleared ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />

      {/* Minimal Bottom Prompt Matching Reference */}
      {!cleared && (
        <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex flex-col items-center gap-1 px-6 text-center">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
            USAP KACA BEREMBUN
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.sparkle();
              setCleared(true);
            }}
            className="pointer-events-auto text-[11px] font-medium text-white/85 underline underline-offset-4 drop-shadow hover:text-white cursor-pointer"
          >
            atau ketuk di sini
          </button>
        </div>
      )}
    </motion.div>
  );
}
