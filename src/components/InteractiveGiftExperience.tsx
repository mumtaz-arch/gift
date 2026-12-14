"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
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
import { ScratchCardStage } from "./scenes/ScratchCardStage";
import { MemoryRadioStage } from "./scenes/MemoryRadioStage";
import { TicketFlightStage } from "./scenes/TicketFlightStage";
import { ClawMachineStage } from "./scenes/ClawMachineStage";
import { OurLevelsStage } from "./scenes/OurLevelsStage";
import { PhotoAlbumStage } from "./scenes/PhotoAlbumStage";
import { JarOfStarsStage } from "./scenes/JarOfStarsStage";
import { WaxSealStage } from "./scenes/WaxSealStage";
import { StickerSheetScene } from "./scenes/StickerSheetScene";
import { AmbientSparkles, SprinkleBurst } from "./ParticleEffects";

export type GiftSceneId =
  | "gift"
  | "window"
  | "rekap-cards"
  | "rekap-countdown"
  | "bouquet-make"
  | "bouquet-wrap"
  | "bouquet-midnight"
  | "seal"
  | "letter"
  | "question"
  | "photos"
  | "closing";

export function getScenesForTemplate(
  templateSlug: string
): { id: GiftSceneId; label: string }[] {
  switch (templateSlug) {
    case "surat-bersegel":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Jendela" },
        { id: "seal", label: "Segel" },
        { id: "letter", label: "Surat" },
        { id: "question", label: "Hujan reda" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "rekap-kita":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Tahun ini, kita…" },
        { id: "rekap-cards", label: "Kartu rekap" },
        { id: "rekap-countdown", label: "Hitung mundur" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "kue-ulang-tahun":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Lilin & Kue" },
        { id: "seal", label: "Amplop" },
        { id: "letter", label: "Kartu ucapan" },
        { id: "question", label: "Harapan" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "bikin-buket":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Masuk toko" },
        { id: "bouquet-make", label: "Rangkai buket" },
        { id: "bouquet-wrap", label: "Bungkus & pita" },
        { id: "bouquet-midnight", label: "Wijaya Kusuma" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "celengan":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Lampu & Celengan" },
        { id: "letter", label: "Surat" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "lampu-kangen":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Senter & Lampu" },
        { id: "letter", label: "Surat" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "struk-cinta":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Cetak struk" },
        { id: "letter", label: "Surat" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "tiket-berdua":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Tiket & Pesawat" },
        { id: "letter", label: "Kartu pos" },
        { id: "question", label: "Konfirmasi" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "radio-kenangan":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Cari frekuensi" },
        { id: "letter", label: "Kartu request" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "gosok-menang":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Kartu gosok" },
        { id: "letter", label: "Sertifikat" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "mesin-capit":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Mesin capit" },
        { id: "letter", label: "Kapsul emas" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "level-kita":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Kaset & Level ∞" },
        { id: "letter", label: "Surat" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "album-foto":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Album foto" },
        { id: "letter", label: "Surat saku" },
        { id: "photos", label: "Reels foto" },
        { id: "closing", label: "Lembar stiker" },
      ];
    case "toples-bintang":
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Toples bintang" },
        { id: "letter", label: "Surat" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
    default:
      return [
        { id: "gift", label: "Kado" },
        { id: "window", label: "Momen" },
        { id: "seal", label: "Segel" },
        { id: "letter", label: "Surat" },
        { id: "question", label: "Tanya" },
        { id: "photos", label: "Foto kita" },
        { id: "closing", label: "Lembar stiker" },
      ];
  }
}

export const GIFT_SCENES = getScenesForTemplate("surat-bersegel");

const WRAP_GRADIENTS: Record<WrapStyle, string> = {
  auto: "from-[#121928] via-[#151e30] to-[#0e1422]",
  lavender: "from-[#1b1636] via-[#261f4d] to-[#130f26]",
  sunny: "from-[#211710] via-[#2c1e14] to-[#140d08]",
  rose: "from-[#261120] via-[#36162d] to-[#170914]",
  red: "from-[#291014] via-[#3d171c] to-[#1a090c]",
  mint: "from-[#0e2420] via-[#13332d] to-[#081714]",
  midnight: "from-[#0d1020] via-[#141933] to-[#090b17]",
  kraft: "from-[#241a12] via-[#362619] to-[#17100a]",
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
  const [burstKey, setBurstKey] = useState(0);
  const [ribbonPopped, setRibbonPopped] = useState(false);

  const triggerSprinkles = () => setBurstKey((k) => k + 1);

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
    setRibbonPopped(false);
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
        triggerSprinkles();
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
    if (ribbonPopped) return;
    setRibbonPopped(true);
    soundEngine.ribbonPull();
    setTimeout(() => soundEngine.unlock(), 180);
    triggerSprinkles();
    setTimeout(() => triggerSprinkles(), 420);
    setTimeout(() => {
      setRibbonPopped(false);
      setScene("window");
    }, 1550);
  };

  const bgGradient = WRAP_GRADIENTS[gift.wrapStyle] || WRAP_GRADIENTS.lavender;
  const photos = gift.payload.photos.length
    ? gift.payload.photos
    : [{ id: "empty", url: "", caption: "Kenangan manis kita" }];

  // Auto-advance Instagram Story / Reels timer when on "photos" scene
  useEffect(() => {
    if (scene !== "photos") return;
    const timer = setTimeout(() => {
      if (photoIdx < photos.length - 1) {
        setPhotoIdx((i) => i + 1);
      } else {
        setScene("closing");
      }
    }, 4500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, photoIdx, photos.length]);

  // Real draggable ribbon pull-tab motion values
  const pullY = useMotionValue(0);
  const lidRotate = useTransform(pullY, [0, 90], [-7, -42]);
  const lidY = useTransform(pullY, [0, 90], [0, -14]);
  const strapHeight = useTransform(pullY, [0, 90], [34, 114]);

  useEffect(() => {
    if (scene === "gift") {
      pullY.set(0);
    }
  }, [scene, unlocked, pullY]);

  const stageFrame = (
    <div
      className={`relative flex flex-col overflow-hidden bg-gradient-to-b ${bgGradient} text-white select-none ${
        fullScreen
          ? "h-[100dvh] w-full sm:h-[min(86dvh,760px)] sm:w-[390px] sm:rounded-[40px] sm:border-[6px] sm:border-white/15 sm:shadow-[0_28px_70px_rgba(0,0,0,0.6)]"
          : "h-[640px] w-full rounded-[42px] border-[8px] border-plum shadow-[0_24px_50px_-14px_rgba(43,29,82,0.45)]"
      }`}
    >
      {/* Floating Sound & Replay Controls (Top Right, non-intrusive over full-bleed scenes) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-end gap-2 px-4 pt-4">
        <button
          type="button"
          onClick={() => setSoundOn((v) => !v)}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md hover:bg-black/40 transition-colors cursor-pointer"
          aria-label="Toggle sound"
        >
          {soundOn ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4 opacity-75" />
          )}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md hover:bg-black/40 transition-colors cursor-pointer"
          aria-label="Replay"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Ambient Twinkling Stars & Confetti Sprinkle Burst Layer */}
      <AmbientSparkles />
      <SprinkleBurst burstKey={burstKey} />

      {/* FULL-BLEED SCENE STAGE */}
      <div className="relative flex flex-1 w-full h-full">
        <AnimatePresence mode="wait">
          {/* SCENE 0: GIFT LOCK -> REAL DRAGGABLE PULL-RIBBON UNWRAP */}
          {scene === "gift" && (
            <motion.div
              key="gift"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className={`relative flex h-full w-full flex-col items-center justify-center px-5 py-10 text-center ${
                unlocked
                  ? "bg-gradient-to-b from-[#2e2766] via-[#3c3582] to-[#1d1847]"
                  : `bg-gradient-to-b ${bgGradient}`
              }`}
            >
              {/* Soft Ambient Radial Glow + Starry Night Motes */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {unlocked && (
                  <span className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c6cff]/25 blur-3xl" />
                )}
                {[
                  { l: "12%", t: "14%", s: 2 },
                  { l: "26%", t: "8%", s: 1.5 },
                  { l: "78%", t: "16%", s: 2 },
                  { l: "88%", t: "28%", s: 1.5 },
                  { l: "18%", t: "34%", s: 1.5 },
                  { l: "68%", t: "10%", s: 2 },
                  { l: "14%", t: "76%", s: 2 },
                ].map((star, idx) => (
                  <span
                    key={idx}
                    style={{
                      left: star.l,
                      top: star.t,
                      width: `${star.s * 2}px`,
                      height: `${star.s * 2}px`,
                    }}
                    className="absolute rounded-full bg-white/50"
                  />
                ))}
              </div>

              {ribbonPopped ? (
                /* HEBOH RIBBON-POP CELEBRATION: SUNBURST RAYS + BALLOONS + FLYING STICKERS */
                <motion.div
                  key="ribbon-pop-explosion"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-20 flex h-full w-full flex-col items-center justify-center overflow-hidden"
                >
                  {/* Spinning Golden Sunburst Light Rays */}
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
                    animate={{ scale: 1.5, opacity: 0.35, rotate: 35 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="pointer-events-none absolute h-[520px] w-[520px] rounded-full"
                    style={{
                      background:
                        "repeating-conic-gradient(from 0deg, rgba(255,217,120,0.45) 0deg 10deg, transparent 10deg 22deg)",
                    }}
                  />

                  {/* Big Editorial Reveal Heading Behind Burst */}
                  <motion.div
                    initial={{ y: 24, opacity: 0, scale: 0.85 }}
                    animate={{ y: -110, opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                    className="relative z-10 text-center"
                  >
                    <p className="font-display text-[10px] font-black uppercase tracking-[0.26em] text-[#ffd978]">
                      KADO DARI {(gift.senderName || "AKU").toUpperCase()}
                    </p>
                    <h2 className="mt-1 font-editorial text-4xl font-bold text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                      Untuk {gift.recipientName || "Kamu"}
                    </h2>
                  </motion.div>

                  {/* Floating Pastel Balloons with Strings */}
                  {[
                    { x: -118, y: -90, color: "#ffd978", delay: 0.02 },
                    { x: 112, y: -65, color: "#ff8ec4", delay: 0.08 },
                    { x: -88, y: 78, color: "#9ef0c8", delay: 0.12 },
                    { x: 96, y: 85, color: "#7f63f4", delay: 0.05 },
                    { x: -32, y: 120, color: "#ff7a59", delay: 0.1 },
                  ].map((b, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: 0, y: 20, scale: 0, opacity: 0 }}
                      animate={{ x: b.x, y: b.y - 30, scale: 1, opacity: 1 }}
                      transition={{
                        duration: 1.25,
                        delay: b.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="pointer-events-none absolute z-20 flex flex-col items-center"
                    >
                      <span
                        style={{ backgroundColor: b.color }}
                        className="h-11 w-9 rounded-full border-2 border-white shadow-lg"
                      />
                      <span className="h-9 w-[1.5px] bg-white/60" />
                    </motion.div>
                  ))}

                  {/* Flying Sticker Pills, Wax Seal & Kraft Envelope Bursting Out */}
                  {[
                    { x: -82, y: -55, rot: -12, bg: "#ffd978", fg: "#2b1d52", text: gift.payload.questionYes?.slice(0, 14) || "Spesial 💛" },
                    { x: 78, y: -74, rot: 11, bg: "#9e2a2b", fg: "#ffffff", text: `dari ${gift.senderName || "Aku"}` },
                    { x: -72, y: 12, rot: -8, bg: "#7c2238", fg: "#ffffff", text: `✨ ${template.title.id}` },
                    { x: 96, y: -12, rot: 14, bg: "#d8b080", fg: "#2b1d52", text: "💌" },
                    { x: -16, y: -96, rot: -15, bg: "#b83236", fg: "#ffd978", text: "❤️" },
                  ].map((s, i) => (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 25, scale: 0, rotate: 0, opacity: 0 }}
                      animate={{ x: s.x, y: s.y, scale: 1, rotate: s.rot, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                        delay: 0.04 * i,
                      }}
                      style={{ backgroundColor: s.bg, color: s.fg }}
                      className="sticker-pill pointer-events-none absolute z-30 whitespace-nowrap rounded-full px-3.5 py-1 font-display text-xs font-black"
                    >
                      {s.text}
                    </motion.span>
                  ))}

                  {/* Happy Open Gift Box at Center */}
                  <motion.div
                    initial={{ scale: 0.9, y: 0 }}
                    animate={{ scale: [1, 1.12, 1], y: 28 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-20"
                  >
                    <GiftMascotIcon
                      variant={gift.wrapStyle || "lavender"}
                      className="h-28 w-28 drop-shadow-[0_16px_28px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>
                </motion.div>
              ) : unlocked ? (
                /* UNLOCKED STATE: CREAM BOX + RED RIBBON + DRAGGABLE PULL RING + SMALL TILTED TAG */
                <motion.div
                  key="unlocked-pull-ribbon"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-14 pb-6"
                >
                  <div />

                  {/* Center Interactive Gift Box with Draggable Right-Side Pull Ribbon */}
                  <div className="relative flex flex-col items-center">
                    <div className="relative h-40 w-44 flex items-end justify-center">
                      {/* Animated Tilting Lid (rotates wider as you drag the red ring down!) */}
                      <motion.div
                        style={{ rotate: lidRotate, y: lidY }}
                        className="absolute top-3 left-5 z-20 origin-bottom-left"
                      >
                        <svg width="132" height="44" viewBox="0 0 132 44" fill="none">
                          {/* Red Bow */}
                          <path
                            d="M66 15 C54 15 44 6 49 2 C54 -1 63 7 66 15 Z"
                            fill="#e0473c"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                          />
                          <path
                            d="M66 15 C78 15 88 6 83 2 C78 -1 69 7 66 15 Z"
                            fill="#e0473c"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                          />
                          {/* Cream Lid */}
                          <rect
                            x="6"
                            y="14"
                            width="120"
                            height="24"
                            rx="7"
                            fill="#fdf8ee"
                            stroke="#ffffff"
                            strokeWidth="4"
                          />
                          {/* Red Ribbon on Lid */}
                          <rect x="57" y="14" width="18" height="24" fill="#e0473c" />
                        </svg>
                      </motion.div>

                      {/* Box Body with Peeking Eyes & Mini Preview Cards inside */}
                      <div className="relative z-10 h-28 w-32 rounded-[18px] border-[4px] border-white bg-[#fdf8ee] shadow-[0_18px_34px_rgba(0,0,0,0.35)] overflow-visible">
                        {/* Dark peeking interior gap */}
                        <div className="absolute -top-5 inset-x-1.5 h-8 rounded-t-xl bg-[#191534] flex items-center justify-between px-3 overflow-hidden">
                          {/* Cute squinting/happy peeking eyes */}
                          <div className="flex gap-2 pt-1">
                            <span className="h-2.5 w-3.5 rounded-t-full border-t-[2.5px] border-white" />
                            <span className="h-2.5 w-3.5 rounded-t-full border-t-[2.5px] border-white" />
                          </div>
                          {/* Tiny colorful peeking memory cards */}
                          <div className="flex -space-x-1 pt-0.5">
                            <span className="h-6 w-4 -rotate-6 rounded-[3px] bg-[#4636a8] border border-white/70" />
                            <span className="h-6 w-4 rotate-6 rounded-[3px] bg-[#ffd978] border border-white/70" />
                          </div>
                        </div>
                        {/* Vertical Red Ribbon on Box */}
                        <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#e0473c]" />
                      </div>

                      {/* DRAGGABLE RED RIBBON STRAP + PULL RING ON RIGHT SIDE */}
                      <div className="absolute right-0 top-9 z-30 flex flex-col items-center">
                        <motion.span
                          style={{ height: strapHeight }}
                          className="w-2.5 rounded-full bg-[#e0473c] border-x border-white/80"
                        />
                        <motion.button
                          type="button"
                          drag="y"
                          dragConstraints={{ top: 0, bottom: 96 }}
                          dragElastic={0.12}
                          style={{ y: pullY }}
                          onDragEnd={(_, info) => {
                            if (info.offset.y >= 48) {
                              handlePullRibbon();
                            } else {
                              pullY.set(0);
                            }
                          }}
                          onClick={handlePullRibbon}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.96 }}
                          className="-mt-2 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-[#e0473c] shadow-[0_8px_18px_rgba(224,71,60,0.55)] cursor-grab active:cursor-grabbing touch-none"
                          aria-label="Tarik pita ke bawah"
                        >
                          <span className="h-3.5 w-3.5 rounded-full bg-white" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Small Tilted Cream Gift Tag Below Box */}
                    <motion.div
                      initial={{ rotate: -3, y: 8, opacity: 0 }}
                      animate={{ rotate: -2, y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="mt-6 rounded-2xl border-2 border-white bg-[#fdf8ee] px-5 py-2.5 text-plum shadow-lg"
                    >
                      <p className="heading-rubik text-sm font-black leading-tight">
                        Untuk {gift.recipientName || "Kamu"}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-plum/60">
                        dari {gift.senderName || "Aku"}
                      </p>
                    </motion.div>
                  </div>

                  {/* Bottom Prompt: TARIK PITANYA / atau ketuk di sini */}
                  <div className="space-y-1">
                    <p className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-white/95">
                      TARIK PITANYA
                    </p>
                    <button
                      type="button"
                      onClick={handlePullRibbon}
                      className="text-[11px] font-medium text-white/60 hover:text-white underline-offset-2 hover:underline cursor-pointer"
                    >
                      atau ketuk di sini
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* LOCKED STATE: STARRY NIGHT + PEEKING BOX + HANGING CREAM PIN TAG CARD */
                <div className="relative z-10 flex w-full max-w-[295px] flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <GiftMascotIcon
                      variant={gift.wrapStyle || "burgundy"}
                      className="w-24 h-24 drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>

                  <span className="h-3.5 w-[1.5px] bg-white/35 -mt-1.5" />

                  <div className="relative w-full rounded-[28px] bg-[#fdf8ee] px-5 pt-4 pb-5 text-plum shadow-[0_18px_36px_rgba(0,0,0,0.38)]">
                    <span className="mx-auto mb-2.5 block h-3 w-3 rounded-full border-2 border-[#d4cab7] bg-[#151e30]" />

                    <p className="heading-rubik text-xl font-black text-plum">
                      Untuk {gift.recipientName || "Kamu"}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-plum/60">
                      dari {gift.senderName || "Seseorang"} ·{" "}
                      {usePatternLock ? "gambar pola buka" : "ketik kode pembukanya"}
                    </p>

                    {usePatternLock && (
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

                    {!usePatternLock && gift.lockType === "pin" && (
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

                    {(gift.lockType === "word" || gift.lockType === "date") && (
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
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* SCENE 1: FULL-BLEED TEMPLATE-SPECIFIC INTERACTIVE WORLDS */}
          {(scene === "window" ||
            scene === "rekap-cards" ||
            scene === "rekap-countdown" ||
            scene === "bouquet-make" ||
            scene === "bouquet-wrap" ||
            scene === "bouquet-midnight") && (
            <div key="window-world" className="relative flex h-full w-full items-center justify-center">
              {template.themeStyle === "cake" ? (
                <BirthdayCakeStage
                  gift={gift}
                  onComplete={() => setScene("seal")}
                />
              ) : template.themeStyle === "rekap" ? (
                <YearInReviewStage
                  gift={gift}
                  initialSlide={
                    scene === "rekap-countdown"
                      ? 6
                      : scene === "rekap-cards"
                      ? 1
                      : 0
                  }
                  onComplete={() => setScene("closing")}
                />
              ) : template.themeStyle === "receipt" ? (
                <div className="flex h-full w-full items-center justify-center bg-[#2c1f16] p-5">
                  <LoveReceiptStage
                    gift={gift}
                    onComplete={() => setScene("letter")}
                  />
                </div>
              ) : template.themeStyle === "scratch" ? (
                <ScratchCardStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "radio" ? (
                <MemoryRadioStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "ticket" ? (
                <TicketFlightStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "claw" ? (
                <ClawMachineStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "bouquet" ? (
                <BouquetShopStage
                  gift={gift}
                  initialPhase={
                    scene === "bouquet-make"
                      ? "make"
                      : scene === "bouquet-wrap"
                      ? "wrap"
                      : scene === "bouquet-midnight"
                      ? "midnight"
                      : "shop"
                  }
                  onComplete={() => {
                    triggerSprinkles();
                    setScene("closing");
                  }}
                />
              ) : template.themeStyle === "lamp" ? (
                <div className="flex h-full w-full items-center justify-center bg-[#08080a] p-5">
                  <MissingLampStage
                    gift={gift}
                    onComplete={() => setScene("letter")}
                  />
                </div>
              ) : template.themeStyle === "piggy" ? (
                <div className="flex h-full w-full items-center justify-center bg-[#0f0b07] p-5">
                  <PiggyBankStage
                    gift={gift}
                    onComplete={() => setScene("letter")}
                  />
                </div>
              ) : template.themeStyle === "album" ? (
                <PhotoAlbumStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "jar" ? (
                <JarOfStarsStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : template.themeStyle === "pixel" ? (
                <OurLevelsStage
                  gift={gift}
                  onComplete={() => setScene("letter")}
                />
              ) : (
                <SealedLetterStage
                  gift={gift}
                  onComplete={() => setScene("seal")}
                />
              )}
            </div>
          )}

          {/* SCENE 2: REAL KRAFT ENVELOPE ON WOOD TABLE + HOLD-TO-CRACK WAX SEAL */}
          {scene === "seal" && (
            <WaxSealStage
              onCracked={() => {
                triggerSprinkles();
                setScene("letter");
              }}
            />
          )}

          {/* SCENE 3: SCROLLABLE PHYSICAL CREAM PARCHMENT LETTER WITH EMBEDDED QUESTION */}
          {scene === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex h-full w-full flex-col items-center justify-center bg-[#26170e] px-3.5 pt-12 pb-5"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 22px, rgba(0,0,0,0.18) 23px)",
              }}
            >
              {/* Tall Scrollable Cream Parchment Letter Sheet */}
              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative flex h-full w-full flex-col justify-between overflow-y-auto rounded-[4px] bg-[#f7f1e3] px-6 pt-7 pb-7 text-left text-[#2b1e16] shadow-[0_20px_44px_rgba(0,0,0,0.65)]"
              >
                <div>
                  <p className="font-hand text-[26px] font-bold leading-snug text-[#2b1e16]">
                    {gift.payload.letterTitle}
                  </p>
                  <p className="mt-4 whitespace-pre-line font-hand text-[22px] leading-[1.45] text-[#2b1e16]/90">
                    {gift.payload.letterBody}
                  </p>
                  <p className="mt-6 font-hand text-[24px] font-bold text-[#2b1e16] text-right">
                    — {gift.senderName || "Aku"}
                  </p>
                </div>

                {/* Divider + Embedded Question & Side-by-Side Maroon / Outlined Pills */}
                <div className="mt-7 border-t border-[#d8cbb5] pt-6 text-center">
                  <p className="font-editorial text-xl font-bold text-[#2b1e16] leading-snug">
                    {gift.payload.questionPrompt}
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.sparkle();
                        triggerSprinkles();
                        setAnsweredYes(true);
                        setTimeout(() => setScene("question"), 450);
                      }}
                      className="flex-1 rounded-full bg-[#8b2238] py-2.5 px-4 font-display text-xs font-extrabold text-white shadow-sm hover:bg-[#731a2d] active:scale-95 transition-all cursor-pointer"
                    >
                      {gift.payload.questionYes}
                    </button>

                    <motion.button
                      type="button"
                      animate={{ x: noOffset.x, y: noOffset.y }}
                      onMouseEnter={() =>
                        setNoOffset({
                          x: (Math.random() - 0.5) * 60,
                          y: (Math.random() - 0.5) * 24,
                        })
                      }
                      onClick={() =>
                        setNoOffset({
                          x: (Math.random() - 0.5) * 60,
                          y: (Math.random() - 0.5) * 24,
                        })
                      }
                      className="flex-1 rounded-full border border-[#cfc1a9] bg-transparent py-2.5 px-4 font-display text-xs font-bold text-[#5a4637] hover:bg-[#ede4d1] transition-colors cursor-pointer"
                    >
                      {gift.payload.questionNo}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* SCENE 4: RAIN STOPS (GOLDEN HOUR DAWN WINDOW) / PLAYFUL QUESTION */}
          {scene === "question" && (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`relative flex h-full w-full flex-col items-center justify-center px-7 text-center ${
                template.slug === "surat-bersegel"
                  ? "bg-gradient-to-b from-[#36466d] via-[#9e6d88] to-[#f6ba8a] text-white"
                  : "bg-[#f3ecff] text-plum"
              }`}
              style={
                template.slug === "surat-bersegel"
                  ? undefined
                  : {
                      backgroundImage:
                        "radial-gradient(rgba(43,29,82,0.09) 1.25px, transparent 1.25px)",
                      backgroundSize: "18px 18px",
                    }
              }
            >
              {template.slug === "surat-bersegel" && (
                <>
                  {/* Clear golden-hour window mullions + warm sunrise glow */}
                  <span className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/15" />
                  <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-white/15" />
                  <span className="pointer-events-none absolute bottom-10 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#ffd978]/35 blur-3xl" />
                </>
              )}

              <span className="sticker-pill relative z-10 mb-4 -rotate-3 rounded-full bg-[#ffd978] px-3.5 py-1 font-display text-[11px] font-black text-plum">
                {template.slug === "surat-bersegel"
                  ? "🌤️ HUJAN SUDAH REDA"
                  : "SATU PERTANYAAN"}
              </span>
              <Sparkles
                className={`relative z-10 w-7 h-7 mb-3 ${
                  template.slug === "surat-bersegel"
                    ? "text-[#ffd978]"
                    : "text-violet-brand"
                }`}
              />
              <p
                className={`relative z-10 font-editorial text-2xl font-bold leading-snug ${
                  template.slug === "surat-bersegel"
                    ? "text-white drop-shadow-sm"
                    : "text-plum"
                }`}
              >
                {gift.payload.questionPrompt}
              </p>

              {!answeredYes ? (
                <div className="mt-7 flex flex-col w-full max-w-[260px] gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.sparkle();
                      triggerSprinkles();
                      setAnsweredYes(true);
                    }}
                    className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3.5 font-display text-sm font-black text-plum cursor-pointer"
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
                    className="w-full rounded-full border border-plum/15 bg-white py-2.5 font-display text-xs font-bold text-plum/65 cursor-pointer"
                  >
                    {gift.payload.questionNo}
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.88, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-7 space-y-4 w-full max-w-[260px]"
                >
                  <div className="sticker-pill rounded-2xl bg-[#9ef0c8] p-4 text-sm font-black text-plum">
                    🎉 Yeay! Jawabannya tersimpan di hati!
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      setScene("photos");
                    }}
                    className="w-full rounded-full bg-plum py-3 font-display text-xs font-black text-white cursor-pointer"
                  >
                    Lihat foto kenangan kita →
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SCENE 5: FULL-BLEED CINEMATIC STORIES / REELS PHOTO PLAYER */}
          {scene === "photos" && (
            <motion.div
              key="photos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white"
            >
              {/* Top Story Segmented Progress Bars */}
              <div className="relative z-30 flex gap-1.5 px-4 pt-4 pr-24">
                {photos.map((p, idx) => (
                  <div
                    key={p.id}
                    className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"
                  >
                    {idx < photoIdx ? (
                      <div className="h-full w-full bg-white" />
                    ) : idx === photoIdx ? (
                      <motion.div
                        key={`prog-${photoIdx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                        className="h-full bg-white"
                      />
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Full-Bleed Photo with Gentle Ken Burns Zoom */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`reel-photo-${photoIdx}`}
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1.09 }}
                  exit={{ opacity: 0.2 }}
                  transition={{
                    opacity: { duration: 0.4 },
                    scale: { duration: 4.5, ease: "linear" },
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      photos[photoIdx]?.url ||
                      (photoIdx % 3 === 0
                        ? "/scenes/rainy-night.jpg"
                        : photoIdx % 3 === 1
                        ? "/scenes/kraft-envelope-wood.jpg"
                        : "/stickers/album-foto.jpg")
                    }
                    alt={photos[photoIdx]?.caption || "Kenangan kita"}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle Top & Bottom Cinematic Vignettes */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/45 via-transparent to-black/75" />

              {/* Tap Zones: Left 35% = Previous, Right 65% = Next / Closing */}
              <div className="absolute inset-0 z-20 flex">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    setPhotoIdx((i) => Math.max(0, i - 1));
                  }}
                  className="h-full w-[35%] cursor-pointer focus:outline-none"
                  aria-label="Foto sebelumnya"
                />
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    if (photoIdx < photos.length - 1) {
                      setPhotoIdx((i) => i + 1);
                    } else {
                      soundEngine.sparkle();
                      setScene("closing");
                    }
                  }}
                  className="h-full w-[65%] cursor-pointer focus:outline-none"
                  aria-label="Foto berikutnya"
                />
              </div>

              {/* Bottom-Left Editorial Counter & Big Serif Caption */}
              <div className="pointer-events-none relative z-30 mt-auto px-6 pb-8 text-left">
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-white/80 drop-shadow">
                  {String(photoIdx + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </p>
                <h3 className="mt-1.5 font-editorial text-3xl font-bold leading-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
                  {photos[photoIdx]?.caption || "Kenangan manis kita"}
                </h3>
              </div>
            </motion.div>
          )}

          {/* SCENE 6: FULL-BLEED INTERACTIVE MEMORY STICKER SHEET */}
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

  if (fullScreen) {
    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#0d0a1a] sm:p-6">
        {stageFrame}
      </div>
    );
  }

  return stageFrame;
}
