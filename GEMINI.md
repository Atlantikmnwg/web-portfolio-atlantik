# GEMINI.md - Web Portfolio Atlantik (Project Memory)

Checkpoint terakhir: **6 Desember 2026** (Conversation ID: `6ec73ce3-fec8-4003-91e2-925dfcdb8fd8`).

## Ringkasan Proyek
- Nama proyek: **Web Portfolio Atlantik** (`Lintas Atlantik Mannawang`)
- Lokasi proyek: `/Users/atlantik/Documents/PROJECTs with AGY/web-portfolio-atlantik`
- Repositori & Hosting: Live di `https://atlantikmnwg.pages.dev/` (**Cloudflare Pages** gratis, terhubung ke GitHub `https://github.com/Atlantikmnwg/web-portfolio-atlantik`; pembaruan selanjutnya cukup `git add . && git commit -m "..." && git push` untuk auto-deploy).
- Identitas & Logo: Logo kaligrafi pribadi **`Lan`** dua tema (transparan WebP `lan-dark.webp` & `lan-light.webp` + `favicon-dark.png` / `favicon-light.png` dari folder `Logo Lan Portfolio`), tampilan nama besar `ATLANTIK` di Hero, jam lokal Jakarta (`WIB`) real-time, dwibahasa **ID / EN**.
- Arah visual: **Refined Brutalist + Kinetic Poster Editorial** (dial `ENERGY 3 / RHYTHM 3 / MOTION 3`), default tema Gelap (*Deep Charcoal* `#0E0E0C`) dengan toggle tema Terang (*Warm Archival Paper* `#F3EFE6`) dan aksen *Motorsport Vermilion* (`#FF5A26` / `#B82E00`).
- Stack: **Astro 5**, **TypeScript**, **Tailwind CSS v4** (`@tailwindcss/vite`), **Lenis** smooth scroll (`lerp: 0.085` tersinkron pada `gsap.ticker`), **GSAP + ScrollTrigger + SplitText**, **Motion (`motion`)** untuk animasi masuk & spring hover kartu, **`@lucide/astro`** (ikon fungsional shadcn zero-JS), dan font self-hosted via `@fontsource`.

## Arsitektur & Berkas Utama
- `DESIGN.md`: Design Read (`ENERGY 3 / RHYTHM 3 / MOTION 3`), alasan satu baris setiap keputusan visual (R-31), dan tabel rasio kontras WCAG AA/AAA tema gelap & terang.
- `src/data/portfolio.ts`: Seluruh konten dwibahasa ID/EN:
  - 4 karya digital/rekayasa (*Redesign UI/UX Pusaka Kemenag*, *Neraca Aljabar: Equality Explorer*, *Multilingual Arabic EPUB-to-Video Converter*, *Toko Juara Kelas E-Commerce & Admin Platform*).
  - Kurasi 7+ seri poster otomotif Photoshop (13 plate WebP) + **Series E: Sampul E-Book Laporan KKN Arkanawasena 275** (`Depan` resmi & `Belakang` proof tata letak, total 15 plate Lightbox), disertai keterangan kurasi pilihan terbaik dan ajakan melihat karya lainnya di media sosial.
  - **21+ klip editan video otomotif pilihan** (`CAR_VIDEO_REELS`, seluruh 21 MP4 di `public/media/videos/` dioptimasi `< 23 MB` agar lolos batas 25 MB Cloudflare Pages beserta 21 poster WebP), kanal pribadi (`YouTube @Atlantikmnwg`, `TikTok @azurogz`, 2 video pilihan), serta **KKN Arkanawasena 275 (Koor PDD / Ketua Divisi PDD)**: 2 embed YouTube muted-autoplay (*Film Dokumenter* `Gi5nwa9oRcY` & *After Movie* `dfuNkKOkmqA` dengan opsi tonton penuh di YouTube) dan 3 kanal resmi (YouTube, Instagram, TikTok).
  - Riwayat pengalaman: *QA Engineer & UI/UX Intern* di **Pusdatin Kementerian Agama RI** (`Okt 2026 - Sekarang`), *Owner & Operations Manager* Toko Seragam Juara Kelas (`2022 - Sekarang`), **Koordinator (Ketua) Divisi PDD** KKN Arkanawasena 275 (`2026`), *Relawan Dokumentasi* TPQ Al-Mujahidin (`20 Okt 2023`), pendidikan UIN Syarif Hidayatullah Jakarta (IPK `3.66 / 4.00`), matriks keahlian, dan 6 sertifikasi resmi Credly (Cisco CCNA & Red Hat RH124/RH134).
  - Kontak terverifikasi (Email, Telegram `@Azurogz`, LinkedIn, GitHub, Instagram, YouTube, TikTok, Google Docs CV) tanpa nomor telepon pribadi.
