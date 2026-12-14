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
import { BotanicalFlowerSvg, TinBucketSvg } from "./BotanicalFlowerSvg";

export type BouquetPhase = "shop" | "make" | "wrap" | "midnight";

const PAPER_SWATCHES: Record<
  BouquetPaperColor,
  { main: string; fold: string; back: string; border: string; ribbonBg: string; ribbonFg: string }
> = {
  kraft: {
    main: "#c89f72",
    fold: "#b38759",
    back: "#9e7448",
    border: "#e8cfa9",
    ribbonBg: "#fdf8ee",
    ribbonFg: "#4a2e1c",
  },
  blush: {
    main: "#f2b8cb",
    fold: "#e49cb5",
    back: "#cf839e",
    border: "#ffe4ed",
    ribbonBg: "#ffffff",
    ribbonFg: "#7d2944",
  },
  milk: {
    main: "#f7f3eb",
    fold: "#eae2d4",
    back: "#dbd1bf",
    border: "#ffffff",
    ribbonBg: "#7d2932",
    ribbonFg: "#ffffff",
  },
  black: {
    main: "#2a2730",
    fold: "#1c1a21",
    back: "#131117",
    border: "#494354",
    ribbonBg: "#ffd978",
    ribbonFg: "#2b1d52",
  },
  lilac: {
    main: "#cbb7f7",
    fold: "#b49be8",
    back: "#9a7fd4",
    border: "#efe8ff",
    ribbonBg: "#ffffff",
    ribbonFg: "#3d2478",
  },
  sage: {
    main: "#a9c4a3",
    fold: "#90b089",
    back: "#789970",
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
            flower: "Lili Putih",
            emoji: "🪷",
            color: "#f4ede0",
            meaning: "Cintaku tulus untukmu",
            memory: "Terima kasih sudah menerima aku apa adanya.",
          },
          {
            id: "st4",
            flower: "Tulip Pink",
            emoji: "🌷",
            color: "#ff7eb3",
            meaning: "Kamu satu-satunya",
            memory: "Nggak pernah bosan ngobrol sampai tengah malam.",
          },
          {
            id: "st5",
            flower: "Lavender",
            emoji: "🪻",
            color: "#9d7cf2",
            meaning: "Tenang di dekatmu",
            memory: "Di dekatmu, dunia yang berisik mendadak tenang.",
          },
          {
            id: "st6",
            flower: "Baby's Breath",
            emoji: "🤍",
            color: "#ffffff",
            meaning: "Selamanya",
            memory: "Semoga kita terus berjalan bareng lama ya.",
          },
        ];

  const [placedStemIds, setPlacedStemIds] = useState<string[]>([]);
  const [activeStem, setActiveStem] = useState<BouquetStem | null>(null);
  const [stemSubStep, setStemSubStep] = useState<"bucket" | "trim" | "drop" | "memory">("bucket");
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
      setStemSubStep("drop");
    }, 420);
  };

  const handleDropIntoVase = () => {
    if (!activeStem) return;
    soundEngine.sparkle();
    setPlacedStemIds((prev) =>
      prev.includes(activeStem.id) ? prev : [...prev, activeStem.id]
    );
    setStemSubStep("memory");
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

  const totalSec = Math.round((midnightProgress / 100) * 180);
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
              <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#7fa07c] via-[#678764] to-[#466144] px-5 pt-0 pb-7 text-center">
                <div
                  className="h-14 w-[112%] border-b-4 border-[#fdf8ee] shadow-md"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #5c7d59 0 28px, #fdf8ee 28px 56px)",
                  }}
                />

                <div className="rounded-xl border-2 border-[#fdf8ee] bg-[#4a3222] px-5 py-2 shadow-lg">
                  <p className="font-editorial text-lg font-bold text-[#ffd978]">
                    Dewdrop Florist
                  </p>
                </div>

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
                  <span className="mt-3 rounded-md border border-white bg-[#c9344c] px-3 py-0.5 font-display text-[11px] font-black tracking-widest text-white shadow">
                    OPEN
                  </span>
                  <div className="flex items-end -space-x-4">
                    <BotanicalFlowerSvg flower="Mawar Merah" className="w-12 h-16 -rotate-12" />
                    <BotanicalFlowerSvg flower="Bunga Matahari" className="w-14 h-20" />
                    <BotanicalFlowerSvg flower="Tulip Pink" className="w-12 h-16 rotate-12" />
                  </div>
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

        {/* PHASE 2: MAKE THE BOUQUET (TIN BUCKETS -> CUTTING MAT -> DRAG INTO GLASS VASE -> MEMORY) */}
        {phase === "make" && (
          <motion.div
            key="bouquet-make"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex h-full w-full flex-col items-center justify-between px-4 pt-12 pb-5 text-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/scenes/florist-interior.jpg"
              alt="Florist workbench"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{
                backgroundColor: `rgba(26, 16, 38, ${0.24 + (placedStemIds.length / stems.length) * 0.25})`,
              }}
            />

            {/* Top Progress Pill: STEM X/6 */}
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

            {/* SUB-STEP A: 2-TIER SHELF OF GALVANIZED TIN BUCKETS WITH BOTANICAL STEMS */}
            {stemSubStep === "bucket" && (
              <div className="relative z-10 my-auto w-full max-w-[305px] space-y-2.5">
                <p className="rounded-full bg-black/50 px-3.5 py-1 font-display text-[11px] font-bold text-[#fff8ec] inline-block">
                  Tarik / ketuk tangkai dari ember ↑
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {stems.map((stem) => {
                    const done = placedStemIds.includes(stem.id);
                    return (
                      <motion.button
                        key={stem.id}
                        type="button"
                        disabled={done}
                        whileHover={!done ? { y: -5 } : {}}
                        whileTap={!done ? { scale: 0.94 } : {}}
                        onClick={() => handleSelectBucket(stem)}
                        className={`flex flex-col items-center rounded-2xl border-2 p-2 transition-all cursor-pointer ${
                          done
                            ? "border-white/15 bg-black/30 opacity-50"
                            : "border-white/80 bg-[#fcf7ea]/95 text-plum shadow-lg"
                        }`}
                      >
                        <TinBucketSvg flower={stem.flower} done={done} />
                        <span className="mt-1 font-display text-[10px] font-black leading-tight text-plum">
                          {stem.flower}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUB-STEP B: DARK GREEN GRIDDED CUTTING MAT + BOTANICAL STEM + RED SCISSORS */}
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

                <div className="relative my-5 flex h-32 items-center justify-center">
                  <span className="pointer-events-none absolute inset-y-2 right-12 border-r-2 border-dashed border-[#ffd978]" />

                  <div className="mr-4">
                    <BotanicalFlowerSvg
                      flower={activeStem.flower}
                      horizontal
                      trimmed={snipped}
                      className="w-44 h-16 drop-shadow"
                    />
                  </div>

                  {/* Draggable Red Florist Scissors */}
                  <motion.button
                    type="button"
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 72 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.y >= 26) handleSnip();
                    }}
                    onClick={handleSnip}
                    whileHover={{ scale: 1.08 }}
                    className="absolute right-6 top-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#d9383a] text-white shadow-xl cursor-grab active:cursor-grabbing touch-none"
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

            {/* SUB-STEP C: DRAG TRIMMED STEM DOWN INTO CLEAR GLASS VASE */}
            {stemSubStep === "drop" && activeStem && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 my-auto flex flex-col items-center gap-4"
              >
                <p className="rounded-full bg-black/55 px-4 py-1 font-display text-xs font-extrabold text-[#ffd978]">
                  Geser tangkai masuk ke dalam vas ↓
                </p>

                <motion.button
                  type="button"
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 95 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y >= 34) handleDropIntoVase();
                  }}
                  onClick={handleDropIntoVase}
                  whileHover={{ scale: 1.08 }}
                  className="z-20 cursor-grab active:cursor-grabbing touch-none"
                >
                  <BotanicalFlowerSvg
                    flower={activeStem.flower}
                    trimmed
                    className="w-16 h-24 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                  />
                </motion.button>

                {/* Clear Glass Vase Target */}
                <button
                  type="button"
                  onClick={handleDropIntoVase}
                  className="relative flex h-24 w-24 items-end justify-center rounded-b-3xl rounded-t-lg border-[3px] border-white/75 bg-white/20 backdrop-blur-xs shadow-xl cursor-pointer"
                >
                  <span className="h-12 w-full rounded-b-[20px] bg-sky-200/35" />
                  <span className="absolute bottom-2 font-display text-[10px] font-black text-white">
                    VAS KACA
                  </span>
                </button>
              </motion.div>
            )}

            {/* SUB-STEP D: STEM MEMORY CARD */}
            {stemSubStep === "memory" && activeStem && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 my-auto w-full max-w-[285px] rounded-[26px] border-[3px] border-white bg-[#fcf7ea] p-5 text-plum shadow-2xl"
              >
                <div className="flex justify-center">
                  <BotanicalFlowerSvg flower={activeStem.flower} trimmed className="w-12 h-16" />
                </div>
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
                    : "Lanjut tangkai berikutnya →"}
                </button>
              </motion.div>
            )}

            {/* Bottom Clear Glass Vase Showing Collected Botanical Stems */}
            <div className="relative z-10 flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold backdrop-blur-sm">
              <span>Vas kaca: {placedStemIds.length}/{stems.length} tangkai</span>
            </div>
          </motion.div>
        )}

        {/* PHASE 3: WRAP & RIBBON (BOTANICAL CONE BOUQUET + DIAGONAL PAPER FOLDS + SATIN RIBBON) */}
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

            {/* Layered Botanical Cone Bouquet */}
            <div className="relative z-10 flex h-72 w-72 items-center justify-center">
              {/* Back Paper Cone Sheet */}
              <svg
                viewBox="0 0 220 260"
                className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-2xl"
                aria-hidden="true"
              >
                <path
                  d="M42 78 L110 28 L178 78 L128 242 L92 242 Z"
                  fill={paper.back}
                  stroke={paper.border}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Fanned 6-Stem Botanical Flowers Peeking Out of the Cone */}
              <div className="relative z-10 -mt-16 flex items-end justify-center">
                {stems.slice(0, 6).map((s, idx) => {
                  const rot = (idx - 2.5) * 14;
                  const ty = Math.abs(idx - 2.5) * 6;
                  return (
                    <div
                      key={s.id}
                      style={{
                        transform: `rotate(${rot}deg) translateY(${ty}px)`,
                      }}
                      className="-mx-4"
                    >
                      <BotanicalFlowerSvg
                        flower={s.flower}
                        trimmed
                        className="w-16 h-24 drop-shadow"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Left Diagonal Wrapping Flap (Drag Right) */}
              <motion.button
                type="button"
                drag={!leftFolded ? "x" : false}
                dragConstraints={{ left: 0, right: 64 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x >= 26 && !leftFolded) {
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
                    ? { x: 22, rotate: -18 }
                    : { x: -24, rotate: -34 }
                }
                style={{
                  backgroundColor: paper.main,
                  borderColor: paper.border,
                  clipPath: "polygon(0 0, 100% 24%, 72% 100%, 16% 100%)",
                }}
                className="absolute bottom-4 left-10 z-20 h-36 w-28 border-t-[3px] shadow-xl cursor-grab active:cursor-grabbing touch-none flex items-center justify-center text-xs font-black text-white/95"
              >
                {!leftFolded && "Geser →"}
              </motion.button>

              {/* Right Diagonal Wrapping Flap (Drag Left) */}
              {leftFolded && (
                <motion.button
                  type="button"
                  drag={!rightFolded ? "x" : false}
                  dragConstraints={{ left: -64, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x <= -26 && !rightFolded) {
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
                      ? { x: -22, rotate: 18, opacity: 1 }
                      : { x: 24, rotate: 34, opacity: 1 }
                  }
                  style={{
                    backgroundColor: paper.fold,
                    borderColor: paper.border,
                    clipPath: "polygon(0 24%, 100% 0, 84% 100%, 28% 100%)",
                  }}
                  className="absolute bottom-4 right-10 z-20 h-36 w-28 border-t-[3px] shadow-xl cursor-grab active:cursor-grabbing touch-none flex items-center justify-center text-xs font-black text-white/95"
                >
                  {!rightFolded && "← Geser"}
                </motion.button>
              )}

              {/* Tied Satin Bow + Personalized Printed Ribbon Banner */}
              {ribbonTied && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 280 }}
                  style={{
                    backgroundColor: paper.ribbonBg,
                    color: paper.ribbonFg,
                  }}
                  className="sticker-pill absolute bottom-14 z-30 -rotate-2 rounded-full px-4 py-1.5 font-hand text-lg font-bold shadow-xl whitespace-nowrap"
                >
                  🎀 {gift.payload.bouquetRibbonText || `Untuk ${gift.recipientName || "Kamu"}`}
                </motion.div>
              )}
            </div>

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
