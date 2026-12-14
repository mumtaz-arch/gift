import type { Locale } from "@/lib/i18n";

export type OccasionId =
  | "all"
  | "birthday"
  | "anniversary"
  | "asking-out"
  | "eid"
  | "ramadan"
  | "apology"
  | "friends"
  | "ldr"
  | "teachers-day"
  | "parents"
  | "mothers-day"
  | "congrats"
  | "group-gift"
  | "proposal"
  | "year-end";

export interface OccasionFilter {
  id: OccasionId;
  label: Record<Locale, string>;
}

export const OCCASIONS: OccasionFilter[] = [
  { id: "all", label: { id: "Semua", en: "All", my: "Semua" } },
  { id: "birthday", label: { id: "Ulang Tahun", en: "Birthday", my: "Hari Jadi" } },
  { id: "anniversary", label: { id: "Anniversary", en: "Anniversary", my: "Anniversary" } },
  { id: "asking-out", label: { id: "Nembak", en: "Asking Out", my: "Luah Rasa" } },
  { id: "eid", label: { id: "Lebaran", en: "Eid", my: "Raya" } },
  { id: "ramadan", label: { id: "Ramadan", en: "Ramadan", my: "Ramadan" } },
  { id: "apology", label: { id: "Minta Maaf", en: "Apology", my: "Minta Maaf" } },
  { id: "friends", label: { id: "Sahabat", en: "Friends", my: "Kawan" } },
  { id: "ldr", label: { id: "Kangen & LDR", en: "Missing you & LDR", my: "Rindu & LDR" } },
  { id: "teachers-day", label: { id: "Hari Guru", en: "Teachers' Day", my: "Hari Guru" } },
  { id: "parents", label: { id: "Orang Tua", en: "Parents", my: "Ibu Bapa" } },
  { id: "mothers-day", label: { id: "Hari Ibu", en: "Mother's Day", my: "Hari Ibu" } },
  { id: "congrats", label: { id: "Selamat", en: "Congrats", my: "Tahniah" } },
  { id: "group-gift", label: { id: "Kado Grup", en: "Group gift", my: "Hadiah Grup" } },
  { id: "proposal", label: { id: "Lamaran", en: "Proposal", my: "Lamaran" } },
  { id: "year-end", label: { id: "Akhir Tahun", en: "Year End", my: "Akhir Tahun" } },
];

export type ThemeStyle =
  | "letter"
  | "rekap"
  | "cake"
  | "receipt"
  | "bouquet"
  | "piggy"
  | "pixel"
  | "album"
  | "jar"
  | "ticket"
  | "scratch"
  | "radio"
  | "claw"
  | "lamp";

export interface GiftTemplate {
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  description: Record<Locale, string>;
  howItPlays: Record<Locale, [string, string, string]>;
  occasions: OccasionId[];
  badge?: "best-seller" | "new";
  cardBg: string;
  accent: string;
  secondary: string;
  motif: string;
  themeStyle: ThemeStyle;
}

