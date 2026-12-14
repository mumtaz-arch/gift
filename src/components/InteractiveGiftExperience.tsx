"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Heart,
  ChevronRight,
  ChevronLeft,
  Delete,
  Flame,
} from "lucide-react";
import type { GiftRecord, WrapStyle } from "@/lib/gift-storage";
import type { GiftTemplate } from "@/data/templates";
import { GiftMascotIcon } from "./BrandLogo";
import { StickerIllustration } from "./StickerIllustration";
import { soundEngine } from "@/lib/sound";

export type GiftSceneId =
  | "gift"
  | "window"
  | "seal"
  | "letter"
  | "question"
  | "photos"
  | "closing";

export const GIFT_SCENES: { id: GiftSceneId; label: string }[] = [
  { id: "gift", label: "Kado" },
  { id: "window", label: "Momen" },
  { id: "seal", label: "Segel" },
  { id: "letter", label: "Surat" },
  { id: "question", label: "Tanya" },
  { id: "photos", label: "Foto" },
  { id: "closing", label: "Stiker" },
];

const WRAP_GRADIENTS: Record<WrapStyle, string> = {
  lavender: "from-[#2b1d52] via-[#3a2570] to-[#1a1033]",
  sunny: "from-[#4a2e1c] via-[#6e4219] to-[#26160c]",
  rose: "from-[#521b3b] via-[#7a2455] to-[#290b1d]",
  mint: "from-[#123d32] via-[#1c5e4d] to-[#0a211b]",
  midnight: "from-[#121329] via-[#1f2247] to-[#090a17]",
};

interface InteractiveGiftExperienceProps {
  gift: GiftRecord;
  template: GiftTemplate;
  controlledScene?: GiftSceneId;
  onSceneChange?: (scene: GiftSceneId) => void;
  fullScreen?: boolean;
}

