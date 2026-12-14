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
} from "lucide-react";
import type { GiftRecord, WrapStyle } from "@/lib/gift-storage";
import type { GiftTemplate } from "@/data/templates";
import { GiftMascotIcon } from "./BrandLogo";
import { StickerIllustration } from "./StickerIllustration";
import { soundEngine } from "@/lib/sound";
import { SealedLetterStage } from "./scenes/SealedLetterStage";
import { YearInReviewStage } from "./scenes/YearInReviewStage";
import { BirthdayCakeStage } from "./scenes/BirthdayCakeStage";
import { LoveReceiptStage } from "./scenes/LoveReceiptStage";
import { BouquetShopStage } from "./scenes/BouquetShopStage";
import { MissingLampStage } from "./scenes/MissingLampStage";
import { PiggyBankStage } from "./scenes/PiggyBankStage";
import { StickerSheetScene } from "./scenes/StickerSheetScene";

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
  const [patternNodes, setPatternNodes] = useState<number[]>([]);

  const [pixelHearts, setPixelHearts] = useState(0);
  const [sealTaps, setSealTaps] = useState(0);
  const [answeredYes, setAnsweredYes] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [photoIdx, setPhotoIdx] = useState(0);

  const usePatternLock =
    template.slug === "lampu-kangen" && gift.lockType === "pin";

  useEffect(() => {
    soundEngine.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    setUnlocked(gift.lockType === "none");
    setPinInput("");
    setWordInput("");
    setPatternNodes([]);
    setPinError(false);
  }, [gift.lockType, gift.lockCode]);

  const handleReset = () => {
    soundEngine.tap();
    setUnlocked(gift.lockType === "none");
    setPinInput("");
    setWordInput("");
    setPatternNodes([]);
    setPinError(false);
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

  const handlePatternDot = (idx: number) => {
    if (unlocked || patternNodes.includes(idx)) return;
    soundEngine.pinKey();
    const next = [...patternNodes, idx];
    setPatternNodes(next);
    if (next.length >= 4) {
      soundEngine.unlock();
      setUnlocked(true);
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
          : "h-[620px] w-full rounded-[32px] border-[6px] border-plum shadow-2xl"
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
                  ? usePatternLock
                    ? " · sambungkan 4 titik pola"
                    : " · buka kunci dulu ya"
                  : " · siap dibuka"}
              </p>

              {/* 3x3 Pattern Lock (e.g. Lampu Kangen) */}
              {!unlocked && usePatternLock && (
                <div className="mt-5 w-full rounded-3xl bg-white/10 p-5 backdrop-blur-md border border-white/15">
                  <p className="mb-3 text-[11px] font-semibold text-[#ffd978]">
                    Ketuk 4 titik pola ({patternNodes.length}/4)
                  </p>
                  <div className="mx-auto grid w-40 grid-cols-3 gap-5">
                    {Array.from({ length: 9 }).map((_, idx) => {
                      const active = patternNodes.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handlePatternDot(idx)}
                          className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                            active
                              ? "border-[#ffd978] bg-[#ffd978] scale-110 shadow-[0_0_16px_#ffd978]"
                              : "border-white/35 bg-white/10 hover:border-white"
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              active ? "bg-plum" : "bg-white/60"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4-Digit PIN Keypad */}
              {!unlocked && !usePatternLock && gift.lockType === "pin" && (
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

              {/* Word or Date Unlock */}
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

          {/* SCENE 1: 7+ SIGNATURE TEMPLATE-SPECIFIC INTERACTIVE ENGINES */}
          {scene === "window" && (
            <>
              {template.themeStyle === "cake" ? (
                <BirthdayCakeStage
                  gift={gift}
                  onComplete={() => setScene("seal")}
                />
              ) : template.themeStyle === "rekap" ? (
                <YearInReviewStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "receipt" || template.themeStyle === "ticket" ? (
                <LoveReceiptStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "bouquet" ? (
                <BouquetShopStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "lamp" ? (
                <MissingLampStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "piggy" ? (
                <PiggyBankStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "pixel" ? (
                <motion.div
                  key="pixel-stage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex w-full max-w-xs flex-col items-center text-center"
                >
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
                </motion.div>
              ) : (
                <SealedLetterStage
                  gift={gift}
                  onComplete={() => setScene("seal")}
                />
              )}
            </>
          )}

          {/* SCENE 2: CRIMSON WAX SEAL ON CREAM PAPER ENVELOPE */}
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
              <div className="relative mt-6 flex h-44 w-full items-center justify-center rounded-2xl border-2 border-[#e3d2b0] bg-[#f6f1e7] shadow-2xl">
                <div className="absolute inset-x-0 top-0 h-20 border-b-2 border-[#d8c198] rounded-b-[50%]" />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => {
                    soundEngine.sealCrack();
                    const next = sealTaps + 1;
                    setSealTaps(next);
                    if (next >= 2) {
                      setTimeout(() => setScene("letter"), 240);
                    }
                  }}
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#f8d7dc] bg-[#9e2a2b] shadow-lg cursor-pointer"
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

          {/* SCENE 6: INTERACTIVE MEMORY STICKER SHEET FINALE */}
          {scene === "closing" && (
            <StickerSheetScene
              gift={gift}
              template={template}
              onReplay={handleReset}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
