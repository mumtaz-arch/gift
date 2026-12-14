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
  lavender: "from-[#121928] via-[#151e30] to-[#0e1422]",
  sunny: "from-[#211710] via-[#2c1e14] to-[#140d08]",
  rose: "from-[#261120] via-[#36162d] to-[#170914]",
  mint: "from-[#0e2420] via-[#13332d] to-[#081714]",
  midnight: "from-[#0d1020] via-[#141933] to-[#090b17]",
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
          : "h-[630px] w-full rounded-[42px] border-[8px] border-plum shadow-[0_24px_50px_-14px_rgba(43,29,82,0.45)]"
      }`}
    >
      {/* Subtle Starry Night Motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { l: "12%", t: "14%", s: 2 },
          { l: "26%", t: "8%", s: 1.5 },
          { l: "78%", t: "16%", s: 2 },
          { l: "88%", t: "28%", s: 1.5 },
          { l: "18%", t: "34%", s: 1.5 },
          { l: "68%", t: "10%", s: 2 },
          { l: "42%", t: "6%", s: 1.5 },
        ].map((star, idx) => (
          <span
            key={idx}
            style={{
              left: star.l,
              top: star.t,
              width: `${star.s * 2}px`,
              height: `${star.s * 2}px`,
            }}
            className="absolute rounded-full bg-white/40"
          />
        ))}
      </div>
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
          {/* SCENE 0: GIFT LOCK & HANGING CREAM GIFT TAG CARD */}
          {scene === "gift" && (
            <motion.div
              key="gift"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex w-full max-w-[295px] flex-col items-center text-center"
            >
              {/* Die-cut Burgundy Polka-dot Peeking Gift Box */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <GiftMascotIcon
                  variant="burgundy"
                  className="w-24 h-24 drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
                />
              </motion.div>

              {/* Thin vertical tag string connecting box to cream tag */}
              <span className="h-3.5 w-[1.5px] bg-white/35 -mt-1.5" />

              {/* Hanging Cream Paper Gift Tag Card */}
              <div className="relative w-full rounded-[28px] bg-[#fdf8ee] px-5 pt-4 pb-5 text-plum shadow-[0_18px_36px_rgba(0,0,0,0.38)]">
                {/* Punch-hole ring at top center */}
                <span className="mx-auto mb-2.5 block h-3 w-3 rounded-full border-2 border-[#d4cab7] bg-[#151e30]" />

                <p className="heading-rubik text-xl font-black text-plum">
                  Untuk {gift.recipientName || "Kamu"}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-plum/60">
                  dari {gift.senderName || "Seseorang"} ·{" "}
                  {!unlocked && gift.lockType !== "none"
                    ? usePatternLock
                      ? "gambar pola buka"
                      : "masukkan kode buka"
                    : "siap dibuka!"}
                </p>

                {/* 3x3 Pattern Lock */}
                {!unlocked && usePatternLock && (
                  <div className="mt-4">
                    <p className="mb-2.5 text-[11px] font-bold text-violet-brand">
                      Ketuk 4 titik pola ({patternNodes.length}/4)
                    </p>
                    <div className="mx-auto grid w-36 grid-cols-3 gap-4">
                      {Array.from({ length: 9 }).map((_, idx) => {
                        const active = patternNodes.includes(idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handlePatternDot(idx)}
                            className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                              active
                                ? "border-plum bg-[#ffd978] scale-110"
                                : "border-plum/20 bg-[#f0e9db] hover:border-plum/50"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                active ? "bg-plum" : "bg-plum/40"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4 Rounded Square Digit Boxes + Warm Beige Keypad */}
                {!unlocked && !usePatternLock && gift.lockType === "pin" && (
                  <div className="mt-4">
                    <div className="mb-3 flex justify-center gap-2">
                      {[0, 1, 2, 3].map((i) => {
                        const char = pinInput[i];
                        return (
                          <motion.div
                            key={i}
                            animate={pinError ? { x: [-4, 4, -4, 4, 0] } : {}}
                            className={`flex h-11 w-10 items-center justify-center rounded-xl border-2 font-display text-lg font-black transition-all ${
                              pinError
                                ? "border-rose-400 bg-rose-50 text-rose-500"
                                : char
                                ? "border-plum bg-white text-plum shadow-xs"
                                : "border-[#dfd6c5] bg-[#faf4e8] text-plum/30"
                            }`}
                          >
                            {char ? "•" : ""}
                          </motion.div>
                        );
                      })}
                    </div>

                    {gift.lockHint && (
                      <p className="mb-3 text-[10px] font-semibold text-plum/50">
                        {gift.lockHint}
                      </p>
                    )}

                    <div className="grid grid-cols-3 gap-2">
                      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => handlePinDigit(d)}
                          className="h-10 rounded-xl bg-[#f0e9db] font-display text-base font-extrabold text-plum hover:bg-[#e6decb] active:scale-95 transition-all cursor-pointer"
                        >
                          {d}
                        </button>
                      ))}
                      <div />
                      <button
                        type="button"
                        onClick={() => handlePinDigit("0")}
                        className="h-10 rounded-xl bg-[#f0e9db] font-display text-base font-extrabold text-plum hover:bg-[#e6decb] active:scale-95 transition-all cursor-pointer"
                      >
                        0
                      </button>
                      <button
                        type="button"
                        onClick={() => setPinInput((p) => p.slice(0, -1))}
                        className="flex h-10 items-center justify-center rounded-xl bg-[#f0e9db]/70 text-plum/70 hover:bg-[#e6decb] cursor-pointer"
                        aria-label="Backspace"
                      >
                        <Delete className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Word or Date Unlock */}
                {!unlocked && (gift.lockType === "word" || gift.lockType === "date") && (
                  <form onSubmit={handleWordSubmit} className="mt-4 space-y-2.5">
                    {gift.lockHint && (
                      <p className="text-[11px] font-semibold text-plum/60">
                        {gift.lockHint}
                      </p>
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
                      className="w-full rounded-xl border border-[#dfd6c5] bg-white px-3 py-2 text-center text-sm font-bold text-plum focus:border-violet-brand focus:outline-none"
                    />
                    {pinError && (
                      <p className="text-xs font-semibold text-rose-500">
                        Belum pas, coba lagi ya!
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full rounded-full bg-plum py-2.5 font-display text-xs font-extrabold text-white cursor-pointer"
                    >
                      Buka kunci
                    </button>
                  </form>
                )}

                {unlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 space-y-3"
                  >
                    <p className="text-xs font-bold text-emerald-700">
                      ✨ Ketemu! Kadonya mulai terbuka...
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
              </div>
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