export function InteractiveGiftExperience({
  gift,
  template,
  controlledScene,
  onSceneChange,
  fullScreen = false,
}: InteractiveGiftExperienceProps) {
  const [internalScene, setInternalScene] = useState<GiftSceneId>("gift");
  const scene = controlledScene ?? internalScene;

  const setScene = (next: GiftSceneId) => {
    setInternalScene(next);
    onSceneChange?.(next);
  };

  const [soundOn, setSoundOn] = useState(true);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [unlocked, setUnlocked] = useState(gift.lockType === "none");
  const [wordInput, setWordInput] = useState("");

  // Scene-specific micro-interaction states
  const [wipeCount, setWipeCount] = useState(0);
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [rekapCardIdx, setRekapCardIdx] = useState(0);
  const [pixelHearts, setPixelHearts] = useState(0);
  const [sealTaps, setSealTaps] = useState(0);
  const [answeredYes, setAnsweredYes] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    soundEngine.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    setUnlocked(gift.lockType === "none");
    setPinInput("");
    setWordInput("");
    setPinError(false);
  }, [gift.lockType, gift.lockCode]);

  const handleReset = () => {
    soundEngine.tap();
    setUnlocked(gift.lockType === "none");
    setPinInput("");
    setWordInput("");
    setPinError(false);
    setWipeCount(0);
    setCandlesLit([true, true, true]);
    setRekapCardIdx(0);
    setPixelHearts(0);
    setSealTaps(0);
    setAnsweredYes(false);
    setNoOffset({ x: 0, y: 0 });
    setPhotoIdx(0);
    setScene("gift");
  };

  const handlePinDigit = (digit: string) => {
    if (unlocked) return;
    soundEngine.pinKey();
    const expected = (gift.lockCode || "1234").slice(0, 4);
    const next = (pinInput + digit).slice(0, expected.length);
    setPinInput(next);
    setPinError(false);

    if (next.length === expected.length) {
      if (next === expected) {
        soundEngine.unlock();
        setUnlocked(true);
      } else {
        soundEngine.error();
        setPinError(true);
        setTimeout(() => {
          setPinInput("");
          setPinError(false);
        }, 550);
      }
    }
  };

  const handleWordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = (gift.lockCode || "sayang").trim().toLowerCase();
    if (wordInput.trim().toLowerCase() === expected) {
      soundEngine.unlock();
      setUnlocked(true);
    } else {
      soundEngine.error();
      setPinError(true);
    }
  };

  const handlePullRibbon = () => {
    soundEngine.ribbonPull();
    setScene("window");
  };

  const bgGradient = WRAP_GRADIENTS[gift.wrapStyle] || WRAP_GRADIENTS.lavender;
  const photos = gift.payload.photos.length
    ? gift.payload.photos
    : [{ id: "empty", url: "", caption: "Kenangan manis kita" }];

  return (
    <div
      className={`relative flex flex-col overflow-hidden bg-gradient-to-b ${bgGradient} text-white select-none ${
        fullScreen
          ? "min-h-screen w-full"
          : "h-[600px] w-full rounded-[32px] border-[6px] border-plum shadow-2xl"
      }`}
    >
      {/* Top HUD controls */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-1.5">
          {GIFT_SCENES.map((s) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full transition-all ${
                s.id === scene ? "w-5 bg-[#ffd978]" : "w-1.5 bg-white/25"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Toggle sound"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 opacity-70" />
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Replay"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Scene Stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* SCENE 0: GIFT LOCK & RIBBON UNWRAP */}
          {scene === "gift" && (
            <motion.div
              key="gift"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex w-full max-w-xs flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="mb-3"
              >
                <GiftMascotIcon className="w-20 h-20 drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]" />
              </motion.div>

              <p className="font-editorial text-2xl font-bold text-[#ffd978]">
                Untuk {gift.recipientName || "Kamu"}
              </p>
              <p className="mt-1 text-xs text-white/75">
                dari <strong className="text-white">{gift.senderName || "Seseorang"}</strong>
                {!unlocked && gift.lockType !== "none"
                  ? " · buka kunci dulu ya"
                  : " · siap dibuka"}
              </p>

              {!unlocked && gift.lockType === "pin" && (
                <div className="mt-5 w-full rounded-3xl bg-white/10 p-4 backdrop-blur-md border border-white/15">
                  <div className="mb-3 flex justify-center gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.span
                        key={i}
                        animate={pinError ? { x: [-4, 4, -4, 4, 0] } : {}}
                        className={`h-3.5 w-3.5 rounded-full border-2 transition-all ${
                          pinError
                            ? "border-rose-400 bg-rose-400"
                            : i < pinInput.length
                            ? "border-[#ffd978] bg-[#ffd978] scale-110"
                            : "border-white/40 bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                  {gift.lockHint && (
                    <p className="mb-3 text-[11px] text-[#ffd978]/90 font-medium">
                      {gift.lockHint}
                    </p>
                  )}
                  <div className="grid grid-cols-3 gap-2">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => handlePinDigit(d)}
                        className="h-10 rounded-xl bg-white/12 font-display text-sm font-bold text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer"
                      >
                        {d}
                      </button>
                    ))}
                    <div />
                    <button
                      type="button"
                      onClick={() => handlePinDigit("0")}
                      className="h-10 rounded-xl bg-white/12 font-display text-sm font-bold text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer"
                    >
                      0
                    </button>
                    <button
                      type="button"
                      onClick={() => setPinInput((p) => p.slice(0, -1))}
                      className="flex h-10 items-center justify-center rounded-xl bg-white/8 text-white/80 hover:bg-white/20 cursor-pointer"
                      aria-label="Backspace"
                    >
                      <Delete className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {!unlocked && (gift.lockType === "word" || gift.lockType === "date") && (
                <form
                  onSubmit={handleWordSubmit}
                  className="mt-5 w-full rounded-3xl bg-white/10 p-4 backdrop-blur-md border border-white/15 space-y-3"
                >
                  {gift.lockHint && (
                    <p className="text-xs text-[#ffd978]">{gift.lockHint}</p>
                  )}
                  <input
                    type="text"
                    value={wordInput}
                    onChange={(e) => {
                      setWordInput(e.target.value);
                      setPinError(false);
                    }}
                    placeholder={
                      gift.lockType === "date" ? "DDMMYYYY" : "Ketik kata rahasia..."
                    }
                    className="w-full rounded-xl bg-white/15 px-3 py-2 text-center text-sm font-bold text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#ffd978]"
                  />
                  {pinError && (
                    <p className="text-xs text-rose-300">Belum pas, coba lagi ya!</p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#ffd978] py-2 font-display text-xs font-extrabold text-plum cursor-pointer"
                  >
                    Buka kunci
                  </button>
                </form>
              )}

              {unlocked && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 w-full space-y-3"
                >
                  <p className="text-xs font-semibold text-[#9ef0c8]">
                    ✨ Ketemu! Kado siap dibuka...
                  </p>
                  <button
                    type="button"
                    onClick={handlePullRibbon}
                    className="sticker-pill w-full rounded-full bg-[#ffd978] px-5 py-3 font-display text-sm font-black text-plum hover:scale-[1.02] active:scale-95 transition-transform cursor-pointer"
                  >
                    🎀 Tarik pita atau ketuk di sini
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SCENE 1: THEME-ADAPTIVE INTERACTION (MIST / CAKE / REKAP / RECEIPT / PIXEL) */}
          {scene === "window" && (
            <motion.div
              key="window"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex w-full max-w-xs flex-col items-center text-center"
            >
              {template.themeStyle === "cake" ? (
                <>
                  <p className="font-editorial text-lg font-bold text-[#ffd978]">
                    Buat permohonan, lalu tiup lilinnya 🎂
                  </p>
                  <div className="my-6 flex items-end justify-center gap-5">
                    {candlesLit.map((lit, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          if (!lit) return;
                          soundEngine.sparkle();
                          setCandlesLit((prev) =>
                            prev.map((v, idx) => (idx === i ? false : v))
                          );
                        }}
                        className="flex flex-col items-center cursor-pointer group"
                      >
                        <div className="h-9 flex items-end justify-center">
                          {lit ? (
                            <motion.div
                              animate={{ scale: [1, 1.15, 0.95, 1] }}
                              transition={{ duration: 0.7, repeat: Infinity }}
                            >
                              <Flame className="w-7 h-7 text-[#ffb547] fill-[#ffd978]" />
                            </motion.div>
                          ) : (
                            <span className="text-xs text-white/50">💨</span>
                          )}
                        </div>
                        <span className="h-14 w-5 rounded-t-md bg-gradient-to-b from-[#ff8ec4] to-[#ffd978] border-2 border-white" />
                      </button>
                    ))}
                  </div>
                  <div className="h-12 w-48 rounded-2xl bg-[#fff8ec] border-b-8 border-[#ff5fa2] shadow-lg" />
                  <p className="mt-4 text-xs text-white/75">
                    {candlesLit.some(Boolean)
                      ? "Ketuk setiap api lilin untuk meniupnya"
                      : "Yeeey! Semoga semua doamu terkabul ✨"}
                  </p>
                  {!candlesLit.some(Boolean) && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.tap();
                        setScene("seal");
                      }}
                      className="mt-5 rounded-full bg-[#ffd978] px-5 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                    >
                      Lanjut buka kado →
                    </button>
                  )}
                </>
              ) : template.themeStyle === "rekap" ? (
                <>
                  <span className="rounded-full bg-[#ffd978] px-3 py-1 font-display text-[11px] font-black text-plum">
                    REKAP KITA · #{3 - rekapCardIdx}
                  </span>
                  <motion.div
                    key={rekapCardIdx}
                    initial={{ rotate: -4, opacity: 0, scale: 0.92 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    className="mt-4 w-full rounded-3xl border-2 border-white bg-white/15 p-6 backdrop-blur-md"
                  >
                    <p className="font-display text-4xl font-black text-[#ffd978]">
                      {rekapCardIdx === 0
                        ? "365 hari"
                        : rekapCardIdx === 1
                        ? "128+ tawa"
                        : "#1 Kamu"}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-white/90">
                      {rekapCardIdx === 0
                        ? gift.payload.windowNote
                        : rekapCardIdx === 1
                        ? "Dari obrolan receh tengah malam sampai momen paling tenang."
                        : "Momen terbaik tahun ini tetap waktu bareng kamu."}
                    </p>
                  </motion.div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.sparkle();
                      if (rekapCardIdx < 2) {
                        setRekapCardIdx((i) => i + 1);
                      } else {
                        setScene("seal");
                      }
                    }}
                    className="mt-5 rounded-full bg-[#ffd978] px-5 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                  >
                    {rekapCardIdx < 2 ? "Geser kartu berikutnya →" : "Buka surat utama →"}
                  </button>
                </>
              ) : template.themeStyle === "receipt" ? (
                <>
                  <div className="w-full rounded-2xl bg-[#fffdf7] p-5 text-left text-plum font-mono text-xs shadow-xl">
                    <p className="text-center font-bold tracking-widest border-b border-dashed border-plum/30 pb-2">
                      ★ LOVE RECEIPT ★
                    </p>
                    <div className="mt-3 space-y-1.5">
                      <div className="flex justify-between">
                        <span>1x Senyum manis</span>
                        <span>∞</span>
                      </div>
                      <div className="flex justify-between">
                        <span>1x Sabar dengerin</span>
                        <span>∞</span>
                      </div>
                      <div className="flex justify-between">
                        <span>1x Peluk hangat</span>
                        <span>FREE</span>
                      </div>
                    </div>
                    <div className="mt-3 border-t border-dashed border-plum/30 pt-2 flex justify-between font-bold">
                      <span>TOTAL</span>
                      <span>TAK TERNILAI</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      setScene("seal");
                    }}
                    className="mt-5 rounded-full bg-[#ffd978] px-5 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                  >
                    Robek & lanjut baca →
                  </button>
                </>
              ) : template.themeStyle === "pixel" ? (
                <>
                  <p className="font-pixel text-[11px] text-[#9ef0c8] leading-relaxed">
                    STAGE 1: COLLECT 3 HEARTS
                  </p>
                  <div className="my-5 flex items-center gap-3">
                    {[0, 1, 2].map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          soundEngine.sparkle();
                          setPixelHearts((c) => Math.min(3, c + 1));
                        }}
                        className={`h-14 w-14 rounded-xl border-2 border-white flex items-center justify-center text-2xl transition-all cursor-pointer ${
                          i < pixelHearts
                            ? "bg-[#ff5fa2] scale-105"
                            : "bg-white/10 hover:bg-white/20"
                        }`}
                      >
                        {i < pixelHearts ? "❤️" : "🤍"}
                      </button>
                    ))}
                  </div>
                  <p className="font-pixel text-[10px] text-[#ffd978]">
                    SCORE: {pixelHearts}/3
                  </p>
                  {pixelHearts >= 3 && (
                    <button
                      type="button"
                      onClick={() => setScene("seal")}
                      className="mt-5 rounded-full bg-[#9ef0c8] px-5 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                    >
                      LEVEL CLEAR! LANJUT →
                    </button>
                  )}
                </>
              ) : (
                /* Default: Signature Misty Rainy Window wipe */
                <>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#ffd978]">
                    Jendela Berembun
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      setWipeCount((c) => Math.min(3, c + 1));
                    }}
                    className="relative mt-4 flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-white/25 bg-[#1b2238] p-5 text-center cursor-pointer"
                  >
                    <p className="font-editorial text-lg leading-relaxed text-[#fff8ec]">
                      “{gift.payload.windowNote}”
                    </p>
                    {/* Frost overlay that clears in 3 taps */}
                    <motion.div
                      animate={{ opacity: Math.max(0, 1 - wipeCount * 0.34) }}
                      className="pointer-events-none absolute inset-0 bg-white/75 backdrop-blur-md flex items-center justify-center"
                    >
                      <span className="rounded-full bg-plum/80 px-4 py-1.5 font-display text-xs font-bold text-white">
                        ☁️ Ketuk kaca untuk mengusap embun ({wipeCount}/3)
                      </span>
                    </motion.div>
                  </button>

                  {wipeCount >= 3 && (
                    <motion.button
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      type="button"
                      onClick={() => {
                        soundEngine.sparkle();
                        setScene("seal");
                      }}
                      className="mt-5 rounded-full bg-[#ffd978] px-5 py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                    >
                      Lihat amplop di dalamnya →
                    </motion.button>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* SCENE 2: WAX SEAL BREAK */}
          {scene === "seal" && (
            <motion.div
              key="seal"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              className="flex w-full max-w-xs flex-col items-center text-center"
            >
              <p className="font-editorial text-lg text-[#ffd978]">
                Ada surat tersegel untukmu
              </p>
              <div className="relative mt-6 flex h-44 w-full items-center justify-center rounded-2xl border-2 border-[#e3d2b0] bg-[#f2e3c6] shadow-xl">
                <div className="absolute inset-x-0 top-0 h-20 border-b-2 border-[#d8c198] rounded-b-[50%]" />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => {
                    soundEngine.sealCrack();
                    const next = sealTaps + 1;
                    setSealTaps(next);
                    if (next >= 2) {
                      setTimeout(() => setScene("letter"), 260);
                    }
                  }}
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#f8d7dc] bg-[#c9344c] shadow-lg cursor-pointer"
                >
                  <Heart className="w-8 h-8 text-[#ffd978] fill-[#ffd978]" />
                </motion.button>
              </div>
              <p className="mt-4 text-xs text-white/75">
                {sealTaps === 0
                  ? "Ketuk segel lilin 2x untuk membukanya"
                  : "Sekali lagi untuk memecahkan segel!"}
              </p>
            </motion.div>
          )}

          {/* SCENE 3: WARM EDITORIAL LETTER */}
          {scene === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="w-full max-w-xs"
            >
              <div className="rounded-3xl border-2 border-[#ead9b7] bg-[#fff8ec] p-5 text-left text-[#2b1d52] shadow-2xl">
                <p className="font-editorial text-lg font-bold text-[#4a2e1c] leading-snug">
                  {gift.payload.letterTitle}
                </p>
                <p className="mt-3 whitespace-pre-line text-xs sm:text-[13px] leading-relaxed text-[#4a2e1c]/90">
                  {gift.payload.letterBody}
                </p>
                <p className="mt-5 font-hand text-2xl font-bold text-[#b85c38] text-right">
                  — {gift.senderName || "Aku"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setScene("question");
                }}
                className="mt-4 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
              >
                Lanjut →
              </button>
            </motion.div>
          )}

          {/* SCENE 4: PLAYFUL QUESTION */}
          {scene === "question" && (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex w-full max-w-xs flex-col items-center text-center"
            >
              <Sparkles className="w-8 h-8 text-[#ffd978] mb-3" />
              <p className="font-editorial text-xl font-bold leading-snug text-white">
                {gift.payload.questionPrompt}
              </p>

              {!answeredYes ? (
                <div className="mt-6 flex flex-col w-full gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.sparkle();
                      setAnsweredYes(true);
                    }}
                    className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-sm font-black text-plum cursor-pointer"
                  >
                    {gift.payload.questionYes}
                  </button>

                  <motion.button
                    type="button"
                    animate={{ x: noOffset.x, y: noOffset.y }}
                    onMouseEnter={() =>
                      setNoOffset({
                        x: (Math.random() - 0.5) * 90,
                        y: (Math.random() - 0.5) * 35,
                      })
                    }
                    onClick={() =>
                      setNoOffset({
                        x: (Math.random() - 0.5) * 90,
                        y: (Math.random() - 0.5) * 35,
                      })
                    }
                    className="w-full rounded-full bg-white/12 py-2.5 font-display text-xs font-bold text-white/75 cursor-pointer"
                  >
                    {gift.payload.questionNo}
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-6 space-y-4 w-full"
                >
                  <div className="rounded-2xl bg-[#9ef0c8]/20 border border-[#9ef0c8]/50 p-4 text-sm font-bold text-[#9ef0c8]">
                    🎉 Yeay! Jawabannya sudah tersimpan di hati!
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      setScene("photos");
                    }}
                    className="w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
                  >
                    Lihat foto kenangan kita →
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SCENE 5: POLAROID PHOTOS */}
          {scene === "photos" && (
            <motion.div
              key="photos"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex w-full max-w-xs flex-col items-center"
            >
              <div className="w-full -rotate-1 rounded-2xl bg-white p-3 pb-5 text-plum shadow-2xl">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-lavender">
                  {photos[photoIdx]?.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photos[photoIdx].url}
                      alt={photos[photoIdx].caption}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <StickerIllustration
                      motif={template.motif}
                      accent={template.accent}
                      secondary={template.secondary}
                      size="md"
                    />
                  )}
                </div>
                <p className="mt-3 text-center font-hand text-xl font-bold text-plum">
                  {photos[photoIdx]?.caption || "Kenangan manis kita"}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-white/80">
                  {photoIdx + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setPhotoIdx((i) => (i + 1) % photos.length);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.sparkle();
                  setScene("closing");
                }}
                className="mt-4 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
              >
                Buka lembar stiker penutup →
              </button>
            </motion.div>
          )}

          {/* SCENE 6: KEEPSAKE STICKER SHEET */}
          {scene === "closing" && (
            <motion.div
              key="closing"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex w-full max-w-xs flex-col items-center text-center"
            >
              <div className="w-full rounded-3xl border-2 border-white bg-[#f3ecff] p-5 text-plum shadow-2xl">
                <span className="inline-block -rotate-2 rounded-full bg-[#ffd978] px-3 py-0.5 font-display text-[10px] font-black uppercase">
                  Keepsake Sticker Sheet
                </span>
                <div className="my-2 flex justify-center">
                  <StickerIllustration
                    motif={template.motif}
                    accent={template.accent}
                    secondary={template.secondary}
                    size="sm"
                  />
                </div>
                <p className="font-editorial text-base font-bold text-plum">
                  {gift.payload.closingNote}
                </p>
                <p className="mt-2 font-hand text-lg text-plum/80">
                  {gift.payload.stickerNote}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Putar ulang dari awal
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