- `src/components/Preloader.astro` + `src/scripts/preloader.ts`: Layar loading kalibrasi Vernier bertema gelap/terang dengan logo `Lan`, bar 21 garis ukur `000%` s.d. `100%` berdurasi `2.5` detik diikuti transisi crossfade mulus (`0.9s`, failsafe CSS `5.8s`) langsung menyatu dengan animasi masuk Hero `[01]`, tombol `LEWATI/SKIP` (crossfade cepat `0.4s`), serta bypass otomatis `prefers-reduced-motion`.
- `src/components/Header.astro` & `src/components/SiteFooter.astro`: Navbar atas lengkap `01`..`06` (termasuk `01 BERANDA`) dengan penanda bagian aktif, logo `Lan` dua tema, jam Jakarta WIB real-time, tombol burger 3 garis kinetik + laci navigasi geser-dan-fade bertahap GSAP (penuh di ponsel, panel kanan `440px` + scrim di tablet, plus transisi morph saat layar menyempit `< 1024px`), serta tombol **`KEMBALI KE ATAS [01]`** berwarna solid vermilion dengan bayangan offset brutalist di sudut kanan bawah.
- `src/components/HeroKinetic.astro`: Panggung tipografi kinetik `ATLANTIK` tanpa label "Kinetic Type Playground" (langsung menampilkan petunjuk interaksi & mode aktif), serta kartu potret/bio majalah 2 kolom ringkas untuk seluler/tablet portrait.
- `src/components/PostersSection.astro`: Panorama 5 panel Lamborghini tertempel rapat (`grid-cols-5`, `gap: 0`) tanpa scroll internal, diptych & poster tunggal 2 kolom ringkas di seluler, Series E Cover E-Book KKN, serta header Lightbox 15 plate satu baris (`flex-nowrap`) dengan tombol `Prev/Next/TUTUP` terkunci di kanan atas.
- `src/components/BrandLogo.astro`: Komponen logo `Lan` dua tema otomatis tanpa kedipan saat ganti tema.
- `src/scripts/smooth-scroll.ts`: Inersia gulir halus berbasis `lenis` (`lerp: 0.085`) yang berjalan pada `gsap.ticker` dan terhubung ke `ScrollTrigger.update`.
- `src/scripts/vernier-scrollbar.ts`: Custom scrollbar Vernier Coordinate Rail dengan garis datum lurus di bawah setiap angka `01`..`06`, 3 status (`idle`, `approaching` pre-highlight sebelum garis scroll tiba, `active` full vermilion), klik jalur kosong meluncur halus `0.68s`, drag `> 5px` scrubbing 1:1, serta strip horizontal seluler 6 bagian (`01`..`06`) dengan garis datum & highlight serupa desktop.
- `src/scripts/animations.ts`: Pre-staging Hero & header sebelum preloader memudar (`atlantik:preloader-exit`) agar transisi masuk mulus tanpa kedipan statis; koreografi **GSAP + ScrollTrigger + SplitText** lebih panjang (`1.25s - 1.35s`, `start: 'top 86%'`) pada judul bagian (otomatis `revert()` & bangun ulang saat pindah bahasa ID/EN), blok bagian, dan kelompok kartu, seluruhnya otomatis reset saat gulir ke atas (`onLeaveBack` reverse cepat) agar animasi berputar lagi saat gulir ke bawah, plus hover lift via variabel CSS `--hover-lift` (`motion` `hover`).
- `src/scripts/interactions.ts`: Kontrol penuh menu seluler, filter & pencarian karya, dialog studi kasus, lightbox 15 plate (header non-wrap terkunci di kanan atas), ruang putar 21 video otomotif lokal (1 monitor utama + 4 live loop besar `Even If It Hurts`, `Kiss The Ground`, `Timeless`, `Porsche Engineers` + 2 filter `GTA 5 (FiveM)` & `Assetto Corsa` + tombol expand seluler), embed YouTube KKN muted-autoplay, salin email, dan kembali ke atas.
- `scripts/prepare-media.mjs`: Skrip pemrosesan aset lokal (logo transparan, poster Photoshop, sampul E-Book KKN, tangkapan layar proyek, serta kompresi & ekstraksi thumbnail 21 video MP4 via `avconvert` dan `qlmanage`).

