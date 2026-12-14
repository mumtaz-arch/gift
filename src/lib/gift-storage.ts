import { getSupabaseClient } from "./supabase";
import type { Locale } from "./i18n";
import type { ChatStats } from "./wa-parser";

export type WrapStyle =
  | "auto"
  | "lavender"
  | "sunny"
  | "mint"
  | "rose"
  | "red"
  | "midnight"
  | "kraft";
export type LockType = "none" | "pin" | "date" | "word";

export interface GiftPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface BouquetStem {
  id: string;
  flower: string;
  emoji: string;
  color: string;
  meaning: string;
  memory: string;
  photoUrl?: string;
}

export type BouquetPaperColor =
  | "kraft"
  | "blush"
  | "milk"
  | "black"
  | "lilac"
  | "sage";

export interface GiftPayload {
  windowNote: string;
  letterTitle: string;
  letterBody: string;
  questionPrompt: string;
  questionYes: string;
  questionNo: string;
  photos: GiftPhoto[];
  musicTitle: string;
  musicMood: "rainy" | "musicbox" | "lofi" | "acoustic";
  closingNote: string;
  stickerNote: string;
  songTitle?: string;
  songArtist?: string;
  favoritePlace?: string;
  favoritePlaceNote?: string;
  nextYearPromise?: string;
  chatStats?: ChatStats;
  bouquetSlipNote?: string;
  bouquetPaper?: BouquetPaperColor;
  bouquetRibbonText?: string;
  bouquetFinaleNote?: string;
  bouquetStems?: BouquetStem[];
}

export interface GiftRecord {
  id: string;
  slug: string;
  templateSlug: string;
  language: Locale;
  senderName: string;
  recipientName: string;
  title: string;
  payload: GiftPayload;
  wrapStyle: WrapStyle;
  lockType: LockType;
  lockCode: string;
  lockHint: string;
  openCount: number;
  createdAt: string;
  lastOpenedAt?: string;
}

const MY_GIFTS_KEY = "giftmu_published_gifts_v1";
const DRAFT_PREFIX = "giftmu_draft_v1_";

export function createDefaultGiftPayload(templateTitle: string): GiftPayload {
  return {
    windowNote: "Usap embunnya pelan-pelan ya, ada sesuatu di baliknya.",
    letterTitle: "Untuk kamu yang selalu jadi rumah,",
    letterBody:
      "Terima kasih sudah hadir di hari-hari biasa maupun hari yang paling berisik. Setiap obrolan kecil, tawa tengah malam, dan hal sederhana yang kita lewati selalu punya tempat khusus di sini.\n\nSemoga halaman kecil ini bisa bikin kamu senyum hari ini.",
    questionPrompt: "Mau terus bikin lebih banyak kenangan bareng aku?",
    questionYes: "Mau banget! 💛",
    questionNo: "Pikir-pikir dulu deh",
    photos: [
      {
        id: "p1",
        url: "",
        caption: "Momen pertama yang nggak pernah lupa",
      },
      {
        id: "p2",
        url: "",
        caption: "Hari hujan & kopi hangat berdua",
      },
      {
        id: "p3",
        url: "",
        caption: "Foto favorit sepanjang tahun ini",
      },
    ],
    musicTitle: `${templateTitle} — Ambient Chime`,
    musicMood: "musicbox",
    closingNote: "Terima kasih sudah membuka kadoku pelan-pelan.",
    stickerNote: "Simpan halaman ini kapan pun kamu lagi kangen ya ✨",
    songTitle: "Bergema Sampai Selamanya",
    songArtist: "Nadhif Basalamah",
    favoritePlace: "Kafe langganan & jalan malam berdua",
    favoritePlaceNote: "Tempat paling sering bikin lupa waktu kalau lagi sama kamu.",
    nextYearPromise:
      "Tahun depan aku janji tetap jadi tempat pulang paling sabar, lebih sering dengerin ceritamu, dan bikin lebih banyak kenangan seru bareng kamu.",
    bouquetSlipNote: "Pilih yang paling cantik ya. Persis seperti kamu.",
    bouquetPaper: "kraft",
    bouquetRibbonText: "Untuk kamu, selalu 💛",
    bouquetFinaleNote:
      "Kamu adalah Wijaya Kusuma-ku: langka, sekali seumur hidup, dan aku beruntung bisa melihatmu mekar di hidupku.",
    bouquetStems: [
      {
        id: "st1",
        flower: "Mawar Merah",
        emoji: "🌹",
        color: "#e03e52",
        meaning: "Aku sayang kamu",
        memory: "Setiap hal kecil bersamamu selalu terasa hangat dan cukup.",
      },
      {
        id: "st2",
        flower: "Bunga Matahari",
        emoji: "🌻",
        color: "#f4b938",
        meaning: "Kamu bikin hariku cerah",
        memory: "Senyummu selalu jadi obat paling ampuh pas hariku lagi berat.",
      },
      {
        id: "st3",
        flower: "Lili Putih",
        emoji: "🪷",
        color: "#f4ede0",
        meaning: "Cintaku tulus untukmu",
        memory: "Terima kasih sudah menerima aku apa adanya sejak hari pertama.",
      },
      {
        id: "st4",
        flower: "Tulip Pink",
        emoji: "🌷",
        color: "#ff7eb3",
        meaning: "Kamu satu-satunya",
        memory: "Nggak pernah bosan ngobrol sampai tengah malam sama kamu.",
      },
      {
        id: "st5",
        flower: "Lavender",
        emoji: "🪻",
        color: "#9d7cf2",
        meaning: "Tenang di dekatmu",
        memory: "Di dekatmu, rasanya dunia yang berisik mendadak jadi tenang.",
      },
      {
        id: "st6",
        flower: "Baby's Breath",
        emoji: "🤍",
        color: "#ffffff",
        meaning: "Selamanya",
        memory: "Semoga kita terus berjalan bareng sampai waktu yang sangat lama.",
      },
    ],
  };
}

