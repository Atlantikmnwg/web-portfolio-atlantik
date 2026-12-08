# Peta Kode Web Portfolio Atlantik (`CODE_MAP.md`)

Panduan cepat untuk mencari lokasi kode dari setiap bagian yang tampil di web live (`https://atlantikmnwg.pages.dev/`).

> **Aturan aman saat edit:**
> - Untuk mengubah **teks, judul, link, daftar proyek, poster, video, pengalaman, sertifikat, atau kontak**, cukup edit **`src/data/portfolio.ts`**.
> - Untuk mengubah **tata letak/HTML bagian tertentu**, edit file di **`src/components/`** sesuai tabel di bawah.
> - Untuk mengubah **warna, font, atau ukuran gaya visual**, edit **`src/styles/global.css`**.
> - Setelah selesai edit, jalankan `npm run build` untuk memastikan tidak ada error sebelum `git push`.

---

## Peta Bagian Web (Urutan dari Atas ke Bawah)

| Bagian di Web Asli | Komponen Tampilan (HTML/Astro) | Data / Teks (`portfolio.ts`) | Gaya (CSS) & Skrip (TS) |
| :--- | :--- | :--- | :--- |
| **Kerangka Utama & SEO** (`<head>`, OG image, JSON-LD) | `src/pages/index.astro` | `IDENTITY`, `SOCIAL_LINKS` | `src/styles/global.css` |
| **Preloader (Layar Loading 2.5s)** (`KALIBRASI ARSIP 000%-100%`, tombol `LEWATI`) | `src/components/Preloader.astro` | `IDENTITY` | `src/scripts/preloader.ts`, `src/styles/global.css` |
| **Header Atas & Menu HP** (Logo `Lan`, jam WIB, menu `01-06`, `ID/EN`, tema) | `src/components/Header.astro`, `src/components/BrandLogo.astro` | `SECTIONS`, `IDENTITY` | `src/scripts/i18n-theme.ts`, `src/scripts/interactions.ts` (bagian 1) |
| **Scrollbar Vernier** (Rel kanan desktop & strip 6 bagian di HP) | `src/components/VernierScrollbar.astro` | `SECTIONS` | `src/scripts/vernier-scrollbar.ts`, `src/styles/global.css` |
| **[01] Hero (`ATLANTIK`)** (Tipografi kinetik, bio, tombol CV, kartu foto) | `src/components/HeroKinetic.astro` | `IDENTITY` | `src/scripts/kinetic-hero.ts`, `src/scripts/animations.ts` |
| **[02] Karya Digital & Rekayasa** (Filter, cari, Pusaka, Neraca Aljabar, EPUB, Juara Kelas, Modal Studi Kasus) | `src/components/WorksSection.astro` | `PROJECTS` | `src/scripts/interactions.ts` (bagian 2 & 3) |
| **[03] Pameran Poster & Edit Foto** (Series A Lambo, Series B-C Diptych, Series D Tunggal, Series E KKN, Lightbox 15 plate) | `src/components/PostersSection.astro` | `LAMBO_PANORAMA`, `DIPTYCH_POSTERS`, `SINGLE_POSTERS`, `KKN_EBOOK_SPREAD`, `ALL_LIGHTBOX_PLATES` | `src/scripts/interactions.ts` (bagian 4), `src/styles/global.css` |
| **[04] Reel Editan Video & KKN** (Pita teks berjalan, 21 video otomotif, 4 live loop, YouTube/TikTok, 2 film KKN) | `src/components/MotionSection.astro` | `FILMSTRIP_ITEMS`, `LIVE_LOOP_STAGE_IDS`, `CAR_VIDEO_REELS`, `MOTION_CHANNELS`, `FEATURED_VIDEOS`, `KKN_PDD_SHOWCASE` | `src/scripts/interactions.ts` (bagian 5, 6, & 7), `src/styles/global.css` |
| **[05] Catatan Riwayat** (Pengalaman kerja, pendidikan UIN, keahlian, 6 sertifikat Credly) | `src/components/ExperienceSection.astro` | `EXPERIENCES`, `EDUCATION`, `SKILL_GROUPS`, `CERTIFICATIONS` | `src/scripts/interactions.ts` (bagian 8b), `src/styles/global.css` |
| **[06] Kontak & Kolaborasi** (`MULAI Diskusi`, tombol salin email, kirim email, daftar medsos) | `src/components/ContactFooter.astro` | `IDENTITY`, `SOCIAL_LINKS` | `src/scripts/interactions.ts` (bagian 8) |
| **Footer Bawah** (Logo, nama, & tombol `KEMBALI KE ATAS [01]`) | `src/components/SiteFooter.astro` | `IDENTITY` | `src/scripts/interactions.ts` (bagian 9) |
| **Halaman Error 404** (Jika buka URL yang salah) | `src/pages/404.astro` | `IDENTITY` | `src/styles/global.css` |

---

## Peta Skrip Tambahan (`src/scripts/`)

- `smooth-scroll.ts` — Mengatur gulir halus halaman (Lenis) agar selaras dengan animasi GSAP.
- `animations.ts` — Mengatur animasi masuk Hero `[01]`, animasi judul & kartu saat halaman digulir, serta efek hover kartu.
- `i18n-theme.ts` — Mengatur pergantian bahasa Indonesia/Inggris (`ID / EN`) dan tema Gelap/Terang.
- `interactions.ts` — Pusat kendali seluruh klik tombol (dikelompokkan nomor `1` sampai `9` sesuai bagian web).
