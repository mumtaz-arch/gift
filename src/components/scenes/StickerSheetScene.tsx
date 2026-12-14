"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import type { GiftTemplate } from "@/data/templates";
import { soundEngine } from "@/lib/sound";

interface SheetSticker {
  id: string;
  kind: "photo" | "icon" | "pill";
  label: string;
  emoji?: string;
  photoUrl?: string;
  bg: string;
  textColor?: string;
  x: number;
  y: number;
  rotate: number;
}

export function StickerSheetScene({
  gift,
  template,
  onReplay,
}: {
  gift: GiftRecord;
  template: GiftTemplate;
  onReplay: () => void;
}) {
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replySent, setReplySent] = useState(false);
  const [replyText, setReplyText] = useState("");

  const fallbackPhotos = [
    "/scenes/rainy-night.jpg",
    "/scenes/kraft-envelope-wood.jpg",
    "/stickers/album-foto.jpg",
  ];

  const stickers: SheetSticker[] = [
    ...(gift.payload.photos.slice(0, 3).map((p, idx) => ({
      id: `photo-${idx}`,
      kind: "photo" as const,
      label: p.caption || `Foto ${idx + 1}`,
      photoUrl: p.url || fallbackPhotos[idx % fallbackPhotos.length],
      bg: "#ffffff",
      x: 24 + idx * 26,
      y: 44 + (idx % 2) * 18,
      rotate: idx === 1 ? 5 : -6,
    }))),
    {
      id: "wax",
      kind: "icon",
      label: "Segel",
      emoji: "❤️",
      bg: "#9e2a2b",
      x: 78,
      y: 26,
      rotate: 8,
    },
    {
      id: "env",
      kind: "photo",
      label: "Amplop",
      photoUrl: "/stickers/surat-bersegel.jpg",
      bg: "#d8b080",
      x: 22,
      y: 74,
      rotate: -7,
    },
    {
      id: "pill-q",
      kind: "pill",
      label: gift.payload.questionYes?.slice(0, 16) || "Selamanya 💛",
      bg: "#ffd978",
      textColor: "#2b1d52",
      x: 34,
      y: 84,
      rotate: -3,
    },
    {
      id: "pill-from",
      kind: "pill",
      label: `dari ${gift.senderName || "Aku"}`,
      bg: "#7c2238",
      textColor: "#ffffff",
      x: 72,
      y: 82,
      rotate: 4,
    },
  ];

  const placed = stickers.filter((s) => placedIds.includes(s.id));
  const remaining = stickers.filter((s) => !placedIds.includes(s.id));

  const placeSticker = (id: string) => {
    soundEngine.sparkle();
    setPlacedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const stickAll = () => {
    soundEngine.unlock();
    setPlacedIds(stickers.map((s) => s.id));
  };

  const handleDownloadPng = () => {
    soundEngine.tap();
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 960;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#fdf7ea";
    ctx.fillRect(0, 0, 720, 960);
    ctx.fillStyle = "rgba(43, 29, 82, 0.12)";
    for (let x = 28; x < 720; x += 30) {
      for (let y = 28; y < 960; y += 30) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = "#2b1d52";
    ctx.font = "bold 44px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(`Untuk ${gift.recipientName || "Kamu"}`, 360, 118);

    ctx.fillStyle = "#6c5d87";
    ctx.font = "600 22px sans-serif";
    ctx.fillText(
      `dari ${gift.senderName || "Aku"} · ${template.title.id} · 2026`,
      360,
      160
    );

    placed.forEach((s) => {
      const px = (s.x / 100) * 580 + 70;
      const py = (s.y / 100) * 620 + 210;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((s.rotate * Math.PI) / 180);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-86, -30, 172, 60, 24);
      ctx.fill();
      ctx.fillStyle = s.bg;
      ctx.beginPath();
      ctx.roundRect(-80, -24, 160, 48, 20);
      ctx.fill();
      ctx.fillStyle = s.textColor || "#2b1d52";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(`${s.emoji ? `${s.emoji} ` : ""}${s.label.slice(0, 14)}`, 0, 7);
      ctx.restore();
    });

    ctx.fillStyle = "rgba(43,29,82,0.45)";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("giftmu", 640, 920);

    const link = document.createElement("a");
    link.download = `memory-sheet-${(gift.recipientName || "kado").toLowerCase()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <motion.div
      key="closing-memory-sheet"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#394b6b] via-[#8a617a] to-[#c97e6e] px-4 pt-5 pb-4 text-center text-white"
    >
      {/* Floating Dusk Petals */}
      {[14, 34, 72, 88].map((left, idx) => (
        <motion.span
          key={left}
          animate={{ y: [-10, 560], rotate: [0, 180] }}
          transition={{ duration: 7 + idx * 1.4, repeat: Infinity, delay: idx * 1.1, ease: "linear" }}
          style={{ left: `${left}%` }}
          className="pointer-events-none absolute top-0 h-2.5 w-1.5 rounded-full bg-[#ffd4e0]/65"
        />
      ))}

      {/* Top Header */}
      <div className="relative z-10 pr-12 pl-12">
        <p className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-white/80">
          MEMORY SHEET
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-white/90 leading-snug">
          Kupas stikernya, tempelkan ke halaman ini.
        </p>
      </div>

      {/* Main Tall Dotted Cream Memory Sheet */}
      <div
        className="relative z-10 my-2 flex w-full flex-1 flex-col items-center justify-between overflow-hidden rounded-[22px] border-[3px] border-white bg-[#fdf7ea] px-4 pt-4 pb-3 text-plum shadow-[0_14px_30px_rgba(20,10,30,0.28)]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(43,29,82,0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div>
          <p className="font-editorial text-xl font-bold text-plum">
            Untuk {gift.recipientName || "Kamu"}
          </p>
          <p className="text-[10px] font-medium text-plum/55">
            dari {gift.senderName || "Aku"} · 14 Desember 2026
          </p>
        </div>

        {placed.length === 0 && (
          <p className="my-auto text-xs font-medium text-plum/35">
            Ketuk stiker di bawah untuk menempelkannya.
          </p>
        )}

        {/* Placed Stickers on the Sheet (Draggable!) */}
        {placed.map((s) => (
          <motion.div
            key={s.id}
            drag
            dragMomentum={false}
            initial={{ scale: 0, rotate: s.rotate - 16 }}
            animate={{ scale: 1, rotate: s.rotate }}
            whileDrag={{ scale: 1.12, zIndex: 30 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing touch-none"
          >
            {s.kind === "photo" ? (
              <div className="h-14 w-14 overflow-hidden rounded-lg border-[3px] border-white bg-white shadow-md flex items-center justify-center">
                {s.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.photoUrl} alt={s.label} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-2xl">{s.emoji}</span>
                )}
              </div>
            ) : s.kind === "icon" ? (
              <span
                style={{ backgroundColor: s.bg }}
                className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white text-lg shadow-md"
              >
                {s.emoji}
              </span>
            ) : (
              <span
                style={{ backgroundColor: s.bg, color: s.textColor || "#2b1d52" }}
                className="sticker-pill whitespace-nowrap rounded-full px-3 py-1 font-display text-[11px] font-black"
              >
                {s.label}
              </span>
            )}
          </motion.div>
        ))}

        <span className="self-end font-display text-[10px] font-black text-plum/35">
          giftmu
        </span>
      </div>

      {/* Dashed Sticker Tray Below Sheet */}
      <div className="relative z-10 w-full rounded-2xl border border-dashed border-white/40 bg-white/10 p-2.5 backdrop-blur-xs">
        {remaining.length === 0 ? (
          <p className="py-1 text-[11px] font-bold text-[#ffd978]">
            ✨ Semua stiker sudah tertempel manis!
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {remaining.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => placeSticker(s.id)}
                className="transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                title={s.label}
              >
                {s.kind === "photo" ? (
                  <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border-2 border-white bg-white shadow-sm">
                    {s.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.photoUrl} alt={s.label} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-base">{s.emoji}</span>
                    )}
                  </span>
                ) : s.kind === "icon" ? (
                  <span
                    style={{ backgroundColor: s.bg }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-sm shadow-sm"
                  >
                    {s.emoji}
                  </span>
                ) : (
                  <span
                    style={{ backgroundColor: s.bg, color: s.textColor || "#2b1d52" }}
                    className="inline-block rounded-full border-2 border-white px-2.5 py-0.5 font-display text-[10px] font-black shadow-sm"
                  >
                    {s.label}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Side-by-Side Buttons: Stick them all + Save image */}
      <div className="relative z-10 mt-2 flex w-full items-center gap-2">
        <button
          type="button"
          onClick={stickAll}
          className="flex-1 rounded-full bg-white/20 py-2 font-display text-xs font-extrabold text-white backdrop-blur-xs hover:bg-white/30 cursor-pointer"
        >
          Tempel semua
        </button>
        <button
          type="button"
          onClick={handleDownloadPng}
          className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#f4c6a4] py-2 font-display text-xs font-black text-plum shadow-sm hover:brightness-95 cursor-pointer"
        >
          {savedNotice ? (
            <>
              <Check className="w-3.5 h-3.5" /> Tersimpan
            </>
          ) : (
            "Simpan gambar"
          )}
        </button>
      </div>

      {/* Micro Footer Links: Read it again · Reply · GIFTMU */}
      <div className="relative z-10 mt-1.5 flex items-center justify-center gap-3 text-[10px] font-semibold text-white/75">
        <button type="button" onClick={onReplay} className="hover:text-white cursor-pointer">
          Baca lagi
        </button>
        <span>·</span>
        <button
          type="button"
          onClick={() => setReplyOpen((v) => !v)}
          className="hover:text-white cursor-pointer"
        >
          Balas
        </button>
        <span>·</span>
        <span className="font-display font-black tracking-wider text-white/60">GIFTMU</span>
      </div>

      {replyOpen && (
        <div className="absolute inset-x-4 bottom-12 z-30 rounded-2xl bg-plum/95 p-3 shadow-2xl border border-white/15">
          {replySent ? (
            <p className="text-xs font-bold text-[#9ef0c8]">
              💛 Balasan manis untuk {gift.senderName || "dia"} terkirim!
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
                placeholder={`Balas untuk ${gift.senderName || "dia"}...`}
                className="flex-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-plum focus:outline-none"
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
