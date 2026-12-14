"use client";

import React, { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Check, Heart } from "lucide-react";

interface HeartQrCodeProps {
  url: string;
  recipientName?: string;
  senderName?: string;
  size?: number;
}

export function HeartQrCode({
  url,
  recipientName = "Kamu",
  senderName = "Aku",
  size = 156,
}: HeartQrCodeProps) {
  const qrWrapRef = useRef<HTMLDivElement>(null);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadHeartQr = () => {
    const qrCanvas = qrWrapRef.current?.querySelector("canvas");
    if (!qrCanvas) return;

    const out = document.createElement("canvas");
    out.width = 760;
    out.height = 880;
    const ctx = out.getContext("2d");
    if (!ctx) return;

    // Soft lavender-pink stationery background
    ctx.fillStyle = "#fff5fa";
    ctx.fillRect(0, 0, out.width, out.height);

    // Subtle polka dots
    ctx.fillStyle = "rgba(255, 95, 162, 0.14)";
    for (let x = 26; x < out.width; x += 34) {
      for (let y = 26; y < out.height; y += 34) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw giant romantic pink heart silhouette behind QR
    ctx.save();
    ctx.translate(380, 415);
    ctx.scale(1.12, 1.12);
    ctx.beginPath();
    ctx.moveTo(0, 225);
    ctx.bezierCurveTo(-290, 50, -310, -185, -145, -240);
    ctx.bezierCurveTo(-50, -272, 0, -195, 0, -155);
    ctx.bezierCurveTo(0, -195, 50, -272, 145, -240);
    ctx.bezierCurveTo(310, -185, 290, 50, 0, 225);
    ctx.closePath();
    ctx.fillStyle = "#ff5fa2";
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    ctx.restore();

    // White rounded tile for crisp scannability
    const qrBoxSize = 310;
    const qrX = (out.width - qrBoxSize) / 2;
    const qrY = 218;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36, 30);
    ctx.fill();

    // Draw QR code canvas
    ctx.drawImage(qrCanvas, qrX, qrY, qrBoxSize, qrBoxSize);

    // Center heart emblem over QR (safe with level="H")
    const cx = out.width / 2;
    const cy = qrY + qrBoxSize / 2;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff3d7f";
    ctx.beginPath();
    ctx.moveTo(cx, cy + 16);
    ctx.bezierCurveTo(cx - 22, cy + 2, cx - 24, cy - 16, cx - 10, cy - 19);
    ctx.bezierCurveTo(cx - 2, cy - 21, cx, cy - 13, cx, cy - 11);
    ctx.bezierCurveTo(cx, cy - 13, cx + 2, cy - 21, cx + 10, cy - 19);
    ctx.bezierCurveTo(cx + 24, cy - 16, cx + 22, cy + 2, cx, cy + 16);
    ctx.closePath();
    ctx.fill();

    // Header & footer captions
    ctx.fillStyle = "#2b1d52";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Untuk ${recipientName} ♥`, 380, 96);

    ctx.fillStyle = "#5f5082";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`dari ${senderName} · scan untuk buka kadomu`, 380, 775);

    ctx.fillStyle = "#ff5fa2";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("giftmu", 380, 822);

    const link = document.createElement("a");
    link.download = `qr-hati-${recipientName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = out.toDataURL("image/png");
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 1800);
  };

  const safeQrValue =
    !url
      ? "https://coba-gift.vercel.app"
      : url.length > 2200
      ? url.split("?")[0]
      : url;

  const qrLevel: "L" | "M" | "H" =
    safeQrValue.length > 1200 ? "L" : safeQrValue.length > 750 ? "M" : "H";

  return (
    <div className="flex flex-col items-center">
      {/* Heart-Framed QR Sticker Container */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: size + 112, height: size + 104 }}
      >
        {/* Decorative Heart Silhouette SVG behind QR */}
        <svg
          viewBox="0 0 260 250"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_12px_22px_rgba(255,95,162,0.34)]"
          aria-hidden="true"
        >
          <path
            d="M130 242 C24 176 4 94 52 40 C82 6 118 22 130 48 C142 22 178 6 208 40 C256 94 236 176 130 242 Z"
            fill="#ff5fa2"
            stroke="#ffffff"
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </svg>

        {/* Crisp White Scannable QR Box with Centered Heart Badge */}
        <div
          ref={qrWrapRef}
          className="relative z-10 -mt-3 flex items-center justify-center rounded-2xl bg-white p-2 shadow-md"
        >
          <QRCodeCanvas
            value={safeQrValue}
            size={Math.round(size * 0.78)}
            level={qrLevel}
            fgColor="#2b1d52"
            bgColor="#ffffff"
          />
          <span className="pointer-events-none absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#ff3d7f] shadow-sm">
            <Heart className="w-4 h-4 text-white fill-white" />
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownloadHeartQr}
        className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#ff5fa2] px-4 py-2 font-display text-xs font-extrabold text-white shadow-sm hover:brightness-95 active:scale-95 transition-all cursor-pointer"
      >
        {downloaded ? (
          <>
            <Check className="w-3.5 h-3.5" /> QR Hati tersimpan!
          </>
        ) : (
          <>
            <Download className="w-3.5 h-3.5" /> Download QR Hati (PNG)
          </>
        )}
      </button>
    </div>
  );
}
