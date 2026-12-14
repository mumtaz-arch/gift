"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scissors, Sparkles } from "lucide-react";
import type {
  BouquetPaperColor,
  BouquetStem,
  GiftRecord,
} from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export type BouquetPhase = "shop" | "make" | "wrap" | "midnight";

const PAPER_SWATCHES: Record<
  BouquetPaperColor,
  { main: string; fold: string; border: string; ribbonBg: string; ribbonFg: string }
> = {
  kraft: {
    main: "#c59b6d",
    fold: "#b08456",
    border: "#e5cba8",
    ribbonBg: "#fdf8ee",
    ribbonFg: "#4a2e1c",
  },
  blush: {
    main: "#f2b8cb",
    fold: "#e49cb5",
    border: "#ffe4ed",
    ribbonBg: "#ffffff",
    ribbonFg: "#7d2944",
  },
  milk: {
    main: "#f7f3eb",
    fold: "#eae2d4",
    border: "#ffffff",
    ribbonBg: "#7d2932",
    ribbonFg: "#ffffff",
  },
  black: {
    main: "#2a2730",
    fold: "#1c1a21",
    border: "#494354",
    ribbonBg: "#ffd978",
    ribbonFg: "#2b1d52",
  },
  lilac: {
    main: "#cbb7f7",
    fold: "#b49be8",
    border: "#efe8ff",
    ribbonBg: "#ffffff",
    ribbonFg: "#3d2478",
  },
  sage: {
    main: "#a9c4a3",
    fold: "#90b089",
    border: "#e2f0df",
    ribbonBg: "#fdf8ee",
    ribbonFg: "#2c4727",
  },
};