## Sumber Aset Lokal
- Logo pribadi: `Logo Lan Portfolio/lan logo in dark mode.png` & `lan logo in light mode.png` -> `public/media/logo/` & `public/favicon-*.png`
- Foto profil asli: `/Users/atlantik/Downloads/Foto Formal Atlantik.png` -> `public/media/profile/atlantik-portrait.webp`
- Poster otomotif asli: `/Users/atlantik/Documents/Adobe/Adobe Saves/Photoshop/*.png` -> `public/media/posters/*.webp`
- Cover E-Book KKN: `Cover E-Book KKN/Depan.png` & `Belakang.png` -> `public/media/posters/kkn-ebook-*.webp`
- 21 video otomotif lokal: `Car Video Edited Portfolio/*.mp4` -> `public/media/videos/*.mp4` & `public/media/videos/posters/*.webp`
- Tangkapan layar & referensi UI proyek lokal: `Project UI:UX Pusaka`, `equality-explorer`, `/Users/atlantik/Documents/Project Code/epub-arab-to-video`, dan `/Users/atlantik/Documents/Project Code/Project-Website-TokoJuaraKelas` -> `public/media/projects/*.webp`
- CV acuan: `/Users/atlantik/Downloads/CV ATS_Lintas Atlantik Mannawang.docx`

## Status Terakhir (6 Desember 2026)
- Build produksi Astro sukses (`1.58s`, bundel klien `64.34 kB` gzip, total `dist/` `224.4 MB`, berkas terbesar `22.12 MB`, `0` berkas `>= 25 MB`).
- Siap deploy ke GitHub + Cloudflare Pages: dilengkapi `.gitignore` (mengecualikan folder mentah `Car Video Edited Portfolio/`, `Logo Lan Portfolio/`, `Cover E-Book KKN/`), SEO + Open Graph (`public/og-image.png` `1200x630`, `62 KB`), `Person` JSON-LD, `src/pages/sitemap.xml.ts`, `public/robots.txt`, `public/_headers`, dan `src/pages/404.astro`.
- Terverifikasi penuh dengan Playwright **Chromium** lintas **14 ukuran layar** (`320px` s.d. `1920px` & zoom `200%`), uji koreografi transisi (`2.5s` preloader crossfade overlap tanpa flash statis, `SKIP` crossfade cepat, reset animasi saat scroll ke atas & replay saat scroll ke bawah di mode ID/EN, bypass `prefers-reduced-motion`, serta animasi drawer burger & morph breakpoint), dan uji **Apple WebKit** (`iPhone 15 393x852`, `iPhone 13 mini 375x812`, `iPhone SE 320x568`) memastikan seluruh 25 kartu video `.car-thumb-card` dan teks `.truncate` terpotong rapi dengan `...` tanpa keluar kotak: `0` error konsol/halaman, `0px` horizontal overflow, `0` kata "Lokal"/"Local" pada tampilan publik, dan `0` em dash.

## Perintah Kerja
- Jalankan server pengembangan: `npm run dev`
- Bangun HTML statis produksi: `npm run build`
- Pratinjau hasil build: `npm run preview`
- Proses ulang aset media: `npm run prepare-media` (tambahkan `-- --force` untuk menimpa seluruh aset)

## Aturan Lanjutan
- Baca `DESIGN.md` sebelum mengubah visual, lalu terapkan filter `antislop` mode `during`.
- Hindari karakter em dash, emoji dekoratif, angka/testimoni fiktif, dan jangan tampilkan nomor telepon pribadi di web publik.

## Cara Melanjutkan di Kemudian Hari
- **Opsi 1:** Lanjutkan langsung di percakapan ini (`6ec73ce3-fec8-4003-91e2-925dfcdb8fd8`).
- **Opsi 2:** Jika membuka chat baru, cukup ketik: *"Baca GEMINI.md dan DESIGN.md di web-portfolio-atlantik lalu lanjutkan pengembangan."*
