import type { Metadata } from "next";
import {
  Rubik,
  Plus_Jakarta_Sans,
  Fraunces,
  Caveat,
  Space_Mono,
  Big_Shoulders,
  Press_Start_2P,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-pixel-font",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "giftmu — Kado digital interaktif, dibuka pelan-pelan",
  description:
    "Kado digital interaktif: masukkan kenanganmu, kirim satu link privat, dan biarkan mereka membukanya pelan-pelan di HP tanpa perlu aplikasi.",
  openGraph: {
    title: "giftmu — Kado digital interaktif, dibuka pelan-pelan",
    description:
      "Pilih dari 34 template kado digital interaktif. Tambahkan foto, surat, musik, dan kunci rahasia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${rubik.variable} ${jakarta.variable} ${fraunces.variable} ${caveat.variable} ${spaceMono.variable} ${bigShoulders.variable} ${pressStart.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-stationery text-plum"
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
