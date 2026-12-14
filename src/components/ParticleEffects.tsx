"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const SPARKLE_SPOTS = [
  { id: 1, x: "10%", y: "18%", delay: 0, dur: 2.6, char: "✦", color: "#ffd978", size: 12 },
  { id: 2, x: "86%", y: "14%", delay: 0.5, dur: 3.1, char: "✧", color: "#ff8ec4", size: 14 },
  { id: 3, x: "20%", y: "74%", delay: 1.1, dur: 2.8, char: "✦", color: "#9ef0c8", size: 11 },
  { id: 4, x: "82%", y: "68%", delay: 0.8, dur: 3.4, char: "✦", color: "#ffd978", size: 13 },
  { id: 5, x: "52%", y: "12%", delay: 1.5, dur: 2.9, char: "·", color: "#ffffff", size: 18 },
  { id: 6, x: "90%", y: "42%", delay: 0.3, dur: 3.2, char: "✧", color: "#e8ddff", size: 12 },
  { id: 7, x: "8%", y: "48%", delay: 1.8, dur: 2.7, char: "✦", color: "#ffb3d6", size: 10 },
];

export function AmbientSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {SPARKLE_SPOTS.map((s) => (
        <motion.span
          key={s.id}
          initial={{ opacity: 0, scale: 0.6, y: 0 }}
          animate={{
            opacity: [0, 0.85, 0],
            scale: [0.6, 1.25, 0.6],
            y: [-6, -18, -6],
            rotate: [0, 20, -10],
          }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: s.x,
            top: s.y,
            color: s.color,
            fontSize: `${s.size}px`,
          }}
          className="absolute select-none drop-shadow-[0_0_6px_rgba(255,217,120,0.6)]"
        >
          {s.char}
        </motion.span>
      ))}
    </div>
  );
}

const CONFETTI_COLORS = [
  "#ffd978",
  "#ff5fa2",
  "#9ef0c8",
  "#b497ff",
  "#ffffff",
  "#ff8f6b",
];

const BURST_PARTICLES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.12;
  const dist = 65 + (i % 4) * 32;
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 18,
    rot: (i % 2 === 0 ? 1 : -1) * (140 + (i % 5) * 45),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    isStar: i % 3 === 0,
    w: i % 2 === 0 ? 8 : 6,
    h: i % 2 === 0 ? 8 : 12,
  };
});

export function SprinkleBurst({ burstKey }: { burstKey: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {burstKey > 0 && (
          <div key={burstKey} className="relative flex items-center justify-center">
            {BURST_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{
                  x: p.tx,
                  y: p.ty + 28,
                  scale: [0, 1.25, 0.85, 0],
                  opacity: [1, 1, 0.9, 0],
                  rotate: p.rot,
                }}
                transition={{
                  duration: 0.95,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  color: p.color,
                  backgroundColor: p.isStar ? "transparent" : p.color,
                  width: p.isStar ? "auto" : `${p.w}px`,
                  height: p.isStar ? "auto" : `${p.h}px`,
                }}
                className={`absolute select-none ${
                  p.isStar ? "text-sm font-black leading-none" : "rounded-[3px]"
                }`}
              >
                {p.isStar ? "✦" : ""}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
