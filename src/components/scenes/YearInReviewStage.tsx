"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3, MapPin, ChevronLeft } from "lucide-react";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame++;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setVal(Math.round(target * eased));
      if (frame >= totalFrames) {
        setVal(target);
        clearInterval(timer);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <>
      {val.toLocaleString("id-ID")}
      {suffix}
    </>
  );
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

function FireworksCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = ["#ffd978", "#ff5fa2", "#9ef0c8", "#b497ff", "#ffffff", "#ff8f6b"];
    let sparks: Spark[] = [];
    let animId = 0;

    const spawnBurst = (cx: number, cy: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const second = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 42; i++) {
        const angle = (i / 42) * Math.PI * 2 + Math.random() * 0.15;
        const speed = 1.1 + Math.random() * 2.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 45 + Math.random() * 28,
          color: i % 3 === 0 ? second : color,
          size: 1.6 + Math.random() * 1.8,
        });
      }
    };

    // Immediate opening bursts
    spawnBurst(95, 130);
    setTimeout(() => spawnBurst(245, 110), 260);
    setTimeout(() => spawnBurst(170, 88), 520);

    const burstTimer = setInterval(() => {
      spawnBurst(65 + Math.random() * 210, 70 + Math.random() * 140);
      soundEngine.sparkle();
    }, 1150);

    const tick = () => {
      ctx.fillStyle = "rgba(11, 8, 34, 0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      sparks = sparks.filter((s) => s.life < s.maxLife);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.032; // gentle gravity
        s.vx *= 0.985;
        s.life++;
        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      clearInterval(burstTimer);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      width={340}
      height={420}
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[72%] w-full"
    />
  );
}