export function BouquetShopStage({
  gift,
  initialPhase = "shop",
  onComplete,
}: {
  gift: GiftRecord;
  initialPhase?: BouquetPhase;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<BouquetPhase>(initialPhase);
  const [doorEntered, setDoorEntered] = useState(false);

  // Make bouquet state
  const stems: BouquetStem[] =
    gift.payload.bouquetStems && gift.payload.bouquetStems.length > 0
      ? gift.payload.bouquetStems
      : [
          {
            id: "st1",
            flower: "Mawar Merah",
            emoji: "🌹",
            color: "#e03e52",
            meaning: "Aku sayang kamu",
            memory: "Setiap hal kecil bersamamu selalu terasa hangat.",
          },
          {
            id: "st2",
            flower: "Bunga Matahari",
            emoji: "🌻",
            color: "#f4b938",
            meaning: "Kamu bikin hariku cerah",
            memory: "Senyummu selalu jadi obat paling ampuh.",
          },
          {
            id: "st3",
            flower: "Tulip Pink",
            emoji: "🌷",
            color: "#ff7eb3",
            meaning: "Kamu satu-satunya",
            memory: "Nggak pernah bosan ngobrol sampai tengah malam.",
          },
          {
            id: "st4",
            flower: "Baby's Breath",
            emoji: "🤍",
            color: "#ffffff",
            meaning: "Selamanya",
            memory: "Semoga kita terus berjalan bareng lama ya.",
          },
        ];

  const [placedStemIds, setPlacedStemIds] = useState<string[]>([]);
  const [activeStem, setActiveStem] = useState<BouquetStem | null>(null);
  const [stemSubStep, setStemSubStep] = useState<"bucket" | "trim" | "memory">("bucket");
  const [snipped, setSnipped] = useState(false);

  // Wrap & ribbon state
  const [leftFolded, setLeftFolded] = useState(false);
  const [rightFolded, setRightFolded] = useState(false);
  const [ribbonTied, setRibbonTied] = useState(false);

  // Midnight bloom press-and-hold clock (23.57 -> 00.00)
  const [midnightProgress, setMidnightProgress] = useState(0);
  const [holdingMidnight, setHoldingMidnight] = useState(false);
  const [bloomed, setBloomed] = useState(false);
  const holdRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setPhase(initialPhase);
    if (initialPhase === "shop") setDoorEntered(false);
  }, [initialPhase]);

  useEffect(() => {
    return () => {
      if (holdRef.current) clearInterval(holdRef.current);
    };
  }, []);

  const paper =
    PAPER_SWATCHES[gift.payload.bouquetPaper || "kraft"] || PAPER_SWATCHES.kraft;

  const handleSelectBucket = (stem: BouquetStem) => {
    soundEngine.tap();
    setActiveStem(stem);
    setSnipped(false);
    setStemSubStep("trim");
  };

  const handleSnip = () => {
    if (snipped || !activeStem) return;
    soundEngine.scissorsSnip();
    setSnipped(true);
    setTimeout(() => {
      soundEngine.sparkle();
      setPlacedStemIds((prev) =>
        prev.includes(activeStem.id) ? prev : [...prev, activeStem.id]
      );
      setStemSubStep("memory");
    }, 380);
  };

  const handleNextAfterMemory = () => {
    soundEngine.tap();
    setActiveStem(null);
    setStemSubStep("bucket");
    if (placedStemIds.length >= stems.length) {
      setPhase("wrap");
    }
  };

  const startMidnightHold = () => {
    if (bloomed || holdRef.current) return;
    setHoldingMidnight(true);
    soundEngine.tap();
    holdRef.current = setInterval(() => {
      setMidnightProgress((prev) => {
        const next = Math.min(100, prev + 3);
        if (next % 24 === 0 && next < 100) soundEngine.pinKey();
        if (next >= 100) {
          if (holdRef.current) {
            clearInterval(holdRef.current);
            holdRef.current = null;
          }
          setHoldingMidnight(false);
          setBloomed(true);
          soundEngine.midnightBloom();
        }
        return next;
      });
    }, 75);
  };

  const stopMidnightHold = () => {
    setHoldingMidnight(false);
    if (holdRef.current) {
      clearInterval(holdRef.current);
      holdRef.current = null;
    }
    if (!bloomed) {
      setMidnightProgress(0);
    }
  };

  // Compute digital clock display from 23.57:00 to 00.00:00
  const totalSec = Math.round((midnightProgress / 100) * 180); // 3 minutes = 180s
  const clockDisplay =
    totalSec >= 180
      ? "00.00:00"
      : `23.${String(57 + Math.floor(totalSec / 60)).padStart(2, "0")}:${String(
          totalSec % 60
        ).padStart(2, "0")}`;

  const ringR = 32;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - midnightProgress / 100);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden text-white select-none">
      <AnimatePresence mode="wait">
        {/* PHASE 1: INTO THE SHOP (STOREFRONT DOOR -> ORDER SLIP) */}
        {phase === "shop" && (
          <motion.div
            key="bouquet-shop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
          >
            {!doorEntered ? (
              /* Storybook Dewdrop Florist Storefront */
              <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#7fa07c] via-[#678764] to-[#466144] px-5 pt-0 pb-7 text-center">
                {/* Sage & Cream Striped Awning */}
                <div
                  className="h-14 w-[112%] border-b-4 border-[#fdf8ee] shadow-md"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #5c7d59 0 28px, #fdf8ee 28px 56px)",
                  }}
                />

                {/* Wooden Signboard */}
                <div className="rounded-xl border-2 border-[#fdf8ee] bg-[#4a3222] px-5 py-2 shadow-lg">
                  <p className="font-editorial text-lg font-bold text-[#ffd978]">
                    Dewdrop Florist
                  </p>
                </div>

                {/* Interactive Glass Shop Door */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    soundEngine.doorbell();
                    setDoorEntered(true);
                  }}
                  className="relative flex h-64 w-48 flex-col items-center justify-between rounded-t-[80px] border-[6px] border-[#fdf8ee] bg-gradient-to-b from-[#d8ebff]/35 via-[#f7e7cf]/30 to-[#3d291a]/50 p-5 shadow-2xl cursor-pointer"
                >
                  <span className="mt-4 rounded-md border border-white bg-[#c9344c] px-3 py-0.5 font-display text-[11px] font-black tracking-widest text-white shadow">
                    OPEN
                  </span>
                  <div className="text-4xl drop-shadow">💐</div>
                  <div className="rounded-lg bg-[#241b16]/85 px-3 py-1.5 text-[10px] font-bold text-[#ffd978]">
                    Hari ini: 1 pesanan spesial ♥
                  </div>
                </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.doorbell();
                    setDoorEntered(true);
                  }}
                  className="sticker-pill rounded-full bg-[#ffd978] px-6 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                >
                  🔔 Ketuk pintu untuk masuk
                </button>
              </div>
            ) : (
              /* Inside Shop + Order Slip on Wooden Counter */
              <motion.div
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative flex h-full w-full flex-col items-center justify-center px-5 text-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/scenes/florist-interior.jpg"
                  alt="Florist interior"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/35" />

                <p className="relative z-10 font-editorial italic text-xl font-bold text-[#fff8ec] drop-shadow">
                  Selamat datang, {gift.recipientName || "Kamu"}.
                </p>

                {/* Lined Cream Order Slip */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="relative z-10 mt-4 w-full max-w-[275px] rounded-2xl border-2 border-white bg-[#fcf7ea] p-5 text-left text-plum shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-dashed border-plum/25 pb-2">
                    <span className="font-editorial text-xs font-bold text-[#5c7d59]">
                      Dewdrop Florist
                    </span>
                    <span className="font-mono text-[10px] font-bold text-plum/50">
                      No. 0614
                    </span>
                  </div>
                  <p className="mt-2.5 font-display text-[10px] font-black uppercase tracking-widest text-plum/55">
                    SLIP PESANAN
                  </p>
                  <div className="mt-2 space-y-1 text-xs font-semibold text-plum/85">
                    <p>
                      Pemesan: <strong className="text-plum">{gift.senderName || "Aku"}</strong>
                    </p>
                    <p>
                      Untuk: <strong className="text-plum">{gift.recipientName || "Kamu"}</strong>
                    </p>
                    <p>
                      Isi: <strong>{stems.length} tangkai bunga + 1 kejutan</strong>
                    </p>
                  </div>
                  <p className="mt-3 rounded-xl bg-[#f2ead8] p-2.5 font-hand text-xl font-bold text-[#7d2932] leading-snug">
                    “{gift.payload.bouquetSlipNote || "Pilih yang paling cantik ya. Persis seperti kamu."}”
                  </p>
                </motion.div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setPhase("make");
                  }}
                  className="sticker-pill relative z-10 mt-5 w-full max-w-[250px] rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Mulai rangkai buket →
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* PHASE 2: MAKE THE BOUQUET (PULL -> CUTTING MAT SCISSORS -> VASE & MEMORY) */}
        {phase === "make" && (
          <motion.div
            key="bouquet-make"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex h-full w-full flex-col items-center justify-between px-4 pt-12 pb-6 text-center"
          >
            {/* Hand-painted florist interior with gradual dusk tinting */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/scenes/florist-interior.jpg"
              alt="Florist workbench"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{
                backgroundColor: `rgba(26, 16, 38, ${0.22 + (placedStemIds.length / stems.length) * 0.25})`,
              }}
            />

            {/* Top Progress Pill: STEM X/6 + dots */}
            <div className="relative z-10 flex items-center gap-2 rounded-full bg-plum/85 px-4 py-1.5 backdrop-blur-sm shadow">
              <span className="font-display text-[11px] font-black tracking-wider text-[#ffd978]">
                TANGKAI {Math.min(placedStemIds.length + (stemSubStep === "memory" ? 0 : 1), stems.length)}/{stems.length}
              </span>
              <div className="flex gap-1">
                {stems.map((s) => (
                  <span
                    key={s.id}
                    className={`h-2 w-2 rounded-full ${
                      placedStemIds.includes(s.id) ? "bg-[#9ef0c8]" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* SUB-STEP A: PICK STEM FROM GALVANIZED BUCKETS */}
            {stemSubStep === "bucket" && (
              <div className="relative z-10 my-auto w-full max-w-[300px] space-y-3">
                <p className="rounded-full bg-black/45 px-3 py-1 font-display text-[11px] font-bold text-[#fff8ec] inline-block">
                  Tarik / ketuk tangkai dari ember ↑
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {stems.map((stem) => {
                    const done = placedStemIds.includes(stem.id);
                    return (
                      <motion.button
                        key={stem.id}
                        type="button"
                        disabled={done}
                        whileHover={!done ? { y: -4 } : {}}
                        whileTap={!done ? { scale: 0.95 } : {}}
                        onClick={() => handleSelectBucket(stem)}
                        className={`flex flex-col items-center rounded-2xl border-2 p-2.5 transition-all cursor-pointer ${
                          done
                            ? "border-white/20 bg-black/35 opacity-55"
                            : "border-white bg-[#fcf7ea] text-plum shadow-lg"
                        }`}
                      >
                        <span className="text-2xl">{stem.emoji}</span>
                        <span className="mt-0.5 font-display text-[11px] font-black leading-tight">
                          {stem.flower}
                        </span>
                        <span className="text-[10px] font-medium opacity-70 truncate max-w-full">
                          {done ? "✓ Di vas" : stem.meaning}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUB-STEP B: DARK GREEN GRIDDED CUTTING MAT + DRAGGABLE RED SCISSORS */}
            {stemSubStep === "trim" && activeStem && (
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="relative z-10 my-auto w-full max-w-[295px] overflow-hidden rounded-[26px] border-[3px] border-white bg-[#1d4734] p-5 shadow-2xl"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                <p className="font-display text-[10px] font-black uppercase tracking-widest text-[#9ef0c8]">
                  ALAS POTONG · {activeStem.flower.toUpperCase()}
                </p>

                {/* Horizontal Stem + Vertical Dashed Trim Line + Draggable Red Scissors */}
                <div className="relative my-6 flex h-32 items-center justify-center">
                  {/* Dashed trim line */}
                  <span className="pointer-events-none absolute inset-y-2 right-14 border-r-2 border-dashed border-[#ffd978]" />

                  {/* Flower + Horizontal Stem */}
                  <div className="flex items-center">
                    <span className="text-4xl drop-shadow">{activeStem.emoji}</span>
                    <span className="h-2.5 w-24 rounded-l-full bg-[#4ca66b]" />
                    <motion.span
                      animate={snipped ? { x: 24, y: 26, rotate: 35, opacity: 0 } : {}}
                      className="h-2.5 w-10 rounded-r-full bg-[#3a8754]"
                    />
                  </div>

                  {/* Draggable Red Florist Scissors */}
                  <motion.button
                    type="button"
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 72 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.y >= 28) handleSnip();
                    }}
                    onClick={handleSnip}
                    whileHover={{ scale: 1.08 }}
                    className="absolute right-8 top-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#d9383a] text-white shadow-xl cursor-grab active:cursor-grabbing touch-none"
                    aria-label="Geser gunting untuk memotong tangkai"
                  >
                    <Scissors className="w-5 h-5 rotate-90" />
                  </motion.button>
                </div>

                <button
                  type="button"
                  onClick={handleSnip}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                >
                  ✂️ Geser gunting ke bawah / ketuk potong
                </button>
              </motion.div>
            )}

            {/* SUB-STEP C: STEM MEMORY CARD */}
            {stemSubStep === "memory" && activeStem && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 my-auto w-full max-w-[285px] rounded-[26px] border-[3px] border-white bg-[#fcf7ea] p-5 text-plum shadow-2xl"
              >
                <span className="text-3xl">{activeStem.emoji}</span>
                <p className="mt-1 font-display text-xs font-black uppercase tracking-wider text-violet-brand">
                  {activeStem.flower} · “{activeStem.meaning}”
                </p>
                {activeStem.photoUrl && (
                  <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border-2 border-white shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeStem.photoUrl}
                      alt={activeStem.flower}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <p className="mt-3 font-hand text-2xl font-bold leading-snug text-[#4a2e1c]">
                  “{activeStem.memory}”
                </p>
                <button
                  type="button"
                  onClick={handleNextAfterMemory}
                  className="mt-5 w-full rounded-full bg-plum py-2.5 font-display text-xs font-black text-white cursor-pointer"
                >
                  {placedStemIds.length >= stems.length
                    ? "Waktunya bungkus buket →"
                    : "Masukkan ke vas & lanjut →"}
                </button>
              </motion.div>
            )}

            {/* Bottom Vase Counter */}
            <div className="relative z-10 flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold backdrop-blur-sm">
              <span>🏺 Vas:</span>
              {placedStemIds.length === 0 ? (
                <span className="opacity-70">masih kosong</span>
              ) : (
                placedStemIds.map((id) => {
                  const st = stems.find((s) => s.id === id);
                  return <span key={id}>{st?.emoji}</span>;
                })
              )}
            </div>
          </motion.div>
        )}

        {/* PHASE 3: WRAP & RIBBON (LEFT SWIPE -> RIGHT SWIPE -> TIE RIBBON) */}
        {phase === "wrap" && (
          <motion.div
            key="bouquet-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex h-full w-full flex-col items-center justify-between px-5 pt-14 pb-7 text-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/scenes/florist-interior.jpg"
              alt="Dusk florist counter"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#21132e]/55" />

            <div className="relative z-10">
              <p className="font-editorial italic text-xl font-bold text-[#ffd978]">
                {ribbonTied ? "Buketnya selesai! 💐" : "Waktunya membungkus buket."}
              </p>
            </div>

            {/* Interactive Bouquet + Draggable Left/Right Kraft Flaps + Ribbon */}
            <div className="relative z-10 flex h-64 w-64 items-center justify-center">
              {/* Bouquet Stems Cluster */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex flex-wrap justify-center gap-1 max-w-[140px] text-4xl drop-shadow-lg">
                  {stems.slice(0, 6).map((s) => (
                    <span key={s.id}>{s.emoji}</span>
                  ))}
                </div>
                <div className="h-24 w-10 rounded-b-xl bg-[#4a8f5c]/90 -mt-2" />
              </div>

              {/* Left Wrapping Flap (Swipe Right) */}
              <motion.button
                type="button"
                drag={!leftFolded ? "x" : false}
                dragConstraints={{ left: 0, right: 64 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x >= 28 && !leftFolded) {
                    soundEngine.paperFold();
                    setLeftFolded(true);
                  }
                }}
                onClick={() => {
                  if (!leftFolded) {
                    soundEngine.paperFold();
                    setLeftFolded(true);
                  }
                }}
                animate={
                  leftFolded
                    ? { x: 26, rotate: -14, scale: 1 }
                    : { x: -24, rotate: -26 }
                }
                style={{
                  backgroundColor: paper.main,
                  borderColor: paper.border,
                }}
                className="absolute bottom-3 left-6 z-20 h-36 w-24 rounded-2xl border-[3px] shadow-xl cursor-grab active:cursor-grabbing touch-none flex items-center justify-center text-xs font-black text-white/90"
              >
                {!leftFolded && "Geser →"}
              </motion.button>

              {/* Right Wrapping Flap (Swipe Left) */}
              {leftFolded && (
                <motion.button
                  type="button"
                  drag={!rightFolded ? "x" : false}
                  dragConstraints={{ left: -64, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x <= -28 && !rightFolded) {
                      soundEngine.paperFold();
                      setRightFolded(true);
                    }
                  }}
                  onClick={() => {
                    if (!rightFolded) {
                      soundEngine.paperFold();
                      setRightFolded(true);
                    }
                  }}
                  initial={{ x: 40, opacity: 0 }}
                  animate={
                    rightFolded
                      ? { x: -26, rotate: 14, opacity: 1 }
                      : { x: 24, rotate: 26, opacity: 1 }
                  }
                  style={{
                    backgroundColor: paper.fold,
                    borderColor: paper.border,
                  }}
                  className="absolute bottom-3 right-6 z-20 h-36 w-24 rounded-2xl border-[3px] shadow-xl cursor-grab active:cursor-grabbing touch-none flex items-center justify-center text-xs font-black text-white/90"
                >
                  {!rightFolded && "← Geser"}
                </motion.button>
              )}

              {/* Tied Personalized Satin Ribbon Banner */}
              {ribbonTied && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 280 }}
                  style={{
                    backgroundColor: paper.ribbonBg,
                    color: paper.ribbonFg,
                  }}
                  className="sticker-pill absolute bottom-12 z-30 -rotate-2 rounded-full px-4 py-1.5 font-hand text-lg font-bold shadow-xl whitespace-nowrap"
                >
                  🎀 {gift.payload.bouquetRibbonText || `Untuk ${gift.recipientName || "Kamu"}`}
                </motion.div>
              )}
            </div>

            {/* Bottom Wrap Gesture Prompt */}
            <div className="relative z-10 w-full max-w-[265px]">
              {!leftFolded ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.paperFold();
                    setLeftFolded(true);
                  }}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Geser kertas kiri ke tengah →
                </button>
              ) : !rightFolded ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.paperFold();
                    setRightFolded(true);
                  }}
                  className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  ← Sekarang geser kertas kanan
                </button>
              ) : !ribbonTied ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.ribbonPull();
                    setRibbonTied(true);
                  }}
                  className="sticker-pill w-full rounded-full bg-[#ffb3d6] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  🎀 Lingkarkan / ketuk untuk ikat pita
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.sparkle();
                    setPhase("midnight");
                  }}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Tunggu satu bunga lagi… →
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* PHASE 4: QUEEN OF THE NIGHT (23.57 -> 00.00 PRESS & HOLD BLOOM) */}
        {phase === "midnight" && (
          <motion.div
            key="bouquet-midnight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#09081b] px-5 pt-14 pb-7 text-center"
          >
            {/* Hand-painted Midnight Wijaya Kusuma Bloom Background */}
            <motion.img
              src="/scenes/midnight-bloom.jpg"
              alt="Queen of the night midnight bloom"
              animate={{
                scale: bloomed ? 1.12 : 1 + (midnightProgress / 100) * 0.1,
              }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08071a]/75 via-[#08071a]/25 to-[#08071a]/85" />

            {/* Top Digital Clock (23.57:00 -> 00.00:00) */}
            <div className="relative z-10">
              <span className="inline-block rounded-full border border-white/25 bg-black/45 px-4 py-1 font-mono text-sm font-bold tracking-[0.18em] text-[#ffd978] backdrop-blur-sm">
                {bloomed ? "✨ MEKAR 00.00" : clockDisplay}
              </span>
              <p className="mt-2 font-editorial italic text-base text-white/90 drop-shadow">
                {bloomed
                  ? "Wijaya Kusuma mekar tepat tengah malam."
                  : "Ada satu bunga yang hanya mekar sekali, tepat tengah malam."}
              </p>
            </div>

            {/* Center Finale Message (Revealed at 00.00) OR Crescent-Moon Hold Ring */}
            {bloomed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="relative z-10 w-full max-w-[285px] rounded-[26px] border border-[#ffd978]/45 bg-[#120e2b]/80 p-5 text-center backdrop-blur-md shadow-2xl"
              >
                <Sparkles className="mx-auto w-6 h-6 text-[#ffd978] mb-2" />
                <p className="font-editorial text-sm leading-relaxed text-[#fff8ec]">
                  “
                  {(
                    gift.payload.bouquetFinaleNote ||
                    "Kamu adalah Wijaya Kusuma-ku: langka, sekali seumur hidup, dan aku beruntung bisa melihatmu mekar."
                  ).replace(/\{penerima\}/gi, gift.recipientName || "Kamu")}
                  ”
                </p>
                <p className="mt-3 font-hand text-2xl font-bold text-[#ffd978]">
                  — {gift.senderName || "Aku"}
                </p>
              </motion.div>
            ) : (
              <div className="relative z-10 flex flex-col items-center">
                <button
                  type="button"
                  onPointerDown={startMidnightHold}
                  onPointerUp={stopMidnightHold}
                  onPointerLeave={stopMidnightHold}
                  onPointerCancel={stopMidnightHold}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full focus:outline-none cursor-pointer touch-none"
                  aria-label="Tekan dan tahan sampai tengah malam"
                >
                  <svg
                    width="84"
                    height="84"
                    viewBox="0 0 84 84"
                    className="pointer-events-none -rotate-90 drop-shadow-[0_0_12px_rgba(255,217,120,0.7)]"
                  >
                    <circle
                      cx="42"
                      cy="42"
                      r={ringR}
                      fill="rgba(10,8,28,0.45)"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r={ringR}
                      fill="none"
                      stroke="#ffd978"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={ringC}
                      strokeDashoffset={ringOffset}
                    />
                  </svg>
                  <span className="pointer-events-none absolute text-2xl">🌙</span>
                </button>
              </div>
            )}

            {/* Bottom Prompt */}
            <div className="relative z-10 w-full max-w-[260px]">
              {bloomed ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onComplete();
                  }}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Buka lembar stiker →
                </button>
              ) : (
                <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ffd978] drop-shadow">
                  {holdingMidnight
                    ? `MENUNGGU TENGAH MALAM… ${midnightProgress}%`
                    : "TEKAN & TAHAN BULAN SAMPAI 00.00"}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
