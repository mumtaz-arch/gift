"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GiftRecord } from "@/lib/gift-storage";
import { soundEngine } from "@/lib/sound";

export function PhotoAlbumStage({
  gift,
  onComplete,
}: {
  gift: GiftRecord;
  onComplete: () => void;
}) {
  const [page, setPage] = useState(0); // 0 = cover, 1..N = photos, N+1 = face-down photo
  const [flippedLast, setFlippedLast] = useState(false);

  const photos =
    gift.payload.photos.length > 0
      ? gift.payload.photos
      : [
          { id: "a1", url: "/scenes/rainy-night.jpg", caption: "Hari pertama kita jalan berdua" },
          { id: "a2", url: "/scenes/kraft-envelope-wood.jpg", caption: "Kopi hangat & obrolan panjang" },
        ];

  const fallbackImgs = [
    "/scenes/rainy-night.jpg",
    "/scenes/kraft-envelope-wood.jpg",
    "/stickers/album-foto.jpg",
  ];

  const totalPages = photos.length + 1;

  return (
    <motion.div
      key="photo-album-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#1b1410] px-5 text-center text-white"
    >
      <AnimatePresence mode="wait">
        {/* COVER */}
        {page === 0 && (
          <motion.div
            key="album-cover"
            initial={{ rotate: -2, scale: 0.94, opacity: 0 }}
            animate={{ rotate: -1, scale: 1, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            className="relative flex h-80 w-60 flex-col items-center justify-center rounded-r-2xl rounded-l-md border-l-[12px] border-[#8f5859] bg-[#b57b7c] p-6 shadow-2xl"
          >
            <span className="pointer-events-none absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-[#f4ede0]/85" />
            <div className="relative z-10 rounded-xl bg-[#f4ede0] px-4 py-3 text-plum shadow-md">
              <p className="font-editorial text-lg font-bold text-[#7d2932]">
                Album Kita
              </p>
              <p className="font-hand text-base font-bold text-plum/75">
                untuk {gift.recipientName || "Kamu"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.ribbonPull();
                setPage(1);
              }}
              className="sticker-pill relative z-10 mt-8 rounded-full bg-[#ffd978] px-5 py-2 font-display text-xs font-black text-plum cursor-pointer"
            >
              🎀 Buka sampul album
            </button>
          </motion.div>
        )}

        {/* PHOTO PAGES */}
        {page >= 1 && page <= photos.length && (
          <motion.div
            key={`album-page-${page}`}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            className="flex w-full max-w-[275px] flex-col items-center rounded-r-2xl rounded-l-sm border-l-[8px] border-[#d8cbb5] bg-[#f4ede0] p-5 text-plum shadow-2xl"
          >
            <p className="self-end font-mono text-[10px] font-bold text-[#7d2932]/65">
              HALAMAN {page}/{photos.length}
            </p>
            <div className="mt-2 aspect-square w-full overflow-hidden rounded-lg border-[5px] border-white bg-white shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[page - 1].url || fallbackImgs[(page - 1) % fallbackImgs.length]}
                alt={photos[page - 1].caption}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-hand text-2xl font-bold text-[#7d2932] leading-tight">
              {photos[page - 1].caption}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setPage((p) => p + 1);
              }}
              className="mt-4 w-full rounded-full bg-[#7d2932] py-2.5 font-display text-xs font-black text-white cursor-pointer"
            >
              Balik halaman →
            </button>
          </motion.div>
        )}

        {/* FACE-DOWN LAST PHOTO + POCKET LETTER */}
        {page === totalPages && (
          <motion.div
            key="album-last"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex w-full max-w-[270px] flex-col items-center rounded-2xl bg-[#f4ede0] p-5 text-plum shadow-2xl"
          >
            <p className="font-display text-[10px] font-black uppercase tracking-widest text-[#7d2932]/70">
              FOTO TERAKHIR DI SAKU BELAKANG
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.sparkle();
                setFlippedLast(true);
              }}
              className="mt-4 flex h-44 w-44 items-center justify-center overflow-hidden rounded-xl border-[5px] border-white bg-[#d8c7b0] shadow-lg cursor-pointer"
            >
              {flippedLast ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photos[0].url || "/stickers/album-foto.jpg"}
                  alt="Foto terakhir"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-hand text-xl font-bold text-[#4a2e1c] px-4">
                  Ketuk untuk membalik foto terakhir ✨
                </span>
              )}
            </button>

            {flippedLast && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.ribbonPull();
                  onComplete();
                }}
                className="mt-5 w-full rounded-full bg-plum py-2.5 font-display text-xs font-black text-white cursor-pointer"
              >
                Tarik surat dari saku album →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