export function YearInReviewStage({
  gift,
  initialSlide = 0,
  onComplete,
}: {
  gift: GiftRecord;
  initialSlide?: number;
  onComplete: () => void;
}) {
  const [step, setStep] = useState<number>(initialSlide);
  const [pickedTrivia, setPickedTrivia] = useState<string | null>(null);
  const [vinylPulse, setVinylPulse] = useState(0);
  const [momentIdx, setMomentIdx] = useState<number>(0);
  const [countdownNum, setCountdownNum] = useState<number | null>(null);
  const [fireworksFired, setFireworksFired] = useState(false);

  useEffect(() => {
    setStep(initialSlide);
    if (initialSlide !== 6) {
      setCountdownNum(null);
      setFireworksFired(false);
    }
  }, [initialSlide]);

  const stats = gift.payload.chatStats;
  const targetCount = stats?.sayangCount || 312;
  const targetLabel = stats ? "sayang" : "kangen";
  const optLow = Math.max(12, Math.round(targetCount * 0.45));
  const optHigh = Math.round(targetCount * 1.45);
  const triviaOptions = [
    `${optLow.toLocaleString("id-ID")} kali`,
    `${targetCount.toLocaleString("id-ID")} kali`,
    `${optHigh.toLocaleString("id-ID")} kali`,
  ];
  const correctOpt = triviaOptions[1];

  const fallbackMomentImgs = [
    "/scenes/rainy-night.jpg",
    "/scenes/florist-interior.jpg",
    "/stickers/rekap-kita.jpg",
  ];

  const moments =
    gift.payload.photos.length > 0
      ? gift.payload.photos
      : [
          { id: "m1", url: "", caption: "Momen pertama yang nggak pernah lupa" },
          { id: "m2", url: "", caption: "Hari hujan & kopi hangat berdua" },
          { id: "m3", url: "", caption: "Momen nomor satu tahun ini 💛" },
        ];

  const currentMoment = moments[Math.min(momentIdx, moments.length - 1)];
  const rankNumber = moments.length - Math.min(momentIdx, moments.length - 1);
  const isDarkSlide = step === 5 || step === 6;

  const goStep = (next: number) => {
    soundEngine.cardFlip();
    setStep(next);
  };

  const advanceMoment = () => {
    soundEngine.cardFlip();
    if (momentIdx < moments.length - 1) {
      setMomentIdx((m) => m + 1);
    } else {
      setStep(6);
    }
  };

  const startLiveCountdown = () => {
    if (countdownNum !== null || fireworksFired) return;
    setCountdownNum(3);
    soundEngine.countdownTick();

    setTimeout(() => {
      setCountdownNum(2);
      soundEngine.countdownTick();
    }, 750);

    setTimeout(() => {
      setCountdownNum(1);
      soundEngine.countdownTick();
    }, 1500);

    setTimeout(() => {
      setCountdownNum(null);
      setFireworksFired(true);
      soundEngine.fireworkBoom();
      setTimeout(() => soundEngine.midnightBloom(), 240);
    }, 2250);
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden select-none">
      {/* Story-style segmented progress bar (7 slides) + Back Button */}
      <div className="absolute inset-x-4 top-3 z-30 flex items-center gap-2 pr-20">
        {step > 0 && (
          <button
            type="button"
            onClick={() => goStep(step - 1)}
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full backdrop-blur-sm cursor-pointer ${
              isDarkSlide
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-plum/10 text-plum hover:bg-plum/20"
            }`}
            aria-label="Slide sebelumnya"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        )}
        <div className="flex flex-1 gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => goStep(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                i <= step
                  ? isDarkSlide
                    ? "bg-[#ffd978]"
                    : "bg-plum"
                  : isDarkSlide
                  ? "bg-white/25"
                  : "bg-plum/20"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* SLIDE 0: THIS YEAR, WE... (CUT-PAPER COLLAGE INTRO) */}
        {step === 0 && (
          <motion.div
            key="r0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#ebe2ff] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(43,29,82,0.09) 1.25px, transparent 1.25px)",
              backgroundSize: "16px 16px",
            }}
          >
            <span className="pointer-events-none absolute left-6 top-16 text-xl rotate-12">✨</span>
            <span className="pointer-events-none absolute right-8 top-24 h-4 w-14 rotate-12 rounded-xs bg-[#9ef0c8]/80" />
            <span className="pointer-events-none absolute left-8 bottom-24 h-4 w-16 -rotate-6 rounded-xs bg-[#ffb3d6]/80" />

            <span className="sticker-pill -rotate-3 rounded-full bg-[#ffd978] px-4 py-1 font-display text-xs font-black text-plum">
              {stats ? `${stats.streakDays} HARI TANPA PUTUS` : "REKAP KITA · 2026"}
            </span>

            <h2 className="heading-rubik mt-5 text-4xl font-black leading-[1.02] text-plum">
              Tahun ini,
              <br />
              kita…
            </h2>

            <div className="relative mt-6 w-full max-w-[265px] rotate-1 rounded-2xl border-2 border-white bg-[#fffdf8] p-4 shadow-[0_12px_28px_-10px_rgba(43,29,82,0.18)]">
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]/85" />
              <p className="font-hand text-xl font-bold text-plum leading-snug">
                {stats
                  ? stats.dateRange
                  : `Cerita kecil untuk ${gift.recipientName || "Kamu"}`}
              </p>
              <p className="mt-1.5 text-xs font-medium text-plum/70 leading-relaxed">
                {gift.payload.windowNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => goStep(1)}
              className="mt-8 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg hover:bg-plum-deep cursor-pointer"
            >
              Mulai rekap →
            </button>
          </motion.div>
        )}

        {/* SLIDE 1: ANIMATED COUNT-UP TOTAL MESSAGES */}
        {step === 1 && (
          <motion.div
            key="r1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#fde5cf] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(43,29,82,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(43,29,82,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <span className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-plum/60">
              TOTAL OBROLAN KITA
            </span>

            <p className="heading-rubik mt-3 text-5xl font-black text-[#5b3df5]">
              <AnimatedNumber target={stats?.totalMessages || 12480} />
            </p>
            <p className="font-editorial italic text-base font-bold text-plum">
              pesan yang kita kirim berdua
            </p>

            <div className="mt-6 flex flex-col items-center gap-2.5 w-full max-w-[255px]">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="sticker-pill -rotate-2 self-start rounded-2xl bg-white px-4 py-2 text-xs font-extrabold text-plum"
              >
                🌙 {(stats?.lateNightCount || 4120).toLocaleString("id-ID")} chat malam
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="sticker-pill rotate-2 self-end rounded-2xl bg-[#9ef0c8] px-4 py-2 text-xs font-extrabold text-plum"
              >
                💌 {(stats?.stickerCount || 1840).toLocaleString("id-ID")} stiker dikirim
              </motion.div>
              <motion.div
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="sticker-pill -rotate-1 self-center rounded-2xl bg-[#ffd978] px-4 py-2 text-xs font-extrabold text-plum"
              >
                🔥 {stats?.streakDays || 154} hari streak tanpa putus!
              </motion.div>
            </div>

            <button
              type="button"
              onClick={() => goStep(2)}
              className="mt-8 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Lanjut main tebak-tebakan →
            </button>
          </motion.div>
        )}

        {/* SLIDE 2: INTERACTIVE GUESS-FIRST TRIVIA */}
        {step === 2 && (
          <motion.div
            key="r2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#dff6ea] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(43,29,82,0.08) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            <span className="font-display text-[11px] font-black uppercase tracking-[0.2em] text-plum/60">
              TEBAK DULU!
            </span>

            <motion.div
              animate={pickedTrivia ? { rotate: 0, scale: [1, 1.05, 1] } : { rotate: -2 }}
              className="relative mt-4 w-full max-w-[265px] rounded-3xl border-2 border-white bg-[#fffdf8] p-5 shadow-[0_14px_30px_-10px_rgba(43,29,82,0.18)]"
            >
              <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 rounded-xs bg-[#ffb3d6]/85" />
              <p className="heading-rubik text-5xl font-black text-[#5b3df5]">
                {pickedTrivia ? (
                  <AnimatedNumber target={targetCount} suffix="×" />
                ) : (
                  "???"
                )}
              </p>
              <p className="mt-2 text-xs font-bold text-plum/80 leading-snug">
                Berapa kali kata “{targetLabel}” muncul di chat kita?
              </p>
            </motion.div>

            {!pickedTrivia ? (
              <div className="mt-5 flex w-full max-w-[255px] flex-col gap-2.5">
                {triviaOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      setPickedTrivia(opt);
                    }}
                    className={`sticker-pill rounded-2xl bg-white py-2.5 font-display text-xs font-black text-plum hover:bg-[#ffd978] transition-colors cursor-pointer ${
                      idx === 1 ? "rotate-1" : "-rotate-1"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 w-full max-w-[255px] space-y-3"
              >
                <p className="rounded-2xl bg-white/85 px-4 py-2.5 text-xs font-extrabold text-plum shadow-xs">
                  {pickedTrivia === correctOpt
                    ? `🎯 Tepat banget! ${correctOpt} kita bilang ${targetLabel}.`
                    : `😄 Jawabannya ${correctOpt}! Nggak pernah bosan ya.`}
                </p>
                <button
                  type="button"
                  onClick={() => goStep(3)}
                  className="w-full rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
                >
                  Lihat bulan paling seru →
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* SLIDE 3: BEST MONTH CALENDAR */}
        {step === 3 && (
          <motion.div
            key="r3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-[#fff3d1] px-6 text-center text-plum"
          >
            <div className="w-full max-w-[265px] rotate-1 overflow-hidden rounded-3xl border-[3px] border-white bg-white shadow-[0_16px_34px_-12px_rgba(43,29,82,0.2)]">
              <div className="bg-[#ff5fa2] py-2 font-display text-xs font-black uppercase tracking-widest text-white">
                BULAN PALING SERU
              </div>
              <div className="p-5">
                <p className="heading-rubik text-3xl font-black text-plum">
                  {stats ? stats.bestMonth : "Oktober 2026"}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-plum/70">
                  {(stats?.bestMonthCount || 22710).toLocaleString("id-ID")} pesan · puncak jam{" "}
                  <strong>{stats?.peakHour || "22:00 WIB"}</strong>
                </p>

                <div className="mt-4 flex items-end justify-center gap-2 h-14 px-2">
                  {[58, 48, 44, 100, 42, 30].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.08, duration: 0.45 }}
                      className={`w-6 rounded-t-md ${
                        i === 3 ? "bg-[#5b3df5]" : "bg-[#ebe2ff]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="sticker-pill mt-4 -rotate-1 rounded-2xl bg-[#9ef0c8] px-4 py-2 text-xs font-extrabold text-plum">
              🏆 Hari terheboh: {stats?.busiestDay || "16 Juli 2026"} (
              {(stats?.busiestDayCount || 1882).toLocaleString("id-ID")} pesan!)
            </div>

            <button
              type="button"
              onClick={() => goStep(4)}
              className="mt-6 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Lagu & tempat kita →
            </button>
          </motion.div>
        )}

        {/* SLIDE 4: INTERACTIVE VINYL SONG & FAVORITE PLACE */}
        {step === 4 && (
          <motion.div
            key="r4-song-place"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="relative flex h-full w-full flex-col items-center justify-center gap-4 bg-[#fce9f3] px-6 text-center text-plum"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,95,162,0.12) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Interactive Tappable Spinning Vinyl Song Card */}
            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                setVinylPulse((v) => v + 1);
              }}
              className="relative w-full max-w-[270px] -rotate-1 rounded-3xl border-[3px] border-white bg-white p-4 text-left shadow-lg flex items-center gap-3.5 hover:scale-[1.02] active:scale-95 transition-transform cursor-pointer"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-plum text-[#ffd978] shadow-md"
              >
                <Disc3 className="w-8 h-8" />
              </motion.div>
              <div className="min-w-0">
                <p className="font-display text-[10px] font-black uppercase tracking-wider text-[#ff5fa2]">
                  LAGU KITA · KETUK PIRINGAN ♪
                </p>
                <p className="heading-rubik truncate text-base font-black text-plum">
                  {gift.payload.songTitle || "Bergema Sampai Selamanya"}
                </p>
                <p className="truncate text-xs font-semibold text-plum/60">
                  {gift.payload.songArtist || "Lagu favorit kita"}
                </p>
              </div>
              {vinylPulse > 0 && (
                <motion.span
                  key={vinylPulse}
                  initial={{ y: 0, opacity: 1, scale: 0.8 }}
                  animate={{ y: -36, opacity: 0, scale: 1.3 }}
                  transition={{ duration: 0.7 }}
                  className="pointer-events-none absolute right-4 top-2 text-lg font-black text-[#ff5fa2]"
                >
                  ♪ ♫
                </motion.span>
              )}
            </button>

            <div className="w-full max-w-[270px] rotate-1 rounded-3xl border-[3px] border-white bg-[#fffdf8] p-4 text-left shadow-lg">
              <div className="flex items-center gap-2 text-violet-brand">
                <MapPin className="w-4 h-4 fill-[#ffd978]" />
                <span className="font-display text-[10px] font-black uppercase tracking-wider">
                  TEMPAT FAVORIT KITA
                </span>
              </div>
              <p className="heading-rubik mt-1.5 text-lg font-black text-plum">
                {gift.payload.favoritePlace || "Kafe langganan berdua"}
              </p>
              <p className="mt-1 font-hand text-lg font-bold text-plum/75 leading-snug">
                “{gift.payload.favoritePlaceNote || "Tempat paling sering bikin lupa waktu."}”
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setMomentIdx(0);
                goStep(5);
              }}
              className="mt-2 w-full max-w-[240px] rounded-full bg-plum py-3 font-display text-xs font-black text-white shadow-lg cursor-pointer"
            >
              Geser Top Momen (#{moments.length} → #1) →
            </button>
          </motion.div>
        )}

        {/* SLIDE 5: SWIPEABLE POLAROID STACK (#5 -> #1) */}
        {step === 5 && (
          <motion.div
            key={`r5-moment-${momentIdx}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -40 }}
            className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#33247a] via-[#4636a8] to-[#24185e] px-6 text-center text-white"
          >
            <span className="sticker-pill -rotate-3 rounded-full bg-[#ffd978] px-4 py-1 font-display text-xs font-black text-plum">
              {rankNumber === 1 ? "🏆 MOMEN TERBAIK #1" : `MOMEN TERBAIK #${rankNumber}`}
            </span>

            {/* Swipeable Polaroid Card Stack */}
            <div className="relative mt-5 w-full max-w-[255px]">
              {/* Back decorative stacked card */}
              {momentIdx < moments.length - 1 && (
                <div className="pointer-events-none absolute inset-0 -rotate-4 translate-y-2 rounded-2xl bg-white/25" />
              )}

              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 55) {
                    advanceMoment();
                  }
                }}
                whileDrag={{ rotate: 6, scale: 1.03 }}
                className="relative z-10 rotate-1 rounded-2xl bg-white p-3 pb-5 text-plum shadow-2xl cursor-grab active:cursor-grabbing touch-none"
              >
                <span className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 rounded-xs bg-[#ffd978]" />
                <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#ebe2ff]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      currentMoment.url ||
                      fallbackMomentImgs[momentIdx % fallbackMomentImgs.length]
                    }
                    alt={currentMoment.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 font-hand text-2xl font-bold text-plum leading-tight">
                  {currentMoment.caption}
                </p>
              </motion.div>
            </div>

            <p className="mt-3 text-[11px] font-semibold text-white/65">
              👆 Geser kartu ke kiri/kanan atau ketuk tombol di bawah
            </p>

            <button
              type="button"
              onClick={advanceMoment}
              className="sticker-pill mt-3 w-full max-w-[240px] rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
            >
              {momentIdx < moments.length - 1
                ? `Lanjut ke #${rankNumber - 1} →`
                : "Hitung mundur tahun baru →"}
            </button>
          </motion.div>
        )}

        {/* SLIDE 6: LIVE 3-2-1 COUNTDOWN + REAL CANVAS FIREWORKS + NEXT YEAR'S PROMISE */}
        {step === 6 && (
          <motion.div
            key="r6-countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#09061b] via-[#130e36] to-[#1e154d] px-6 pt-14 pb-7 text-center text-white"
          >
            {/* Glowing Full Moon & Twinkling Stars */}
            <span className="pointer-events-none absolute right-8 top-12 h-11 w-11 rounded-full bg-[#fff3c4] shadow-[0_0_38px_#ffd978]" />
            {[12, 24, 38, 54, 68, 82, 18, 46, 74, 90].map((l, idx) => (
              <motion.span
                key={idx}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8 + (idx % 3) * 0.6, repeat: Infinity }}
                style={{ left: `${l}%`, top: `${10 + (idx % 4) * 11}%` }}
                className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#ffd978]"
              />
            ))}

            {/* REAL HTML5 CANVAS FIREWORKS */}
            <FireworksCanvas active={fireworksFired} />

            {/* Live 3-2-1 Countdown Overlay OR Promise Card */}
            <div className="relative z-20 mt-8 w-full max-w-[275px]">
              {countdownNum !== null ? (
                <motion.div
                  key={countdownNum}
                  initial={{ scale: 2.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="py-12"
                >
                  <p className="heading-rubik text-8xl font-black text-[#ffd978] drop-shadow-[0_0_30px_rgba(255,217,120,0.8)]">
                    {countdownNum}
                  </p>
                </motion.div>
              ) : fireworksFired ? (
                <>
                  <p className="font-editorial italic text-2xl font-bold text-white drop-shadow">
                    Selamat tahun baru! 🎆
                  </p>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4 rounded-2xl border border-white/25 bg-[#120d2e]/80 p-4 text-left backdrop-blur-md shadow-2xl"
                  >
                    <p className="font-display text-[10px] font-black uppercase tracking-widest text-[#ffd978]">
                      JANJI TAHUN DEPAN
                    </p>
                    <p className="mt-2 font-editorial text-xs leading-relaxed text-white/95">
                      “{gift.payload.nextYearPromise || gift.payload.letterBody}”
                    </p>
                    <p className="mt-2 text-right font-hand text-2xl font-bold text-[#ffd978]">
                      — {gift.senderName || "Aku"}
                    </p>
                  </motion.div>
                </>
              ) : (
                <>
                  <p className="font-editorial italic text-2xl font-bold text-white">
                    2026 hampir berakhir.
                  </p>
                  <p className="mt-2 text-xs text-white/75 leading-relaxed">
                    Siap hitung mundur bersama dan membuka janji tahun depan dari{" "}
                    <strong className="text-[#ffd978]">{gift.senderName || "Aku"}</strong>?
                  </p>
                </>
              )}
            </div>

            <div className="relative z-20 w-full max-w-[250px] mb-12">
              {!fireworksFired && countdownNum === null ? (
                <button
                  type="button"
                  onClick={startLiveCountdown}
                  className="sticker-pill w-full rounded-full bg-[#ffd978] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  🎆 Mulai hitung mundur 3 · 2 · 1
                </button>
              ) : fireworksFired ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onComplete();
                  }}
                  className="sticker-pill w-full rounded-full bg-[#9ef0c8] py-3 font-display text-xs font-black text-plum cursor-pointer"
                >
                  Buka lembar stiker →
                </button>
              ) : null}
            </div>

            {/* Full-width City Skyline Silhouette anchored at bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-1 px-1">
              {[48, 76, 56, 94, 68, 86, 52, 74, 44].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}px` }}
                  className="flex-1 rounded-t-sm bg-[#0f0a29] p-1.5 grid grid-cols-2 gap-1 content-start"
                >
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/85 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/35 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/50 rounded-[1px]" />
                  <span className="h-1.5 w-1.5 bg-[#ffd978]/80 rounded-[1px]" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
