# giftmu — Interactive Digital Gifts

Kado digital interaktif bergaya *digital stationery / sticker-book* dengan Next.js 16 (App Router + Turbopack), Tailwind CSS v4, Framer Motion, dan Supabase. Siap deploy ke Vercel.

## Fitur Utama
- **34 Template Kado Interaktif** + **16 Filter Kategori Acara** + Live Search
- **Tipografi & Desain 1:1**: `Rubik`, `Plus Jakarta Sans`, `Fraunces`, `Caveat`, `Space Mono`, `Big Shoulders`, dan `Press Start 2P` di atas kanvas pastel lavender polka-dot & elemen stiker die-cut
- **Multi-Bahasa**: Indonesia (`ID`), English (`EN`), dan Melayu (`MY`)
- **Detail Template & Demo Langsung** (`/template/[slug]`) + Fullscreen Demo (`/demo/[slug]`)
- **Editor Pembuat Kado 2 Kolom** (`/buat/[slug]`): 8 langkah accordion, auto-save, upload foto, kunci rahasia (PIN / Kata / Tanggal / Tanpa Kunci), live preview dalam frame HP dengan scene-jump pills, dan QR code otomatis saat terbit
- **Halaman Penerima Kado** (`/kado/[slug]`): buka kunci PIN, tarik pita, usap embun kaca / tiup lilin / kartu rekap / struk / pixel hearts, pecahkan segel lilin, baca surat, pertanyaan interaktif, galeri polaroid, dan lembar stiker penutup + efek suara Web Audio
- **Kado Saya** (`/kado-saya`): daftar kado yang sudah diterbitkan tanpa wajib login

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Setup Database Supabase
1. Buat proyek baru di [Supabase](https://supabase.com/).
2. Jalankan isi file [`supabase/schema.sql`](./supabase/schema.sql) di **SQL Editor** Supabase.
3. Salin `.env.example` menjadi `.env.local` dan isi `NEXT_PUBLIC_SUPABASE_URL` serta `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   *(Tanpa env Supabase, aplikasi tetap berjalan lancar menggunakan penyimpanan lokal browser sebagai fallback.)*

## Deploy ke Vercel
1. Hubungkan repository `https://github.com/mumtaz-arch/gift.git` di [Vercel](https://vercel.com/).
2. Tambahkan environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
3. Klik **Deploy** — Next.js 16 akan otomatis terdeteksi.
