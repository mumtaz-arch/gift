export interface ChatStats {
  totalMessages: number;
  streakDays: number;
  dateRange: string;
  sayangCount: number;
  kangenCount: number;
  loveCount: number;
  semangatCount: number;
  lateNightCount: number;
  stickerCount: number;
  photoCount: number;
  bestMonth: string;
  bestMonthCount: number;
  busiestDay: string;
  busiestDayCount: number;
  peakHour: string;
  partnerName?: string;
}

const MONTH_NAMES_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// Supports both iOS/Desktop `[7/14/26, 11:18:09 PM] Name: msg` and Android `14/07/26, 23.18 - Name: msg`
const LINE_PATTERNS = [
  /^\[(\d{1,2})\/(\d{1,2})\/(\d{2,4}),\s*(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?\]\s*([^:]+):\s*(.*)$/i,
  /^(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s*(\d{1,2})[:.](\d{2})\s*(AM|PM)?\s*-\s*([^:]+):\s*(.*)$/i,
];

export function parseWhatsAppChat(text: string): ChatStats | null {
  const lines = text.split(/\r?\n/);
  let total = 0;
  let sayangCount = 0;
  let kangenCount = 0;
  let loveCount = 0;
  let semangatCount = 0;
  let lateNightCount = 0;
  let stickerCount = 0;
  let photoCount = 0;

  const byMonth: Record<string, number> = {};
  const byDay: Record<string, number> = {};
  const byHour: Record<number, number> = {};
  const senders: Record<string, number> = {};
  const dateSet = new Set<string>();

  const reSayang = /\b(sayang\w*|syg\w*|yangg+\w*)\b/gi;
  const reKangen = /\b(kangen\w*|kgn\w*|rindu\w*)\b/gi;
  const reLove = /\b(love\w*|lopyu\w*|lop\s*u|ily|i\s*love\s*u|i\s*love\s*you)\b/gi;
  const reSemangat = /\b(semangat\w*)\b/gi;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    let match: RegExpMatchArray | null = null;
    let isBracketFormat = false;
    for (let i = 0; i < LINE_PATTERNS.length; i++) {
      match = line.match(LINE_PATTERNS[i]);
      if (match) {
        isBracketFormat = i === 0;
        break;
      }
    }
    if (!match) continue;

    const p1 = parseInt(match[1], 10);
    const p2 = parseInt(match[2], 10);
    let yr = parseInt(match[3], 10);
    if (yr < 100) yr += 2000;

    // Bracket export from WA Desktop/iOS uses M/D/YY; Android often uses D/M/YY
    let mo = isBracketFormat ? p1 : p2;
    let dy = isBracketFormat ? p2 : p1;
    if (mo > 12) {
      const tmp = mo;
      mo = dy;
      dy = tmp;
    }

    let hr = parseInt(match[4], 10);
    const ampm = (match[6] || "").toUpperCase();
    if (ampm === "PM" && hr !== 12) hr += 12;
    if (ampm === "AM" && hr === 12) hr = 0;

    const sender = match[7].trim();
    const msg = match[8] || "";
    const low = msg.toLowerCase();

    total++;
    senders[sender] = (senders[sender] || 0) + 1;

    const dayKey = `${yr}-${String(mo).padStart(2, "0")}-${String(dy).padStart(2, "0")}`;
    const monthKey = `${yr}-${String(mo).padStart(2, "0")}`;
    dateSet.add(dayKey);
    byDay[dayKey] = (byDay[dayKey] || 0) + 1;
    byMonth[monthKey] = (byMonth[monthKey] || 0) + 1;
    byHour[hr] = (byHour[hr] || 0) + 1;

    if (hr >= 22 || hr <= 3) lateNightCount++;
    if (low.includes("sticker omitted") || low.includes("stiker tidak disertakan")) {
      stickerCount++;
    }
    if (low.includes("image omitted") || low.includes("gambar tidak disertakan")) {
      photoCount++;
    }

    sayangCount += (msg.match(reSayang) || []).length;
    kangenCount += (msg.match(reKangen) || []).length;
    loveCount += (msg.match(reLove) || []).length;
    semangatCount += (msg.match(reSemangat) || []).length;
  }

  if (total === 0) return null;

  // Compute longest streak
  const sortedDates = Array.from(dateSet).sort();
  let maxStreak = 0;
  let cur = 0;
  let prevMs: number | null = null;
  for (const d of sortedDates) {
    const ms = new Date(`${d}T00:00:00Z`).getTime();
    if (prevMs !== null && Math.round((ms - prevMs) / 86400000) === 1) {
      cur++;
    } else {
      cur = 1;
    }
    if (cur > maxStreak) maxStreak = cur;
    prevMs = ms;
  }

  const bestMonthEntry = Object.entries(byMonth).sort((a, b) => b[1] - a[1])[0];
  const [bmYr, bmMo] = bestMonthEntry[0].split("-").map(Number);
  const bestMonthLabel = `${MONTH_NAMES_ID[(bmMo || 1) - 1]} ${bmYr}`;

  const busiestDayEntry = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const peakHourEntry = Object.entries(byHour).sort((a, b) => b[1] - a[1])[0];

  const partnerCandidate = Object.keys(senders).find(
    (s) => s.toLowerCase() !== "you" && s.toLowerCase() !== "anda"
  );

  const fmtDate = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${MONTH_NAMES_ID[(m || 1) - 1]} ${y}`;
  };

  return {
    totalMessages: total,
    streakDays: maxStreak,
    dateRange: `${fmtDate(sortedDates[0])} – ${fmtDate(sortedDates[sortedDates.length - 1])}`,
    sayangCount,
    kangenCount,
    loveCount,
    semangatCount,
    lateNightCount,
    stickerCount,
    photoCount,
    bestMonth: bestMonthLabel,
    bestMonthCount: bestMonthEntry[1],
    busiestDay: fmtDate(busiestDayEntry[0]),
    busiestDayCount: busiestDayEntry[1],
    peakHour: `${String(peakHourEntry?.[0] ?? 22).padStart(2, "0")}:00 WIB`,
    partnerName: partnerCandidate,
  };
}
