"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

const ITEMS = [
  { name: "1x Senyum bikin tenang", price: "∞" },
  { name: "1x Sabar dengerin cerita", price: "∞" },
  { name: "1x Peluk pas lagi capek", price: "GRATIS" },
  { name: "1x Jadi rumah terbaik", price: "∞" },
];

export function LoveReceiptStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [printed, setPrinted] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [torn, setTorn] = useState(false);
  const [bonusPrinted, setBonusPrinted] = useState(false);

  return (
    <motion.div
      key="receipt-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full max-w-xs flex-col items-center rounded-[28px] bg-[#2c1f16] p-5 text-center text-white border border-white/15 shadow-2xl"
    >
      {/* Retro Mini Thermal POS Printer Top */}
      <div className="w-full rounded-2xl bg-[#f5f0e6] p-3 text-plum shadow-inner">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="font-mono text-[10px] font-bold uppercase text-plum/60">
            MINI POS · TOKO KENANGAN
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#2b1d52]/85" />
      </div>

      {/* Receipt Paper Output */}
      {!printed ? (
        <div className="my-8 space-y-3">
          <p className="text-xs text-white/75">
            Ada struk khusus untuk{" "}
            <strong className="text-[#ffd978]">{gift.recipientName || "Kamu"}</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.ribbonPull();
              setPrinted(true);
            }}
            className="sticker-pill rounded-full bg-[#2e8b57] px-6 py-2.5 font-display text-xs font-black text-white cursor-pointer"
          >
            🖨️ CETAK STRUK
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: torn ? 14 : 0, opacity: 1, rotate: torn ? -2 : 0 }}
          transition={{ duration: 0.55 }}
          className="relative -mt-1 w-[92%] rounded-b-md bg-[#fbf9f5] px-4 py-4 text-left font-mono text-[11px] text-plum shadow-xl"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 96%, 95% 100%, 90% 96%, 85% 100%, 80% 96%, 75% 100%, 70% 96%, 65% 100%, 60% 96%, 55% 100%, 50% 96%, 45% 100%, 40% 96%, 35% 100%, 30% 96%, 25% 100%, 20% 96%, 15% 100%, 10% 96%, 5% 100%, 0 96%)",
          }}
        >
          <p className="text-center font-bold tracking-widest border-b border-dashed border-plum/30 pb-2">
            ★ TOKO KENANGAN ★
          </p>
          <p className="mt-1.5 text-[10px] text-plum/60">
            KASIR: {(gift.senderName || "AKU").toUpperCase()}
          </p>

          <div className="mt-2.5 space-y-1.5">
            {ITEMS.map((item) => (
              <div key={item.name} className="flex justify-between gap-2">
                <span className="truncate">{item.name}</span>
                <span className="font-bold">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 border-t border-dashed border-plum/30 pt-2 flex justify-between font-bold text-xs">
            <span>TOTAL</span>
            <span>TAK TERNILAI</span>
          </div>

          {/* Barcode */}
          <div className="mt-3 flex justify-center gap-[2px] opacity-75">
            {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2, 1].map((w, i) => (
              <span
                key={i}
                style={{ width: `${w}px` }}
                className="h-6 bg-plum inline-block"
              />
            ))}
          </div>

          {/* Emerald PAID / LUNAS Rubber Stamp */}
          {stamped && (
            <motion.div
              initial={{ scale: 2.2, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 0.78, rotate: -12 }}
              className="pointer-events-none absolute right-3 top-14 rounded-lg border-[3px] border-[#2e8b57] px-2.5 py-0.5 font-display text-sm font-black tracking-widest text-[#2e8b57]"
            >
              LUNAS
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Bonus Hidden Receipt */}
      {bonusPrinted && (
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-3 w-[92%] rounded-xl bg-[#ffd978] p-3 font-mono text-[11px] font-bold text-plum shadow-md"
        >
          🎟️ KUPON BONUS: Traktiran makan / kopi kapan pun kamu mau!
        </motion.div>
      )}

      {/* Step Controls */}
      {printed && !stamped && (
        <button
          type="button"
          onClick={() => {
            soundEngine.sealCrack();
            setStamped(true);
          }}
          className="mt-4 w-full rounded-full bg-[#2e8b57] py-2.5 font-display text-xs font-black text-white cursor-pointer"
        >
          ✅ Cap stempel LUNAS
        </button>
      )}

      {stamped && !torn && (
        <button
          type="button"
          onClick={() => {
            soundEngine.ribbonPull();
            setTorn(true);
          }}
          className="mt-4 w-full rounded-full bg-[#ffd978] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          ✂️ Robek struk dari mesin
        </button>
      )}

      {torn && !bonusPrinted && (
        <button
          type="button"
          onClick={() => {
            soundEngine.sparkle();
            setBonusPrinted(true);
          }}
          className="mt-4 w-full rounded-full bg-[#9ef0c8] py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          🎁 Cetak struk bonus tersembunyi!
        </button>
      )}

      {bonusPrinted && (
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onComplete();
          }}
          className="mt-4 w-full rounded-full bg-white py-2.5 font-display text-xs font-black text-plum cursor-pointer"
        >
          Lanjut baca surat →
        </button>
      )}
    </motion.div>
  );
}