export const TEMPLATES: GiftTemplate[] = [
  {
    slug: "surat-bersegel",
    title: { id: "Surat Bersegel", en: "Sealed Letter", my: "Surat Bermeterai" },
    summary: {
      id: "Usap embun · pecahkan segel · jawab",
      en: "Wipe the mist · break the seal · answer",
      my: "Lap embun · pecahkan meterai · jawab",
    },
    description: {
      id: "Mulai dari jendela berembun di malam hujan. Mereka mengusap kaca, memecahkan segel lilin merah, membaca suratmu baris demi baris, lalu menjawab pertanyaan di akhir.",
      en: "Starts at a misty rainy window. They wipe the glass, crack open a red wax seal, read your letter line by line, and answer your question at the end.",
      my: "Bermula di tingkap berkabus. Mereka mengelap kaca, memecahkan meterai lilin, membaca surat anda, lalu menjawab soalan di penghujung.",
    },
    howItPlays: {
      id: ["1. Usap embun kaca", "2. Pecahkan segel lilin", "3. Baca surat & jawab"],
      en: ["1. Wipe the mist", "2. Break the wax seal", "3. Read & answer"],
      my: ["1. Lap embun kaca", "2. Pecahkan meterai", "3. Baca & jawab"],
    },
    occasions: ["anniversary", "asking-out", "apology", "ldr"],
    badge: "best-seller",
    cardBg: "#f6ecff",
    accent: "#7c5cff",
    secondary: "#ffd978",
    motif: "envelope",
    themeStyle: "letter",
  },
  {
    slug: "rekap-kita",
    title: { id: "Rekap Kita", en: "Our Year in Review", my: "Rekap Kita" },
    summary: {
      id: "Tebak angka · geser kartu · kembang api",
      en: "Guess the number · swipe the cards · fireworks",
      my: "Teka angka · leret kad · bunga api",
    },
    description: {
      id: "Cerita setahun kalian dalam kartu yang bisa digeser — jumlah tawa, bulan terbaik, lima momen teratas sampai nomor satu, ditutup hitung mundur dan kembang api.",
      en: "Your year together as a swipeable story — playful stats, your best month, top five moments counted down to number one, and fireworks across the screen.",
      my: "Kisah setahun anda dalam kad yang boleh dileret — detik terbaik sehingga nombor satu, diakhiri dengan bunga api penuh skrin.",
    },
    howItPlays: {
      id: ["1. Tebak angkanya", "2. Geser kartu top 5", "3. Kembang api tahun baru"],
      en: ["1. Guess the number", "2. Swipe the cards", "3. Countdown & fireworks"],
      my: ["1. Teka angkanya", "2. Leret kad terbaik", "3. Bunga api bersama"],
    },
    occasions: ["year-end", "anniversary", "friends"],
    badge: "new",
    cardBg: "#e8e3fb",
    accent: "#4636a8",
    secondary: "#ffd978",
    motif: "rekap",
    themeStyle: "rekap",
  },
  {
    slug: "album-foto",
    title: { id: "Album Foto", en: "Photo Album", my: "Album Foto" },
    summary: {
      id: "Buka sampul · balik halaman · catatan polaroid",
      en: "Open the cover · flip pages · polaroid notes",
      my: "Buka kulit · selak halaman · nota polaroid",
    },
    description: {
      id: "Kumpulan polaroid dengan catatan tulisan tangan di bawah setiap foto. Cocok untuk merangkum perjalanan kalian dari halaman pertama sampai terakhir.",
      en: "A tactile polaroid album with handwritten captions under every memory. Flip through your favorite moments page by page.",
      my: "Album polaroid dengan kapsyen tulisan tangan di bawah setiap gambar kenangan anda.",
    },
    howItPlays: {
      id: ["1. Buka sampul album", "2. Balik tiap polaroid", "3. Simpan kartu terakhir"],
      en: ["1. Open the album", "2. Flip each polaroid", "3. Keep the final note"],
      my: ["1. Buka album", "2. Selak polaroid", "3. Simpan nota akhir"],
    },
    occasions: ["anniversary", "birthday", "friends", "parents"],
    badge: "best-seller",
    cardBg: "#e4f8ef",
    accent: "#2d9d78",
    secondary: "#ff8ec4",
    motif: "album",
    themeStyle: "album",
  },
  {
    slug: "bikin-buket",
    title: { id: "Bikin Buket", en: "Make a Bouquet", my: "Gubah Jambangan" },
    summary: {
      id: "Rangkai bunga · ikat pita · baca kartu",
      en: "Arrange blooms · tie the ribbon · read the card",
      my: "Susun bunga · ikat reben · baca kad",
    },
    description: {
      id: "Buket bunga digital yang nggak pernah layu. Penerima mengetuk tiap tangkai untuk membuka pesan tersembunyi di balik kelopak.",
      en: "A digital flower bouquet that never wilts. Tap each bloom to reveal a hidden compliment and pull the ribbon for the main note.",
      my: "Jambangan bunga digital yang tidak pernah layu dengan mesej rahsia di setiap kelopak.",
    },
    howItPlays: {
      id: ["1. Ketuk tiap bunga", "2. Tarik pita buket", "3. Baca kartu ucapan"],
      en: ["1. Tap each bloom", "2. Pull the ribbon", "3. Read the bouquet card"],
      my: ["1. Ketik setiap bunga", "2. Tarik reben", "3. Baca kad ucapan"],
    },
    occasions: ["anniversary", "mothers-day", "asking-out", "congrats"],
    badge: "best-seller",
    cardBg: "#ffe9f2",
    accent: "#ff5fa2",
    secondary: "#ffd978",
    motif: "bouquet",
    themeStyle: "bouquet",
  },
  {
    slug: "kue-ulang-tahun",
    title: { id: "Kue Ulang Tahun", en: "Birthday Cake", my: "Kek Hari Jadi" },
    summary: {
      id: "Nyalakan lilin · tiup · potong kue",
      en: "Light candles · make a wish · blow them out",
      my: "Nyalakan lilin · buat hajat · tiup lilin",
    },
    description: {
      id: "Kue ulang tahun interaktif lengkap dengan lilin menyala. Mereka membuat permohonan, meniup lilin, lalu konfeti dan ucapanmu bermunculan.",
      en: "An interactive birthday cake with glowing candles. Make a wish, tap or blow to extinguish the flames, and celebrate with confetti.",
      my: "Kek hari jadi interaktif dengan lilin menyala, hajat istimewa, dan konfeti sambutan.",
    },
    howItPlays: {
      id: ["1. Buat permohonan", "2. Tiup semua lilin", "3. Buka kejutan ulang tahun"],
      en: ["1. Make a wish", "2. Blow out the candles", "3. Reveal birthday wishes"],
      my: ["1. Buat hajat", "2. Tiup semua lilin", "3. Buka kejutan"],
    },
    occasions: ["birthday", "friends", "group-gift"],
    badge: "best-seller",
    cardBg: "#fff1df",
    accent: "#ff7a59",
    secondary: "#ffd978",
    motif: "cake",
    themeStyle: "cake",
  },
  {
    slug: "celengan",
    title: { id: "Celengan", en: "Piggy Bank", my: "Tabung Simpanan" },
    summary: {
      id: "Masukkan PIN · tarik pita · pecahkan celengan",
      en: "Enter PIN · pull the ribbon · crack it open",
      my: "Masukkan PIN · tarik reben · buka tabung",
    },
    description: {
      id: "Isi celengan kenangan dengan koin-koin alasan kenapa kamu sayang mereka. Di akhir, pecahkan celengannya untuk melihat kejutan utama.",
      en: "Drop coins of sweet memories and reasons you appreciate them, then crack open the piggy bank for the final surprise.",
      my: "Isi tabung dengan syiling kenangan manis dan buka kejutan utama di penghujung.",
    },
    howItPlays: {
      id: ["1. Buka kunci PIN", "2. Tarik pita kado", "3. Kumpulkan koin kenangan"],
      en: ["1. Unlock the PIN", "2. Pull the ribbon", "3. Collect memory coins"],
      my: ["1. Buka kunci PIN", "2. Tarik reben", "3. Kumpul syiling kenangan"],
    },
    occasions: ["birthday", "anniversary", "eid", "congrats"],
    badge: "best-seller",
    cardBg: "#ffeaf4",
    accent: "#ff5fa2",
    secondary: "#ffd978",
    motif: "piggy",
    themeStyle: "piggy",
  },
  {
    slug: "struk-cinta",
    title: { id: "Struk Cinta", en: "Love Receipt", my: "Resit Cinta" },
    summary: {
      id: "Cetak struk · cek total · robek bagian bawah",
      en: "Print the receipt · check totals · tear coupon",
      my: "Cetak resit · semak jumlah · koyak kupon",
    },
    description: {
      id: "Struk belanja estetik bertema kasir yang merinci semua hal yang kamu suka dari mereka — totalnya: tak ternilai.",
      en: "A charming mono-spaced receipt listing every little thing you love about them — subtotal: priceless.",
      my: "Resit estetik yang menyenaraikan semua perkara kecil yang anda sukai tentang mereka.",
    },
    howItPlays: {
      id: ["1. Cetak struk perlahan", "2. Baca tiap item manis", "3. Klaim kupon gratis"],
      en: ["1. Print the receipt", "2. Read every sweet item", "3. Redeem the coupon"],
      my: ["1. Cetak resit", "2. Baca setiap item", "3. Tebus kupon"],
    },
    occasions: ["anniversary", "asking-out", "birthday", "friends"],
    badge: "best-seller",
    cardBg: "#f3f1ea",
    accent: "#2b1d52",
    secondary: "#ff5fa2",
    motif: "receipt",
    themeStyle: "receipt",
  },
  {
    slug: "lampu-kangen",
    title: { id: "Lampu Kangen", en: "Missing-You Lamp", my: "Lampu Rindu" },
    summary: {
      id: "Tarik sakelar · nyalakan lampu · baca pesan malam",
      en: "Pull the cord · light the lamp · read night note",
      my: "Tarik suis · nyalakan lampu · baca nota malam",
    },
    description: {
      id: "Lampu tidur hangat untuk pasangan LDR. Tarik tali sakelarnya untuk menerangi ruangan gelap dan memunculkan pesan rindumu.",
      en: "A warm bedside lamp for long-distance love. Pull the cord to light up the dark room and reveal your late-night message.",
      my: "Lampu tidur hangat untuk pasangan jarak jauh. Tarik tali suis untuk membuka mesej rindu anda.",
    },
    howItPlays: {
      id: ["1. Tarik tali lampu", "2. Hangatkan ruangan", "3. Baca pesan kangen"],
      en: ["1. Pull the lamp cord", "2. Warm up the room", "3. Read the night note"],
      my: ["1. Tarik tali lampu", "2. Terangkan bilik", "3. Baca nota rindu"],
    },
    occasions: ["ldr", "anniversary", "apology"],
    cardBg: "#fff3da",
    accent: "#e0a526",
    secondary: "#5b3df5",
    motif: "lamp",
    themeStyle: "lamp",
  },
  {
    slug: "buka-kalau",
    title: { id: "Buka Kalau…", en: "Open When…", my: "Buka Bila…" },
    summary: {
      id: "Pilih amplop · sobek segel · simpan lagi",
      en: "Pick an envelope · tear open · save for later",
      my: "Pilih sampul · koyak · simpan semula",
    },
    description: {
      id: "Setumpuk amplop kecil untuk berbagai suasana hati: buka kalau lagi capek, buka kalau kangen, atau buka kalau lagi butuh semangat.",
      en: "A stack of mini envelopes for every mood: open when you're tired, open when you miss me, or open when you need a smile.",
      my: "Timbunan sampul kecil untuk setiap suasana hati pasangan atau sahabat anda.",
    },
    howItPlays: {
      id: ["1. Pilih suasana hati", "2. Buka amplopnya", "3. Simpan pesan hangat"],
      en: ["1. Pick a mood", "2. Open the envelope", "3. Save the warm note"],
      my: ["1. Pilih mood", "2. Buka sampul", "3. Simpan nota"],
    },
    occasions: ["ldr", "friends", "anniversary", "parents"],
    cardBg: "#efe9ff",
    accent: "#6b4fd8",
    secondary: "#9ef0c8",
    motif: "envelope",
    themeStyle: "letter",
  },
  {
    slug: "buku-harian",
    title: { id: "Buku Harian", en: "Diary", my: "Diari Rahsia" },
    summary: {
      id: "Buka gembok · balik lembar · baca coretan",
      en: "Unlock diary · turn pages · read doodles",
      my: "Buka kunci · selak diari · baca coretan",
    },
    description: {
      id: "Buku harian bergaris dengan coretan tangan dan stiker tempel yang merekam cerita kecil kalian.",
      en: "A lined notebook filled with handwritten thoughts, doodles, and pasted stickers about your favorite memories.",
      my: "Buku diari bergaris dengan coretan tangan dan pelekat kenangan anda.",
    },
    howItPlays: {
      id: ["1. Buka kunci diari", "2. Balik tiap lembar", "3. Baca halaman rahasia"],
      en: ["1. Unlock the diary", "2. Turn each page", "3. Read the secret page"],
      my: ["1. Buka kunci", "2. Selak halaman", "3. Baca rahsia"],
    },
    occasions: ["anniversary", "friends", "birthday"],
    cardBg: "#fdf5e6",
    accent: "#b85c38",
    secondary: "#ffd978",
    motif: "album",
    themeStyle: "letter",
  },
  {
    slug: "bunga-kering",
    title: { id: "Bunga Kering", en: "Pressed Flowers", my: "Bunga Kering" },
    summary: {
      id: "Buka buku · angkat kelopak · baca puisi",
      en: "Open the book · lift petals · read poetry",
      my: "Buka buku · angkat kelopak · baca puisi",
    },
    description: {
      id: "Bunga kering yang diawetkan di antara halaman buku tua, masing-masing menyimpan satu kalimat lembut.",
      en: "Delicate pressed flowers tucked between warm paper pages, each carrying a gentle sentence.",
      my: "Bunga kering yang disimpan di antara helaian buku dengan kata-kata lembut.",
    },
    howItPlays: {
      id: ["1. Buka halaman buku", "2. Sentuh bunga kering", "3. Baca pesan lembut"],
      en: ["1. Open the book", "2. Touch each petal", "3. Read the poem"],
      my: ["1. Buka buku", "2. Sentuh bunga", "3. Baca puisi"],
    },
    occasions: ["mothers-day", "anniversary", "teachers-day"],
    cardBg: "#fceef2",
    accent: "#d95f87",
    secondary: "#9ef0c8",
    motif: "bouquet",
    themeStyle: "bouquet",
  },
  {
    slug: "musim-hujan",
    title: { id: "Musim Hujan", en: "Rainy Season", my: "Musim Hujan" },
    summary: {
      id: "Dengar hujan · buka payung · baca surat",
      en: "Hear the rain · open umbrella · read note",
      my: "Dengar hujan · buka payung · baca nota",
    },
    description: {
      id: "Suasana sore hujan yang tenang, cocok untuk menyampaikan permintaan maaf tulus atau ungkapan rindu.",
      en: "A cozy rainy afternoon atmosphere, crafted for heartfelt apologies or quiet I-miss-you notes.",
      my: "Suasana petang hujan yang tenang untuk permohonan maaf ikhlas atau nota rindu.",
    },
    howItPlays: {
      id: ["1. Usap titik hujan", "2. Nyalakan suara hujan", "3. Baca isi hati"],
      en: ["1. Wipe raindrops", "2. Toggle rain audio", "3. Read your heart out"],
      my: ["1. Lap titisan hujan", "2. Dengar hujan", "3. Baca isi hati"],
    },
    occasions: ["apology", "ldr", "anniversary"],
    cardBg: "#e6f0ff",
    accent: "#4c6ef5",
    secondary: "#ffd978",
    motif: "lamp",
    themeStyle: "letter",
  },
  {
    slug: "toples-bintang",
    title: { id: "Toples Bintang", en: "Jar of Stars", my: "Balang Bintang" },
    summary: {
      id: "Kocok toples · ambil bintang · baca harapan",
      en: "Shake the jar · pick a star · read wishes",
      my: "Goncang balang · ambil bintang · baca doa",
    },
    description: {
      id: "Toples kaca berisi bintang kertas warna-warni. Setiap bintang yang diketuk membuka satu doa atau pujian darimu.",
      en: "A glass jar glowing with origami stars. Tap any star to unfold a wish, compliment, or memory.",
      my: "Balang kaca berisi bintang kertas bercahaya dengan doa dan pujian di dalamnya.",
    },
    howItPlays: {
      id: ["1. Kocok toples bintang", "2. Ketuk bintang bersinar", "3. Baca semua harapan"],
      en: ["1. Shake the star jar", "2. Tap glowing stars", "3. Read every wish"],
      my: ["1. Goncang balang", "2. Ketik bintang", "3. Baca harapan"],
    },
    occasions: ["birthday", "friends", "congrats", "ldr"],
    cardBg: "#e7f7ff",
    accent: "#3b82f6",
    secondary: "#ffd978",
    motif: "jar",
    themeStyle: "jar",
  },
  {
    slug: "kode-keras",
    title: { id: "Kode Keras", en: "Dropping Hints", my: "Bagi Hint" },
    summary: {
      id: "Tebak petunjuk · geser pilihan · confessi",
      en: "Decode clues · pick an answer · confession",
      my: "Teka petunjuk · pilih jawapan · luahan",
    },
    description: {
      id: "Cara paling gemas buat nembak atau ngajak jalan. Tiga petunjuk lucu sebelum pertanyaan utama muncul.",
      en: "The cutest way to confess or ask someone out. Three playful hints leading up to the big question.",
      my: "Cara paling comel untuk meluahkan perasaan dengan tiga petunjuk sebelum soalan utama.",
    },
    howItPlays: {
      id: ["1. Buka 3 petunjuk", "2. Tebak siapa pengirimnya", "3. Jawab ajakannya"],
      en: ["1. Reveal 3 clues", "2. Guess the sender", "3. Answer the question"],
      my: ["1. Buka 3 petunjuk", "2. Teka pengirim", "3. Jawab soalan"],
    },
    occasions: ["asking-out", "anniversary"],
    cardBg: "#ffe9f5",
    accent: "#ff4f9a",
    secondary: "#ffd978",
    motif: "lock",
    themeStyle: "letter",
  },
  {
    slug: "kamar-gelap",
    title: { id: "Kamar Gelap", en: "Darkroom", my: "Bilik Gelap" },
    summary: {
      id: "Celup foto · tunggu muncul · lihat galeri",
      en: "Develop film · watch fade in · view gallery",
      my: "Cuci filem · lihat muncul · galeri foto",
    },
    description: {
      id: "Foto-foto kalian muncul perlahan di bawah cahaya merah kamar gelap analog, lengkap dengan nomor frame film.",
      en: "Your photos slowly develop under warm analog red light, complete with vintage film frames.",
      my: "Foto kenangan anda muncul perlahan-lahan di bawah cahaya merah bilik gelap analog.",
    },
    howItPlays: {
      id: ["1. Nyalakan lampu merah", "2. Cuci roll film", "3. Lihat foto muncul"],
      en: ["1. Switch on red light", "2. Develop the roll", "3. Watch photos appear"],
      my: ["1. Lampu merah", "2. Cuci filem", "3. Lihat foto"],
    },
    occasions: ["anniversary", "friends", "birthday"],
    cardBg: "#f5e6e8",
    accent: "#9e2a2b",
    secondary: "#ffd978",
    motif: "album",
    themeStyle: "album",
  },
  {
    slug: "radio-kenangan",
    title: { id: "Radio Kenangan", en: "Memory Radio", my: "Radio Kenangan" },
    summary: {
      id: "Putar tuner · temukan frekuensi · dengar pesan",
      en: "Turn the dial · find frequency · hear message",
      my: "Pusing tombol · cari frekuensi · dengar mesej",
    },
    description: {
      id: "Radio retro dengan tiga frekuensi rahasia — masing-masing memutar potongan cerita, lagu favorit, dan pesan suara.",
      en: "A retro radio with secret frequencies — tune in to hear stories, favorite tracks, and sweet notes.",
      my: "Radio retro dengan frekuensi rahsia yang memainkan cerita dan nota istimewa anda.",
    },
    howItPlays: {
      id: ["1. Putar tombol frekuensi", "2. Tangkap sinyal jernih", "3. Dengarkan pesan"],
      en: ["1. Turn the radio dial", "2. Catch clear signal", "3. Listen to the note"],
      my: ["1. Pusing tombol", "2. Cari isyarat", "3. Dengar mesej"],
    },
    occasions: ["ldr", "anniversary", "friends"],
    cardBg: "#ebe4ff",
    accent: "#6b4fd8",
    secondary: "#9ef0c8",
    motif: "radio",
    themeStyle: "radio",
  },
  {
    slug: "mesin-capit",
    title: { id: "Mesin Capit", en: "Claw Machine", my: "Mesin Cangkuk" },
    summary: {
      id: "Geser capit · tangkap kapsul · buka hadiah",
      en: "Move the claw · grab capsule · open prize",
      my: "Gerak cangkuk · tangkap kapsul · buka hadiah",
    },
    description: {
      id: "Mini-game mesin capit pastel yang selalu menang! Setiap kapsul berisi kejutan dan kupon kencan.",
      en: "A pastel arcade claw machine where every grab wins a surprise capsule and date coupon.",
      my: "Permainan mini mesin cangkuk pastel di mana setiap kapsul membawa kejutan manis.",
    },
    howItPlays: {
      id: ["1. Arahkan capit", "2. Tangkap kapsul", "3. Buka isi hadiah"],
      en: ["1. Aim the claw", "2. Grab a capsule", "3. Pop open the prize"],
      my: ["1. Arah cangkuk", "2. Tangkap kapsul", "3. Buka hadiah"],
    },
    occasions: ["birthday", "asking-out", "friends"],
    badge: "new",
    cardBg: "#ffeaf6",
    accent: "#ff5fa2",
    secondary: "#9ef0c8",
    motif: "pixel",
    themeStyle: "claw",
  },
  {
    slug: "gembok-cinta",
    title: { id: "Gembok Cinta", en: "Love Lock", my: "Kunci Cinta" },
    summary: {
      id: "Putar kombinasi · pasang gembok · lempar kunci",
      en: "Spin combo · snap the lock · toss the key",
      my: "Pusing kod · pasang kunci · simpan janji",
    },
    description: {
      id: "Gembok inisial nama kalian di jembatan senja, lengkap dengan tanggal jadian sebagai kode kombinasi.",
      en: "Engrave your initials on a sunset bridge love lock, unlocked with your special anniversary date.",
      my: "Kunci cinta berukir inisial nama anda dengan tarikh istimewa sebagai kod rahsia.",
    },
    howItPlays: {
      id: ["1. Masukkan tanggal spesial", "2. Pasang gembok", "3. Baca janji berdua"],
      en: ["1. Enter special date", "2. Snap the lock", "3. Read your promise"],
      my: ["1. Masukkan tarikh", "2. Pasang kunci", "3. Baca janji"],
    },
    occasions: ["anniversary", "proposal", "ldr"],
    cardBg: "#ffe8ee",
    accent: "#e11d48",
    secondary: "#ffd978",
    motif: "lock",
    themeStyle: "letter",
  },
  {
    slug: "papan-bunga",
    title: { id: "Papan Bunga", en: "Flower Boards", my: "Papan Bunga" },
    summary: {
      id: "Buka tirai · baca ucapan heboh · tepuk tangan",
      en: "Reveal board · read bold wishes · cheer loud",
      my: "Buka tirai · baca ucapan meriah · sorak",
    },
    description: {
      id: "Karangan papan bunga khas Indonesia yang super meriah dan kocak untuk wisuda, promosi, atau pembukaan usaha teman.",
      en: "Iconic colorful celebratory flower boards packed with bold congratulations and funny inside jokes.",
      my: "Papan bunga ucapan tahniah penuh warna untuk graduasi, naik pangkat, atau hari jadi.",
    },
    howItPlays: {
      id: ["1. Geser tirai papan", "2. Baca ucapan meriah", "3. Lempar konfeti"],
      en: ["1. Reveal the board", "2. Read bold wishes", "3. Pop confetti"],
      my: ["1. Buka tirai", "2. Baca ucapan", "3. Sambut meriah"],
    },
    occasions: ["congrats", "group-gift", "birthday"],
    cardBg: "#fff6d6",
    accent: "#f59e0b",
    secondary: "#ff5fa2",
    motif: "bouquet",
    themeStyle: "cake",
  },
  {
    slug: "mading-kelas",
    title: { id: "Mading Kelas", en: "Class Noticeboard", my: "Papan Kenyataan" },
    summary: {
      id: "Tempel sticky note · klik pesan · foto bareng",
      en: "Read sticky notes · flip polaroids · group note",
      my: "Baca nota lekat · foto kelas · ucapan grup",
    },
    description: {
      id: "Papan gabus penuh sticky note warna-warni dari seluruh teman sekelas atau rekan tim untuk guru & sahabat.",
      en: "A corkboard bursting with colorful sticky notes from classmates or teammates for teachers and friends.",
      my: "Papan gabus penuh nota berwarna-warni daripada seluruh kelas untuk guru dan sahabat.",
    },
    howItPlays: {
      id: ["1. Pilih sticky note", "2. Baca pesan tiap orang", "3. Lihat foto bersama"],
      en: ["1. Tap sticky notes", "2. Read everyone's note", "3. View group photo"],
      my: ["1. Pilih nota lekat", "2. Baca setiap ucapan", "3. Foto bersama"],
    },
    occasions: ["teachers-day", "group-gift", "friends", "congrats"],
    cardBg: "#fef3db",
    accent: "#d97706",
    secondary: "#9ef0c8",
    motif: "album",
    themeStyle: "album",
  },
  {
    slug: "hoodie-pinjaman",
    title: { id: "Hoodie Pinjaman", en: "Borrowed Hoodie", my: "Hoodie Pinjaman" },
    summary: {
      id: "Cek saku kiri · cek saku kanan · ketemu surat",
      en: "Check left pocket · check right · find note",
      my: "Semak poket kiri · kanan · jumpa surat",
    },
    description: {
      id: "Seperti menemukan catatan rahasia di dalam saku hoodie favorit yang kamu pinjamkan ke mereka.",
      en: "Like discovering a surprise folded note tucked inside the pocket of your favorite borrowed hoodie.",
      my: "Seperti menjumpai nota rahsia di dalam poket hoodie kegemaran yang dipinjamkan.",
    },
    howItPlays: {
      id: ["1. Cek saku hoodie", "2. Tarik kertas terlipat", "3. Baca pesan hangat"],
      en: ["1. Check the pockets", "2. Unfold the note", "3. Read the cozy message"],
      my: ["1. Semak poket", "2. Buka lipatan nota", "3. Baca mesej"],
    },
    occasions: ["ldr", "anniversary", "asking-out"],
    cardBg: "#ecebf9",
    accent: "#4f46e5",
    secondary: "#ffd978",
    motif: "gift",
    themeStyle: "letter",
  },
  {
    slug: "pesan-dalam-botol",
    title: { id: "Pesan dalam Botol", en: "Message in a Bottle", my: "Mesej dalam Botol" },
    summary: {
      id: "Tarik gabus · gulung kertas · baca cerita",
      en: "Pop the cork · unroll scroll · read story",
      my: "Buka gabus · buka gulungan · baca kisah",
    },
    description: {
      id: "Botol kaca yang terdampar di pantai senja. Tarik tutup gabusnya dan bentangkan gulungan surat di dalamnya.",
      en: "A glass bottle washed ashore at sunset. Pop the cork and unroll the parchment letter inside.",
      my: "Botol kaca di tepi pantai senja. Buka penutup gabus dan baca gulungan surat di dalamnya.",
    },
    howItPlays: {
      id: ["1. Tarik tutup gabus", "2. Bentangkan gulungan", "3. Baca pesan panjang"],
      en: ["1. Pop the cork", "2. Unroll the scroll", "3. Read the letter"],
      my: ["1. Buka gabus", "2. Buka gulungan", "3. Baca surat"],
    },
    occasions: ["ldr", "apology", "anniversary"],
    cardBg: "#e3f6f5",
    accent: "#0d9488",
    secondary: "#ffd978",
    motif: "jar",
    themeStyle: "letter",
  },
  {
    slug: "level-kita",
    title: { id: "Level Kita", en: "Our Levels", my: "Tahap Kita" },
    summary: {
      id: "Tekan START · lewati stage · boss terakhir",
      en: "Press START · clear stages · final treasure",
      my: "Tekan MULA · lepasi tahap · hadiah akhir",
    },
    description: {
      id: "Kado bergaya game retro 8-bit! Setiap level adalah fase hubungan kalian dari pertama ketemu sampai hari ini.",
      en: "An 8-bit pixel game celebrating every milestone of your story from Level 1 to today.",
      my: "Hadiah gaya permainan retro 8-bit yang meraikan setiap fasa kisah anda berdua.",
    },
    howItPlays: {
      id: ["1. Tekan START", "2. Kumpulkan hati pixel", "3. Buka peti harta karun"],
      en: ["1. Press START", "2. Collect pixel hearts", "3. Open treasure chest"],
      my: ["1. Tekan MULA", "2. Kumpul hati pixel", "3. Buka peti hadiah"],
    },
    occasions: ["anniversary", "birthday", "asking-out"],
    badge: "new",
    cardBg: "#e9e6ff",
    accent: "#5b3df5",
    secondary: "#9ef0c8",
    motif: "pixel",
    themeStyle: "pixel",
  },
  {
    slug: "tiket-berdua",
    title: { id: "Tiket Berdua", en: "Ticket for Two", my: "Tiket Berdua" },
    summary: {
      id: "Sobek stub tiket · lihat kursi · kejutan kencan",
      en: "Tear the stub · check seats · date invite",
      my: "Koyak tiket · semak tempat · ajakan dating",
    },
    description: {
      id: "Tiket bioskop atau kereta vintage untuk mengajak mereka kencan spesial, liburan, atau nonton bareng.",
      en: "A vintage cinema or train ticket inviting them to a surprise date, trip, or movie night.",
      my: "Tiket pawagam atau kereta api vintaj untuk mengajak mereka keluar berdua.",
    },
    howItPlays: {
      id: ["1. Sobek ujung tiket", "2. Lihat jadwal kencan", "3. Konfirmasi hadir"],
      en: ["1. Tear the ticket stub", "2. Reveal date details", "3. Confirm RSVP"],
      my: ["1. Koyak tiket", "2. Lihat jadual", "3. Sahkan hadir"],
    },
    occasions: ["asking-out", "anniversary", "birthday"],
    cardBg: "#fff5d9",
    accent: "#d97706",
    secondary: "#5b3df5",
    motif: "ticket",
    themeStyle: "ticket",
  },
  {
    slug: "bilik-foto",
    title: { id: "Bilik Foto", en: "Photo Booth", my: "Bilik Foto" },
    summary: {
      id: "Hitung 3-2-1 · cetak strip · simpan foto",
      en: "Count 3-2-1 · print strip · keep frames",
      my: "Kira 3-2-1 · cetak jalur · simpan gambar",
    },
    description: {
      id: "Strip 4 foto ala photobox lengkap dengan stiker lucu dan tanggal momen di bagian bawah.",
      en: "A classic 4-frame photo booth strip complete with playful stickers and date stamp.",
      my: "Jalur 4 gambar ala photobox lengkap dengan pelekat comel dan tarikh kenangan.",
    },
    howItPlays: {
      id: ["1. Tarik tirai bilik", "2. Cetak strip 4 foto", "3. Simpan kenangan"],
      en: ["1. Pull the curtain", "2. Print 4-frame strip", "3. Save the strip"],
      my: ["1. Buka tirai", "2. Cetak 4 gambar", "3. Simpan jalur"],
    },
    occasions: ["friends", "anniversary", "birthday"],
    cardBg: "#fdebf7",
    accent: "#db2777",
    secondary: "#ffd978",
    motif: "album",
    themeStyle: "album",
  },
  {
    slug: "selimut-perca",
    title: { id: "Selimut Perca", en: "Patchwork Quilt", my: "Selimut Perca" },
    summary: {
      id: "Ketuk tiap petak · baca cerita · pelukan hangat",
      en: "Tap each patch · read stories · warm hug",
      my: "Ketik petak · baca kisah · pelukan hangat",
    },
    description: {
      id: "Setiap potongan kain perca menyimpan pesan dari anggota keluarga atau teman terdekat — hangat untuk Ibu & orang tua.",
      en: "Every stitched fabric patch holds a warm memory from family or friends — perfect for parents and Mother's Day.",
      my: "Setiap petak kain menyimpan ucapan hangat daripada keluarga untuk ibu bapa tercinta.",
    },
    howItPlays: {
      id: ["1. Ketuk petak kain", "2. Baca tiap cerita", "3. Tutup dengan doa"],
      en: ["1. Tap fabric patches", "2. Read each story", "3. Finish with a hug"],
      my: ["1. Ketik petak", "2. Baca cerita", "3. Akhiri dengan doa"],
    },
    occasions: ["parents", "mothers-day", "group-gift"],
    cardBg: "#f9efe4",
    accent: "#b85c38",
    secondary: "#9ef0c8",
    motif: "gift",
    themeStyle: "letter",
  },
  {
    slug: "seserahan",
    title: { id: "Baki Seserahan", en: "Proposal Trays", my: "Dulang Hantaran" },
    summary: {
      id: "Buka tudung · lihat isi · pertanyaan besar",
      en: "Lift the cover · view keepsakes · big question",
      my: "Buka dulang · lihat tanda · soalan besar",
    },
    description: {
      id: "Dirancang khusus untuk momen lamaran atau ucapan menjelang hari bahagia dengan nuansa hangat dan elegan.",
      en: "Crafted for proposals and pre-wedding milestones with warm editorial typography and keepsake trays.",
      my: "Direka khas untuk lamaran dan detik menjelang hari bahagia yang elegan.",
    },
    howItPlays: {
      id: ["1. Buka baki pertama", "2. Baca perjalanan cinta", "3. Jawab lamaran"],
      en: ["1. Open the trays", "2. Read your journey", "3. Answer the question"],
      my: ["1. Buka dulang", "2. Baca kisah", "3. Jawab lamaran"],
    },
    occasions: ["proposal", "anniversary"],
    cardBg: "#fbf3e4",
    accent: "#a16207",
    secondary: "#ff8ec4",
    motif: "gift",
    themeStyle: "letter",
  },
  {
    slug: "pulang-ke-kamu",
    title: { id: "Pulang ke Kamu", en: "Coming Home to You", my: "Pulang Kepadamu" },
    summary: {
      id: "Ketuk pintu · nyalakan teras · baca surat",
      en: "Knock the door · porch lights · read letter",
      my: "Ketuk pintu · lampu beranda · baca surat",
    },
    description: {
      id: "Kado hangat untuk orang tua, rumah, atau seseorang yang selalu jadi tempat pulang terbaik.",
      en: "A comforting tribute for parents, family, or the person who always feels like home.",
      my: "Penghargaan hangat untuk ibu bapa atau insan yang sentiasa menjadi tempat pulang.",
    },
    howItPlays: {
      id: ["1. Ketuk pintu rumah", "2. Nyalakan lampu teras", "3. Baca rasa syukur"],
      en: ["1. Knock on the door", "2. Light the porch", "3. Read gratitude note"],
      my: ["1. Ketuk pintu", "2. Lampu beranda", "3. Baca ucapan"],
    },
    occasions: ["parents", "mothers-day", "eid", "ldr"],
    cardBg: "#f6efe2",
    accent: "#7c4a2d",
    secondary: "#ffb547",
    motif: "lamp",
    themeStyle: "lamp",
  },
  {
    slug: "rapor-kita",
    title: { id: "Rapor Kita", en: "Report Card", my: "Kad Laporan" },
    summary: {
      id: "Buka sampul rapor · lihat nilai A+ · catatan guru",
      en: "Open report · see A+ grades · teacher note",
      my: "Buka laporan · lihat gred A+ · catatan khas",
    },
    description: {
      id: "Rapor lucu berisi nilai A+ untuk kesabaran, selera humor, dan perhatian mereka — pas buat Hari Guru atau sahabat.",
      en: "A playful report card awarding A+ grades for patience, humor, and kindness — ideal for Teachers' Day or besties.",
      my: "Kad laporan comel dengan gred A+ untuk kesabaran dan kebaikan guru atau sahabat.",
    },
    howItPlays: {
      id: ["1. Buka map rapor", "2. Cek semua nilai A+", "3. Baca catatan khusus"],
      en: ["1. Open the folder", "2. Check all A+ grades", "3. Read special remarks"],
      my: ["1. Buka fail", "2. Semak gred A+", "3. Baca catatan"],
    },
    occasions: ["teachers-day", "friends", "congrats", "year-end"],
    cardBg: "#ebf4ff",
    accent: "#2563eb",
    secondary: "#ffd978",
    motif: "receipt",
    themeStyle: "receipt",
  },
  {
    slug: "gosok-menang",
    title: { id: "Gosok & Menang", en: "Scratch & Win", my: "Gores & Menang" },
    summary: {
      id: "Gosok kartu perak · kumpulkan 3 sama · klaim",
      en: "Scratch silver foil · match 3 · claim prize",
      my: "Gores kad perak · padan 3 · tebus hadiah",
    },
    description: {
      id: "Kartu gosok interaktif yang selalu berhadiah traktiran makan, pelukan, atau kejutan kecil darimu.",
      en: "An interactive scratch-off card that always reveals a treat, hug, or mini surprise.",
      my: "Kad gores interaktif yang sentiasa menang hadiah kecil istimewa daripada anda.",
    },
    howItPlays: {
      id: ["1. Gosok lapisan perak", "2. Buka 3 ikon sama", "3. Klaim hadiahmu"],
      en: ["1. Scratch silver foil", "2. Match 3 icons", "3. Claim your prize"],
      my: ["1. Gores kad", "2. Padan 3 ikon", "3. Tebus hadiah"],
    },
    occasions: ["birthday", "friends", "asking-out", "eid"],
    cardBg: "#fff2d9",
    accent: "#ea580c",
    secondary: "#9ef0c8",
    motif: "ticket",
    themeStyle: "scratch",
  },
  {
    slug: "menu-biasa",
    title: { id: "Menu Biasa Kita", en: "Our Usual", my: "Menu Biasa Kita" },
    summary: {
      id: "Buka buku menu · pesan favorit · bayar pakai senyum",
      en: "Open cafe menu · pick usual · pay with smile",
      my: "Buka menu kafe · pilih biasa · bayar senyuman",
    },
    description: {
      id: "Buku menu kafe estetik berisi minuman favorit kalian, tempat nongkrong langganan, dan janji ngopi bareng lagi.",
      en: "A cozy cafe menu featuring your go-to drinks, favorite hangout spots, and a coffee date voucher.",
      my: "Buku menu kafe comel dengan minuman kegemaran dan baucar minum kopi bersama.",
    },
    howItPlays: {
      id: ["1. Buka menu kafe", "2. Pilih pesanan biasa", "3. Ambil voucher ngopi"],
      en: ["1. Open cafe menu", "2. Tap your usual", "3. Claim coffee voucher"],
      my: ["1. Buka menu", "2. Pilih minuman", "3. Ambil baucar"],
    },
    occasions: ["friends", "asking-out", "apology"],
    cardBg: "#f6eee3",
    accent: "#78350f",
    secondary: "#ffd978",
    motif: "receipt",
    themeStyle: "receipt",
  },
  {
    slug: "pasar-malam",
    title: { id: "Pasar Malam", en: "Night Fair", my: "Pasar Malam" },
    summary: {
      id: "Naik bianglala · main lempar gelang · lampu kelap-kelip",
      en: "Ride ferris wheel · win plushie · fairy lights",
      my: "Naik roda ferris · main gerai · lampu malam",
    },
    description: {
      id: "Nuansa pasar malam penuh lampu hangat, bianglala berputar, dan kenangan jalan sore yang seru.",
      en: "Warm night fair lights, a spinning ferris wheel, and nostalgic evening stroll memories.",
      my: "Suasana pasar malam berlampu hangat dengan roda ferris dan kenangan manis.",
    },
    howItPlays: {
      id: ["1. Nyalakan lampu taman", "2. Putar bianglala", "3. Baca pesan malam"],
      en: ["1. Light up the fair", "2. Spin ferris wheel", "3. Read night note"],
      my: ["1. Nyalakan lampu", "2. Putar roda", "3. Baca mesej"],
    },
    occasions: ["anniversary", "birthday", "friends"],
    cardBg: "#ebe4ff",
    accent: "#7c3aed",
    secondary: "#ffd978",
    motif: "lantern",
    themeStyle: "lamp",
  },
  {
    slug: "hampers-lebaran",
    title: { id: "Hampers Lebaran", en: "Eid Hamper", my: "Hamper Raya" },
    summary: {
      id: "Buka pita ketupat · pilih toples kue · THR digital",
      en: "Untie ribbon · open cookie jars · Eid note",
      my: "Buka reben ketupat · balang kuih · ucapan Raya",
    },
    description: {
      id: "Hampers Idulfitri interaktif lengkap dengan toples nastar, kartu mohon maaf lahir batin, dan amplop kejutan.",
      en: "An interactive Eid hamper with cookie jars, warm forgiveness greetings, and a festive surprise envelope.",
      my: "Hamper Aidilfitri interaktif dengan balang kuih raya, ucapan maaf zahir batin dan sampul duit raya.",
    },
    howItPlays: {
      id: ["1. Tarik pita hampers", "2. Buka toples nastar", "3. Baca ucapan Lebaran"],
      en: ["1. Pull hamper ribbon", "2. Open cookie jars", "3. Read Eid greetings"],
      my: ["1. Tarik reben", "2. Buka balang kuih", "3. Baca ucapan Raya"],
    },
    occasions: ["eid", "parents", "friends", "group-gift"],
    cardBg: "#e3f8ec",
    accent: "#15803d",
    secondary: "#ffd978",
    motif: "gift",
    themeStyle: "letter",
  },
  {
    slug: "lentera-ramadan",
    title: { id: "30 Malam Lentera", en: "30 Nights of Lanterns", my: "30 Malam Pelita" },
    summary: {
      id: "Nyalakan lentera · buka doa harian · sambut fajar",
      en: "Light the lantern · daily prayers · warm wishes",
      my: "Nyalakan pelita · doa harian · ucapan hangat",
    },
    description: {
      id: "Lentera hangat Ramadan yang menyimpan pesan penyemangat sahur, doa baik, dan harapan menuju hari kemenangan.",
      en: "Glowing Ramadan lanterns carrying warm prayers, encouragement, and heartfelt wishes for the month.",
      my: "Pelita Ramadan bercahaya yang membawa doa baik dan kata-kata semangat sepanjang bulan mulia.",
    },
    howItPlays: {
      id: ["1. Nyalakan lentera", "2. Buka catatan doa", "3. Simpan pengingat baik"],
      en: ["1. Light the lantern", "2. Open prayer note", "3. Keep warm wishes"],
      my: ["1. Nyalakan pelita", "2. Buka doa", "3. Simpan ucapan"],
    },
    occasions: ["ramadan", "parents", "friends"],
    cardBg: "#f2ecff",
    accent: "#5b3df5",
    secondary: "#ffb547",
    motif: "lantern",
    themeStyle: "lamp",
  },
];

export function getTemplateBySlug(slug: string): GiftTemplate | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}

export interface TestimonialItem {
  id: string;
  messages: string[];
  translationEn: string;
  tilt: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    messages: [
      "AKU UDH ORDERRR",
      "LUCUU BANGETTT",
      "sukakkk bgttt",
      "the besttt",
    ],
    translationEn: "I already ordered! Sooo cute, love it so much, the best!",
    tilt: "-rotate-1",
  },
  {
    id: "t2",
    messages: [
      "kakkk pacarku sampe nangis pas buka surat bersegelnya 😭",
      "katanya kok bisa sebagus ini sih",
    ],
    translationEn:
      "My partner literally cried opening the Sealed Letter — asked how it could be this good.",
    tilt: "rotate-1",
  },
  {
    id: "t3",
    messages: [
      "praktis bgt tinggal kirim link doang",
      "langsung kebuka di hp nya tanpa download apa2, worth it!!",
    ],
    translationEn:
      "Super practical, just send one link and it opens straight on their phone without downloading anything!",
    tilt: "-rotate-1",
  },
];
