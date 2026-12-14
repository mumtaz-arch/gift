"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { soundEngine } from "@/lib/sound";

const SHARDS = [
  { x: -58, y: -44, rot: -145, w: 12, h: 9 },
  { x: 52, y: -50, rot: 120, w: 10, h: 11 },
  { x: -64, y: 24, rot: -95, w: 11, h: 8 },
  { x: 60, y: 32, rot: 165, w: 13, h: 9 },
  { x: -18, y: -68, rot: -60, w: 9, h: 9 },
  { x: 24, y: 64, rot: 85, w: 10, h: 8 },
  { x: -34, y: 56, rot: -130, w: 8, h: 10 },
  { x: 42, y: -12, rot: 75, w: 9, h: 9 },
];

export function WaxSealStage({ onCracked }: { onCracked: () => void }) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [cracked, setCracked] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startHold = () => {
    if (cracked || intervalRef.current) return;
    setHolding(true);
    soundEngine.tap();

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 5);
        if (next % 25 === 0 && next < 100) {
          soundEngine.pinKey();
        }
        if (next >= 100) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setHolding(false);
          setCracked(true);
          soundEngine.sealCrack();
          setTimeout(() => soundEngine.ribbonPull(), 140);
          setTimeout(() => onCracked(), 650);
        }
        return next;
      });
    }, 48);
  };

  const stopHold = () => {
    setHolding(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (!cracked) {
      setProgress(0);
    }
  };

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress / 100);

  return (
    <motion.div
      key="wax-seal-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#24160d] select-none"
    >
      {/* Overhead Rustic Wood Table + Physical Crumpled Kraft Envelope */}
      <motion.img
        src="/scenes/kraft-envelope-wood.jpg"
        alt="Sealed kraft envelope on wooden table"
        animate={
          holding && !cracked
            ? {
                x: [-1.8, 1.8, -1.5, 1.5, 0],
                y: [-1, 1, -1, 1, 0],
                scale: 1 + progress * 0.0005,
              }
            : cracked
            ? { scale: 1.07, opacity: 0.7 }
            : { scale: 1 }
        }
        transition={
          holding
            ? { duration: 0.16, repeat: Infinity }
            : { duration: 0.45, ease: "easeOut" }
        }
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Interactive Press & Hold Wax Seal Center Target */}
      <div className="relative z-20 flex items-center justify-center">
        {/* Flying Crimson Wax Shards when Cracked */}
        {cracked &&
          SHARDS.map((s, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
              animate={{
                x: s.x,
                y: s.y,
                scale: [1, 1.15, 0.3],
                rotate: s.rot,
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: `${s.w}px`, height: `${s.h}px` }}
              className="pointer-events-none absolute rounded-[3px] bg-gradient-to-br from-[#c9344c] to-[#7a1622] shadow-md"
            />
          ))}

        {/* Circular Progress Ring + Holdable Seal Button */}
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          className="relative flex h-24 w-24 items-center justify-center rounded-full focus:outline-none cursor-pointer touch-none"
          aria-label="Tekan dan tahan segel lilin"
        >
          <svg
            width="84"
            height="84"
            viewBox="0 0 84 84"
            className="pointer-events-none -rotate-90 drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
          >
            <circle
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3.5"
            />
            <circle
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
            />
          </svg>

          {/* Subtle pulse halo when idle */}
          {!holding && !cracked && (
            <motion.span
              animate={{ scale: [0.95, 1.18, 0.95], opacity: [0.45, 0.1, 0.45] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="pointer-events-none absolute h-16 w-16 rounded-full border-2 border-white/60"
            />
          )}
        </button>
      </div>

      {/* Editorial Tracked Caption Below Envelope */}
      <div className="pointer-events-none absolute inset-x-0 bottom-20 z-20 text-center px-6">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.24em] text-[#f5ead6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          {cracked
            ? "SEGEL TERBUKA ✨"
            : holding
            ? `MENAHAN SEGEL… ${progress}%`
            : "TEKAN & TAHAN SEGELNYA"}
        </p>
      </div>
    </motion.div>
  );
}
