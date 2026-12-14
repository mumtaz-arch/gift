"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function ScratchCardStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [scratched, setScratched] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Brushed metallic silver foil coating
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#cfd4da");
    grad.addColorStop(0.5, "#aeb5bd");
    grad.addColorStop(1, "#d5dade");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle diagonal foil sheen
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 6;
    for (let x = -40; x < canvas.width + 60; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - 40, canvas.height);
      ctx.stroke();
    }

    ctx.fillStyle = "#4b5563";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🪙 GOSOK LAPISAN PERAK", canvas.width / 2, canvas.height / 2 + 5);
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || won) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    setScratched((prev) => {
      const next = prev + 1;
      if (next % 6 === 0) soundEngine.tap();
      if (next >= 20 && !won) {
        setWon(true);
        soundEngine.unlock();
      }
      return next;
    });
  };

  return (
    <motion.div
      key="scratch-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#2a1c11] px-6 text-center text-white"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 18px, transparent 18px 36px)",
      }}
    >
      <span className="sticker-pill -rotate-2 rounded-full bg-[#f7c52b] px-4 py-1 font-display text-xs font-black text-plum">
        {won ? "🎉 MENANG HADIAH UTAMA!" : "KARTU GOSOK KEBERUNTUNGAN"}
      </span>

      {/* Golden-Yellow Lottery Scratch Ticket */}
      <div className="mt-5 w-full max-w-[275px] rounded-[26px] border-[4px] border-white bg-[#f7c52b] p-4 text-plum shadow-2xl">
        <p className="font-display text-[10px] font-black uppercase tracking-widest text-plum/70">
          GRAND PRIZE · UNTUK {(gift.recipientName || "KAMU").toUpperCase()}
        </p>

        {/* Scratchable Foil Window */}
        <div className="relative mt-3 h-36 w-full overflow-hidden rounded-2xl border-2 border-dashed border-plum/30 bg-[#fffdf7] flex flex-col items-center justify-center p-3">
          <div className="text-3xl tracking-widest">❤️❤️❤️</div>
          <p className="mt-1.5 font-display text-sm font-black text-[#c9344c]">
            3 HATI COCOK!
          </p>
          <p className="mt-0.5 text-[11px] font-bold text-plum/75">
            Traktiran & pelukan seumur hidup dari {gift.senderName || "Aku"}
          </p>

          <canvas
            ref={canvasRef}
            width={240}
            height={144}
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
            className={`absolute inset-0 h-full w-full touch-none cursor-pointer transition-opacity duration-500 ${
              won ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          />
        </div>

        <p className="mt-3 font-mono text-[10px] font-bold text-plum/60">
          {won
            ? "SERTIFIKAT RESMI · BERLAKU SEUMUR HIDUP"
            : `TERGOSOK ${Math.min(100, Math.round((scratched / 20) * 100))}%`}
        </p>
      </div>

      {won ? (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          type="button"
          onClick={() => {
            soundEngine.tap();
            onComplete();
          }}
          className="sticker-pill mt-6 w-full max-w-[250px] rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
        >
          Klaim & baca surat →
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={() => {
            soundEngine.unlock();
            setWon(true);
          }}
          className="mt-4 text-[11px] font-semibold text-white/65 underline cursor-pointer"
        >
          atau ketuk di sini untuk gosok otomatis
        </button>
      )}
    </motion.div>
  );
}
