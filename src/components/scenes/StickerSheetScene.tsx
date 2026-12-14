"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Download, RotateCcw, Sparkles, Check, Heart } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import type { GiftTemplate } from "@/data/templates";
import { soundEngine } from "@/lib/sound";

interface PlacedSticker {
  id: string;
  label: string;
  emoji: string;
  x: number;
  y: number;
  rotate: number;
  color: string;
}

const STICKER_PRESETS = [
  { id: "s1", emoji: "💌", label: "Untukmu", color: "#ffd978", x: 18, y: 24, rotate: -8 },
  { id: "s2", emoji: "✨", label: "Kenangan", color: "#9ef0c8", x: 74, y: 22, rotate: 6 },
  { id: "s3", emoji: "🌸", label: "Manis", color: "#ffb3d6", x: 22, y: 74, rotate: -5 },
  { id: "s4", emoji: "💛", label: "Selamanya", color: "#e8ddff", x: 76, y: 72, rotate: 9 },
  { id: "s5", emoji: "🎀", label: "Spesial", color: "#ffd978", x: 50, y: 82, rotate: -3 },
];

export function StickerSheetScene({
  gift,
  template,
  onReplay,
}: {
  gift: GiftRecord;
  template: GiftTemplate;
  onReplay: () => void;
}) {
  const [placedIds, setPlacedIds] = useState<string[]>(["s1"]);
  const [savedNotice, setSavedNotice] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replySent, setReplySent] = useState(false);
  const [replyText, setReplyText] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  const placed: PlacedSticker[] = STICKER_PRESETS.filter((s) =>
    placedIds.includes(s.id)
  );
  const remaining = STICKER_PRESETS.filter((s) => !placedIds.includes(s.id));

  const placeSticker = (id: string) => {
    soundEngine.sparkle();
    setPlacedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const stickAll = () => {
    soundEngine.unlock();
    setPlacedIds(STICKER_PRESETS.map((s) => s.id));
  };

  const handleDownloadPng = () => {
    soundEngine.tap();
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Cream dotted stationery card
    ctx.fillStyle = "#fff8ec";
    ctx.fillRect(0, 0, 720, 900);
    ctx.fillStyle = "rgba(43, 29, 82, 0.12)";
    for (let x = 28; x < 720; x += 32) {
      for (let y = 28; y < 900; y += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Header
    ctx.fillStyle = "#2b1d52";
    ctx.font = "bold 40px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(`Untuk ${gift.recipientName || "Kamu"}`, 360, 120);

    ctx.fillStyle = "#5f5082";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(
      `dari ${gift.senderName || "Aku"} · ${template.title.id} · 2026`,
      360,
      165
    );

    // Center closing message
    ctx.fillStyle = "#2b1d52";
    ctx.font = "bold 28px Georgia, serif";
    ctx.fillText(
      (gift.payload.closingNote || "Terima kasih sudah membuka kadoku.").slice(0, 42),
      360,
      430
    );

    ctx.fillStyle = "#b85c38";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText(
      (gift.payload.stickerNote || "Simpan halaman ini kapan pun kamu kangen.").slice(0, 46),
      360,
      485
    );

    // Draw placed stickers
    placed.forEach((s) => {
      const px = (s.x / 100) * 600 + 60;
      const py = (s.y / 100) * 580 + 180;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((s.rotate * Math.PI) / 180);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-78, -28, 156, 56, 28);
      ctx.fill();
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.roundRect(-72, -22, 144, 44, 22);
      ctx.fill();
      ctx.fillStyle = "#2b1d52";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(`${s.emoji} ${s.label}`, 0, 7);
      ctx.restore();
    });

    const link = document.createElement("a");
    link.download = `giftmu-${gift.recipientName || "kenangan"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <motion.div
      key="closing-sticker-sheet"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full max-w-xs flex-col items-center gap-3"
    >
      {/* Dotted Cream Keepsake Card */}
      <div
        ref={cardRef}
        className="relative w-full min-h-[250px] overflow-hidden rounded-[26px] border-[3px] border-white bg-[#fff8ec] p-5 text-center text-plum shadow-2xl"
        style={{
          backgroundImage:
            "radial-gradient(rgba(43,29,82,0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "14px 14px",
        }}
      >
        <p className="font-display text-[10px] font-extrabold uppercase tracking-wider text-plum/55">
          Untuk {gift.recipientName || "Kamu"} · dari {gift.senderName || "Aku"} · 2026
        </p>

        <div className="relative z-10 my-10 px-2">
          <p className="font-editorial text-base font-bold leading-snug text-plum">
            {gift.payload.closingNote}
          </p>
          <p className="mt-2 font-hand text-xl font-bold text-[#b85c38]">
            {gift.payload.stickerNote}
          </p>
        </div>

        {/* Placed Stickers */}
        {placed.map((s) => (
          <motion.span
            key={s.id}
            initial={{ scale: 0, rotate: s.rotate - 15 }}
            animate={{ scale: 1, rotate: s.rotate }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              backgroundColor: s.color,
            }}
            className="sticker-pill pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-0.5 font-display text-[10px] font-black text-plum whitespace-nowrap"
          >
            {s.emoji} {s.label}
          </motion.span>
        ))}
      </div>

      {/* Dashed Sticker Tray */}
      <div className="w-full rounded-2xl border-2 border-dashed border-white/30 bg-white/10 p-3 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
            {remaining.length > 0
              ? "Ketuk stiker untuk menempel"
              : "Semua stiker tertempel! ✨"}
          </span>
          {remaining.length > 0 && (
            <button
              type="button"
              onClick={stickAll}
              className="inline-flex items-center gap-1 rounded-full bg-[#ffd978] px-2.5 py-0.5 font-display text-[10px] font-black text-plum cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> Tempel semua
            </button>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {remaining.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => placeSticker(s.id)}
              style={{ backgroundColor: s.color }}
              className="sticker-pill rounded-full px-2.5 py-1 font-display text-[11px] font-black text-plum hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons: Save PNG / Reply / Replay */}
      <div className="flex w-full items-center gap-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#9ef0c8] py-2.5 font-display text-xs font-black text-plum hover:brightness-95 cursor-pointer"
        >
          {savedNotice ? (
            <>
              <Check className="w-3.5 h-3.5" /> Tersimpan!
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" /> Simpan gambar
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setReplyOpen((v) => !v)}
          className="inline-flex items-center justify-center gap-1 rounded-full bg-[#ffb3d6] px-3.5 py-2.5 font-display text-xs font-black text-plum hover:brightness-95 cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5" /> Balas
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          aria-label="Putar ulang"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {replyOpen && (
        <div className="w-full rounded-2xl bg-white/15 p-3 backdrop-blur-md">
          {replySent ? (
            <p className="text-center text-xs font-bold text-[#9ef0c8]">
              💛 Balasan manis untuk {gift.senderName || "pengirim"} terkirim!
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!replyText.trim()) return;
                soundEngine.sparkle();
                setReplySent(true);
              }}
              className="flex gap-1.5"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Tulis balasan untuk ${gift.senderName || "dia"}...`}
                className="flex-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-plum focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#ffd978] px-3.5 py-1.5 font-display text-xs font-black text-plum cursor-pointer"
              >
                Kirim
              </button>
            </form>
          )}
        </div>
      )}
    </motion.div>
  );
}