export function createDefaultDraft(
  templateSlug: string,
  templateTitle: string
): GiftRecord {
  return {
    id: `draft-${templateSlug}`,
    slug: "",
    templateSlug,
    language: "id",
    senderName: "Bima",
    recipientName: "Sekar",
    title: templateTitle,
    payload: createDefaultGiftPayload(templateTitle),
    wrapStyle: "lavender",
    lockType: "pin",
    lockCode: "1234",
    lockHint: "Kode demo: 1234",
    openCount: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
  };
}

export function saveDraft(templateSlug: string, draft: GiftRecord) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${DRAFT_PREFIX}${templateSlug}`,
      JSON.stringify(draft)
    );
  } catch {
    // Ignore quota errors on large embedded images
  }
}

export function loadDraft(
  templateSlug: string,
  templateTitle: string
): GiftRecord {
  if (typeof window === "undefined") {
    return createDefaultDraft(templateSlug, templateTitle);
  }
  try {
    const raw = window.localStorage.getItem(`${DRAFT_PREFIX}${templateSlug}`);
    if (raw) {
      return JSON.parse(raw) as GiftRecord;
    }
  } catch {
    // Fallback to default
  }
  return createDefaultDraft(templateSlug, templateTitle);
}

export function clearDraft(templateSlug: string) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(`${DRAFT_PREFIX}${templateSlug}`);
}

function generateSlug(recipientName: string): string {
  const clean = recipientName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 16);
  const rand = Math.random().toString(36).slice(2, 7);
  return `${clean || "kado"}-${rand}`;
}

export function getLocalGifts(): GiftRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MY_GIFTS_KEY);
    return raw ? (JSON.parse(raw) as GiftRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalGift(gift: GiftRecord) {
  if (typeof window === "undefined") return;
  const existing = getLocalGifts().filter((g) => g.slug !== gift.slug);
  window.localStorage.setItem(MY_GIFTS_KEY, JSON.stringify([gift, ...existing]));
}

export async function publishGift(
  draft: GiftRecord,
  customSlug?: string
): Promise<{ gift: GiftRecord; storedIn: "supabase" | "local" }> {
  const slug =
    customSlug && customSlug.trim()
      ? customSlug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
      : generateSlug(draft.recipientName);

  const gift: GiftRecord = {
    ...draft,
    id: crypto.randomUUID ? crypto.randomUUID() : `gift-${Date.now()}`,
    slug,
    createdAt: new Date().toISOString(),
  };

  // Always save locally so "My Gifts" works auth-free
  saveLocalGift(gift);

  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from("gifts").insert({
      slug: gift.slug,
      template_slug: gift.templateSlug,
      language: gift.language,
      sender_name: gift.senderName,
      recipient_name: gift.recipientName,
      title: gift.title,
      payload: gift.payload,
      wrap_style: gift.wrapStyle,
      lock_type: gift.lockType,
      lock_code: gift.lockCode,
      lock_hint: gift.lockHint,
      is_published: true,
    });

    if (!error) {
      return { gift, storedIn: "supabase" };
    }
  }

  return { gift, storedIn: "local" };
}

export function encodeGiftForUrl(gift: GiftRecord): string {
  try {
    const isBouquet = gift.templateSlug === "bikin-buket";
    const isRekap = gift.templateSlug === "rekap-kita";

    // Keep only template-relevant fields & strip data-URL images so URL stays compact and QR-safe
    const compactPayload: GiftPayload = {
      windowNote: gift.payload.windowNote,
      letterTitle: gift.payload.letterTitle,
      letterBody: gift.payload.letterBody,
      questionPrompt: gift.payload.questionPrompt,
      questionYes: gift.payload.questionYes,
      questionNo: gift.payload.questionNo,
      photos: gift.payload.photos.slice(0, 5).map((p) => ({
        id: p.id,
        url: p.url.startsWith("data:") ? "" : p.url,
        caption: p.caption,
      })),
      musicTitle: gift.payload.musicTitle,
      musicMood: gift.payload.musicMood,
      closingNote: gift.payload.closingNote,
      stickerNote: gift.payload.stickerNote,
      ...(isRekap
        ? {
            songTitle: gift.payload.songTitle,
            songArtist: gift.payload.songArtist,
            favoritePlace: gift.payload.favoritePlace,
            favoritePlaceNote: gift.payload.favoritePlaceNote,
            nextYearPromise: gift.payload.nextYearPromise,
            chatStats: gift.payload.chatStats,
          }
        : {}),
      ...(isBouquet
        ? {
            bouquetSlipNote: gift.payload.bouquetSlipNote,
            bouquetPaper: gift.payload.bouquetPaper,
            bouquetRibbonText: gift.payload.bouquetRibbonText,
            bouquetFinaleNote: gift.payload.bouquetFinaleNote,
            bouquetStems: (gift.payload.bouquetStems || []).map((s) => ({
              ...s,
              photoUrl: s.photoUrl?.startsWith("data:") ? "" : s.photoUrl,
            })),
          }
        : {}),
    };

    const compact: GiftRecord = {
      ...gift,
      payload: compactPayload,
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

export function decodeGiftFromUrl(encoded: string): GiftRecord | null {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as GiftRecord;
  } catch {
    return null;
  }
}

export async function getGiftBySlug(slug: string): Promise<GiftRecord | null> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("gifts")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data) {
      return {
        id: data.id,
        slug: data.slug,
        templateSlug: data.template_slug,
        language: (data.language as Locale) || "id",
        senderName: data.sender_name,
        recipientName: data.recipient_name,
        title: data.title,
        payload: data.payload as GiftPayload,
        wrapStyle: (data.wrap_style as WrapStyle) || "lavender",
        lockType: (data.lock_type as LockType) || "pin",
        lockCode: data.lock_code || "1234",
        lockHint: data.lock_hint || "",
        openCount: data.open_count || 0,
        createdAt: data.created_at,
        lastOpenedAt: data.last_opened_at || undefined,
      };
    }
  }

  const local = getLocalGifts().find((g) => g.slug === slug);
  return local ?? null;
}

export async function recordGiftOpen(slug: string) {
  // Update local record if present
  if (typeof window !== "undefined") {
    const list = getLocalGifts();
    const updated = list.map((g) =>
      g.slug === slug
        ? {
            ...g,
            openCount: (g.openCount || 0) + 1,
            lastOpenedAt: new Date().toISOString(),
          }
        : g
    );
    window.localStorage.setItem(MY_GIFTS_KEY, JSON.stringify(updated));
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.rpc("increment_gift_open", { gift_slug: slug });
  }
}
