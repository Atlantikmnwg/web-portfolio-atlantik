// [Tipe Data] Definisi bentuk data dwibahasa, proyek, poster, video, & riwayat
export type Lang = 'id' | 'en';

export interface BiText {
  id: string;
  en: string;
}

export interface ProjectLink {
  label: BiText;
  url: string;
  kind: 'repo' | 'video' | 'external';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  period: BiText;
  role: BiText;
  tier: 'flagship' | 'dossier';
  categories: Array<'uiux' | 'frontend' | 'fullstack' | 'qa'>;
  summary: BiText;
  highlights: BiText[];
  stack: string[];
  images?: Array<{
    src: string;
    width: number;
    height: number;
    alt: BiText;
    caption: BiText;
  }>;
  metrics?: Array<{
    label: BiText;
    value: string;
  }>;
  caseNotes?: {
    context: BiText;
    approach: BiText;
    outcome: BiText;
  };
  links: ProjectLink[];
}

export interface PosterPlate {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  label: BiText;
  series: string;
  alt: BiText;
}

export interface CarVideoItem {
  id: string;
  code: string;
  title: string;
  category: 'fivem' | 'assettocorsa';
  categoryLabel: BiText;
  src: string;
  poster: string;
  width: number;
  height: number;
  durationLabel: string;
  featuredStage: boolean;
}

export interface KknProductionItem {
  id: string;
  code: string;
  title: BiText;
  meta: BiText;
  description: BiText;
  youtubeId: string;
  watchUrl: string;
}

export interface ExperienceItem {
  period: BiText;
  role: BiText;
  org: string;
  type: BiText;
  description: BiText;
  links?: Array<{ label: string; url: string }>;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  url: string;
}

// [Navigasi Utama] Daftar 6 bagian halaman untuk Header, Menu HP, & Scrollbar Vernier
export const SECTIONS = [
  { id: 'top', num: '01', label: { id: 'BERANDA', en: 'INDEX' } },
  { id: 'works', num: '02', label: { id: 'KARYA', en: 'WORKS' } },
  { id: 'posters', num: '03', label: { id: 'POSTER', en: 'POSTERS' } },
  { id: 'motion', num: '04', label: { id: 'VIDEO', en: 'MOTION' } },
  { id: 'experience', num: '05', label: { id: 'RIWAYAT', en: 'LEDGER' } },
  { id: 'contact', num: '06', label: { id: 'KONTAK', en: 'CONTACT' } }
] as const;

// [Bagian 01: Hero & Identitas] Nama, foto profil, logo, email, link CV, & bio utama
export const IDENTITY = {
  displayName: 'ATLANTIK',
  fullName: 'Lintas Atlantik Mannawang',
  monogram: 'LAN',
  logo: {
    darkSrc: '/media/logo/lan-dark.webp',
    lightSrc: '/media/logo/lan-light.webp',
    width: 452,
    height: 290,
    alt: {
      id: 'Logo LAN Lintas Atlantik Mannawang',
      en: 'LAN Logo of Lintas Atlantik Mannawang'
    }
  },
  location: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' },
  status: {
    id: 'Magang QA & UI/UX di Pusdatin Kemenag RI · Terbuka untuk Freelance, Full-time & Kolaborasi',
    en: 'QA & UI/UX Intern at Pusdatin Kemenag RI · Open for Freelance, Full-time & Collaboration'
  },
  disciplines: {
    id: 'DESAIN UI/UX · POSTER & VIDEO · FRONTEND, QA & CYBERSECURITY',
    en: 'UI/UX DESIGN · POSTER & MOTION · FRONTEND, QA & CYBERSECURITY'
  },
  bio: {
    id: 'Mahasiswa Informatika UIN Syarif Hidayatullah Jakarta yang berfokus pada desain UI/UX, poster otomotif, dan penyuntingan video, sekaligus membangun aplikasi web full-stack, menjalankan uji QA/pentest, serta mendalami jaringan dan keamanan sistem Linux.',
    en: 'Informatics student at UIN Syarif Hidayatullah Jakarta focusing on UI/UX design, automotive posters, and video editing, while building full-stack web applications, running QA and pentests, and working with networking and Linux systems.'
  },
  portrait: {
    src: '/media/profile/atlantik-portrait.webp',
    width: 900,
    height: 1200,
    alt: {
      id: 'Potret formal Lintas Atlantik Mannawang',
      en: 'Formal portrait of Lintas Atlantik Mannawang'
    }
  },
  cvUrl:
    'https://docs.google.com/document/d/1-WlsAgFFMcBGSeVk44NTzf6jWOTpoe_M/edit?usp=sharing&ouid=100578017724491063977&rtpof=true&sd=true',
  email: 'barlan12312@gmail.com'
};

// [Bagian 02: Karya Digital & Rekayasa] 4 proyek utama (Pusaka, Neraca Aljabar, EPUB-to-Video, Juara Kelas)
export const PROJECTS: ProjectItem[] = [
  {
    id: 'pusaka-kemenag',
    index: '01',
    title: 'Redesign UI/UX Pusaka Kemenag',
    period: { id: 'Okt 2026 - Sekarang', en: 'Oct 2026 - Present' },
    role: {
      id: 'UI/UX Designer & Frontend Developer (Magang Pusdatin Kemenag RI)',
      en: 'UI/UX Designer & Frontend Developer (Pusdatin Kemenag RI Intern)'
    },
    tier: 'flagship',
    categories: ['uiux', 'frontend', 'qa'],
    summary: {
      id: 'Perombakan antarmuka superapp layanan publik Kementerian Agama RI setelah merampungkan fase QA dan uji keamanan web pra-rilis. Dibangun dengan token desain 3 lapis, mode ramah lansia 18px, kalkulator jadwal sholat Kemenag & KHGT, kompas kiblat lintas perangkat, portal 6 agama, dan kalender SKB 3 Menteri 2025-2028.',
      en: 'Interface redesign for the Ministry of Religious Affairs public superapp following pre-release QA and penetration testing duties. Built with three-layer CSS design tokens, an 18px elderly-friendly mode, Kemenag & KHGT prayer calculators, a cross-platform Qibla compass, a six-religion portal, and a 2025-2028 national holiday calendar.'
    },
    highlights: [
      {
        id: 'Sistem token 3 lapis (Primitive, Semantic, Component) tanpa nilai hex hardcoded pada stylesheet utama.',
        en: 'Three-layer token architecture (Primitive, Semantic, Component) with zero hardcoded hex values in main styles.'
      },
      {
        id: 'Aksesibilitas WCAG AA/AAA lengkap: skala huruf ramah lansia, tombol tutup pinned, dan navigasi keyboard.',
        en: 'WCAG AA/AAA accessibility: elderly-friendly typography toggle, pinned close controls, and full keyboard support.'
      },
      {
        id: 'Halaman dokumentasi Design System v2.0 interaktif berdampingan dengan prototipe portal utama.',
        en: 'Interactive Design System v2.0 documentation page paired alongside the working main portal prototype.'
      }
    ],
    stack: ['HTML5', 'CSS Design Tokens', 'Vanilla ES Modules', 'UI/UX Architecture', 'WCAG AA/AAA'],
    images: [
      {
        src: '/media/projects/pusaka-kemenag.webp',
        width: 1440,
        height: 900,
        alt: {
          id: 'Tangkapan layar antarmuka portal utama Redesign UI/UX Pusaka Kemenag',
          en: 'Screenshot of the redesigned Pusaka Kemenag main portal interface'
        },
        caption: { id: 'Portal Utama Pusaka v2.0', en: 'Pusaka v2.0 Main Portal' }
      },
      {
        src: '/media/projects/pusaka-design-system.webp',
        width: 1440,
        height: 900,
        alt: {
          id: 'Tangkapan layar halaman dokumentasi Design System Pusaka Kemenag',
          en: 'Screenshot of the Pusaka Kemenag interactive Design System documentation'
        },
        caption: { id: 'Dokumentasi Design System', en: 'Design System Documentation' }
      }
    ],
    caseNotes: {
      context: {
        id: 'Pada awal magang di Kementerian Agama RI, tugas utama saya adalah menguji fungsi (QA) dan melakukan pentest pada situs pra-deploy. Setelah evaluasi rampung, saya diberi kepercayaan merombak tampilan superapp Pusaka yang terasa usang agar lebih tertata bagi masyarakat umum maupun pegawai ASN.',
        en: 'At the start of my internship at Kemenag RI, my primary responsibility was QA testing and web penetration testing before deployment. After completing that phase, I was tasked with modernizing the legacy Pusaka superapp UI/UX for citizens and civil servants.'
      },
      approach: {
        id: 'Saya menyusun arsitektur token 3 lapis berbasiskan identitas warna teal Pusaka, menyediakan mode terang/gelap serta skala huruf ramah lansia 18px, dan mengonsolidasikan 6 portal keagamaan, kalkulator waktu sholat, kompas kiblat, serta kalender multi-tahun ke dalam ruang kerja modal yang ringkas.',
        en: 'I established a three-layer token architecture anchored on the Pusaka teal identity, implemented dual light/dark themes with an 18px elderly-friendly reading scale, and consolidated the six-religion portal, astronomical prayer calculator, Qibla compass, and multi-year calendar into structured workspaces.'
      },
      outcome: {
        id: 'Menghasilkan prototipe web statis utuh dan halaman spesifikasi Design System v2.0 yang siap diuji langsung di peramban desktop maupun ponsel 375px dengan target sentuh minimal 44x44px.',
        en: 'Delivered a complete browser-runnable web prototype and interactive Design System v2.0 specification verified across desktop and 375px mobile viewports with 44x44px minimum touch targets.'
      }
    },
    links: []
  },
  {
    id: 'neraca-aljabar',
    index: '02',
    title: 'Neraca Aljabar: Equality Explorer',
    period: { id: '2026', en: '2026' },
    role: {
      id: 'UI/UX Designer & Creative Frontend Engineer',
      en: 'UI/UX Designer & Creative Frontend Engineer'
    },
    tier: 'flagship',
    categories: ['uiux', 'frontend'],
    summary: {
      id: 'Aplikasi web simulasi matematika interaktif berbahasa Indonesia yang terinspirasi PhET Equality Explorer. Memuat 5 mode belajar (Dasar, Angka, Variabel, Operasi, Selesaikan!), mesin pecahan rasional murni, serta neraca SVG beranimasi pegas teredam.',
      en: 'Interactive Indonesian algebra balance web simulation inspired by PhET Equality Explorer. Features five learning modes (Basics, Numbers, Variables, Operations, Solve It!), a pure rational Fraction engine, and a damped-spring SVG balance scale.'
    },
    highlights: [
      {
        id: 'Panggung neraca SVG dengan pegas teredam dan piring yang tetap datar saat balok miring.',
        en: 'Damped-spring SVG balance stage keeping pans horizontal while the beam tilts dynamically.'
      },
      {
        id: 'Kontrol seret-lepas untuk tetikus dan sentuh sekaligus aksesibilitas papan ketik penuh.',
        en: 'Pointer drag-and-drop for mouse and touch paired with complete keyboard operation.'
      },
      {
        id: 'Mesin matematika pecahan rasional murni dengan generator soal 5 tingkat dan fitur potret persamaan.',
        en: 'Pure rational fraction math engine with a five-level equation generator and equation snapshots.'
      }
    ],
    stack: ['HTML5', 'Modular CSS', 'Vanilla ES Modules', 'SVG Physics', 'Accessible UI'],
    images: [
      {
        src: '/media/projects/neraca-aljabar.webp',
        width: 1440,
        height: 900,
        alt: {
          id: 'Tangkapan layar antarmuka simulasi interaktif Neraca Aljabar Equality Explorer',
          en: 'Screenshot of the Neraca Aljabar Equality Explorer interactive math simulation'
        },
        caption: { id: 'Antarmuka Studio Matematika Modern', en: 'Modern Math Studio Interface' }
      }
    ],
    caseNotes: {
      context: {
        id: 'Simulasi aljabar konvensional sering terasa kaku di layar ponsel atau kurang ramah bagi pelajar berbahasa Indonesia. Proyek ini merancang ulang pengalaman belajar kesetaraan aljabar dengan hierarki visual modern dan umpan balik fisik langsung.',
        en: 'Conventional algebra simulations often feel cramped on smaller screens or lack native Indonesian phrasing. This project rethinks balance-scale equation learning with clear hierarchy and immediate physical feedback.'
      },
      approach: {
        id: 'Memisahkan logika matematika rasional (`Fraction`, pasangan nol, operasi kedua sisi) ke modul murni terpisah dari lapisan tampilan SVG dan pengendali DOM agar mudah diuji otomatis via Node serta bebas dari error pembulatan float.',
        en: 'Separated exact rational math logic (Fraction, zero-pairs, dual-side operations) from the SVG spring renderer and DOM controller so math rules stay testable in Node without floating-point drift.'
      },
      outcome: {
        id: 'Terverifikasi lolos uji unit logika matematika, pemeriksaan kontras WCAG AA di tema terang/gelap, serta uji klik-melalui peramban pada 375px, 768px, dan 1280px tanpa galat konsol.',
        en: 'Verified through automated math unit checks, WCAG AA contrast checks in light and dark modes, and headless browser testing at 375px, 768px, and 1280px with zero console errors.'
      }
    },
    links: []
  },
  {
    id: 'epub-arab-to-video',
    index: '03',
    title: 'Multilingual Arabic EPUB-to-Video Converter',
    period: { id: 'Mei - Juli 2026', en: 'May - Jul 2026' },
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    tier: 'dossier',
    categories: ['fullstack'],
    summary: {
      id: 'Aplikasi web end-to-end yang mengonversi buku EPUB berbahasa Arab menjadi video bernarasi dalam 7 bahasa target. Menggabungkan ekstraksi teks, terjemahan Gemini Flash Lite, sintesis suara ElevenLabs, serta rendering video otomatis FFmpeg & Pillow dengan dukungan font Google Noto per bahasa.',
      en: 'End-to-end web application converting Arabic EPUB books into narrated videos across seven target languages. Combines text extraction, Gemini Flash Lite translation, ElevenLabs text-to-speech, and automated FFmpeg & Pillow rendering with language-specific Google Noto typography.'
    },
    highlights: [
      {
        id: 'Pipeline asinkron FastAPI berbasis ThreadPoolExecutor dengan pelacakan progres dan penanganan galat.',
        en: 'Asynchronous FastAPI pipeline using ThreadPoolExecutor with live progress tracking and error recovery.'
      },
      {
        id: 'Evaluasi kualitas terjemahan menggunakan BLEU, ROUGE, WER, CER, dan semantic similarity; meraih nilai akhir mata kuliah A.',
        en: 'Evaluated translation output with BLEU, ROUGE, WER, CER, and semantic similarity; earned an A final course grade.'
      }
    ],
    metrics: [
      { label: { id: 'Rata-rata BLEU', en: 'Average BLEU' }, value: '0.514' },
      { label: { id: 'Semantic Similarity', en: 'Semantic Similarity' }, value: '0.634' },
      { label: { id: 'Bahasa Target', en: 'Target Languages' }, value: '7' },
      { label: { id: 'Nilai Ujian Akhir', en: 'Final Course Grade' }, value: 'A' }
    ],
    images: [
      {
        src: '/media/projects/epub-arab-to-video.webp',
        width: 1280,
        height: 760,
        alt: {
          id: 'Tangkapan layar antarmuka web konversi EPUB Arab ke video',
          en: 'Screenshot of the Arabic EPUB-to-video web converter interface'
        },
        caption: {
          id: 'Antarmuka Next.js Konversi EPUB Arab ke Video',
          en: 'Next.js Arabic EPUB-to-Video Web Interface'
        }
      }
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'React', 'TypeScript', 'Gemini API', 'ElevenLabs', 'FFmpeg', 'Pillow'],
    links: [
      {
        label: { id: 'Repositori GitHub', en: 'GitHub Repository' },
        url: 'https://github.com/Atlantikmnwg/epub-arab-to-video',
        kind: 'repo'
      }
    ]
  },
  {
    id: 'toko-juara-kelas',
    index: '04',
    title: 'Toko Juara Kelas · E-Commerce & Admin Platform',
    period: { id: 'Juni - Juli 2025', en: 'Jun - Jul 2025' },
    role: { id: 'Full-Stack Developer & QA Tester', en: 'Full-Stack Developer & QA Tester' },
    tier: 'dossier',
    categories: ['fullstack', 'qa'],
    summary: {
      id: 'Platform e-commerce penuh untuk ritel seragam Toko Juara Kelas yang mencakup etalase publik pelanggan dan dashboard admin terpisah. Dilengkapi autentikasi Clerk, unggah gambar Cloudinary, relasi basis data Prisma/PostgreSQL, serta alur pemesanan WhatsApp otomatis.',
      en: 'Full-stack e-commerce platform for Toko Juara Kelas featuring a public customer storefront and dedicated admin CMS. Built with Clerk authentication, Cloudinary media uploads, Prisma and PostgreSQL relational modeling, and an automated WhatsApp order message flow.'
    },
    highlights: [
      {
        id: 'Operasi CRUD penuh untuk toko, banner, kategori, dan produk pada dua aplikasi terpisah yang di-deploy ke Vercel.',
        en: 'Complete CRUD routes for store, banners, categories, and products across two Vercel-deployed applications.'
      },
      {
        id: 'Pengujian fungsional manual berulang dan debugging lintas fitur sebelum rilis produksi.',
        en: 'Iterative manual QA testing and end-to-end debugging across storefront and admin workflows prior to launch.'
      }
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Clerk', 'Cloudinary', 'Vercel'],
    links: [
      {
        label: { id: 'Repo Etalase', en: 'Storefront Repo' },
        url: 'https://github.com/Atlantikmnwg/Website-Toko-Juara-Kelas',
        kind: 'repo'
      },
      {
        label: { id: 'Repo Dashboard Admin', en: 'Admin Repo' },
        url: 'https://github.com/Atlantikmnwg/Admin-Juara-Kelas',
        kind: 'repo'
      },
      {
        label: { id: 'Tonton Video Demo', en: 'Watch Demo Video' },
        url: 'https://www.youtube.com/watch?v=hFh_BcXQcdk',
        kind: 'video'
      }
    ]
  }
];

// [Bagian 03: Series A] 5 panel poster panorama Lamborghini Huracan Super Trofeo EVO2
export const LAMBO_PANORAMA: PosterPlate[] = [
  {
    id: 'lambo-1',
    src: '/media/posters/lambo-st-evo2-1.webp',
    width: 1080,
    height: 1350,
    title: 'Lamborghini Huracan Super Trofeo EVO2',
    label: { id: 'Panel 01 / 05', en: 'Panel 01 / 05' },
    series: 'lambo-evo2',
    alt: {
      id: 'Poster seri panorama Lamborghini Huracan Super Trofeo EVO2 panel 1 dari 5',
      en: 'Lamborghini Huracan Super Trofeo EVO2 panoramic poster series panel 1 of 5'
    }
  },
  {
    id: 'lambo-2',
    src: '/media/posters/lambo-st-evo2-2.webp',
    width: 1080,
    height: 1350,
    title: 'Lamborghini Huracan Super Trofeo EVO2',
    label: { id: 'Panel 02 / 05', en: 'Panel 02 / 05' },
    series: 'lambo-evo2',
    alt: {
      id: 'Poster seri panorama Lamborghini Huracan Super Trofeo EVO2 panel 2 dari 5',
      en: 'Lamborghini Huracan Super Trofeo EVO2 panoramic poster series panel 2 of 5'
    }
  },
  {
    id: 'lambo-3',
    src: '/media/posters/lambo-st-evo2-3.webp',
    width: 1080,
    height: 1350,
    title: 'Lamborghini Huracan Super Trofeo EVO2',
    label: { id: 'Panel 03 / 05', en: 'Panel 03 / 05' },
    series: 'lambo-evo2',
    alt: {
      id: 'Poster seri panorama Lamborghini Huracan Super Trofeo EVO2 panel 3 dari 5',
      en: 'Lamborghini Huracan Super Trofeo EVO2 panoramic poster series panel 3 of 5'
    }
  },
  {
    id: 'lambo-4',
    src: '/media/posters/lambo-st-evo2-4.webp',
    width: 1080,
    height: 1350,
    title: 'Lamborghini Huracan Super Trofeo EVO2',
    label: { id: 'Panel 04 / 05', en: 'Panel 04 / 05' },
    series: 'lambo-evo2',
    alt: {
      id: 'Poster seri panorama Lamborghini Huracan Super Trofeo EVO2 panel 4 dari 5',
      en: 'Lamborghini Huracan Super Trofeo EVO2 panoramic poster series panel 4 of 5'
    }
  },
  {
    id: 'lambo-5',
    src: '/media/posters/lambo-st-evo2-5.webp',
    width: 1080,
    height: 1350,
    title: 'Lamborghini Huracan Super Trofeo EVO2',
    label: { id: 'Panel 05 / 05', en: 'Panel 05 / 05' },
    series: 'lambo-evo2',
    alt: {
      id: 'Poster seri panorama Lamborghini Huracan Super Trofeo EVO2 panel 5 dari 5',
      en: 'Lamborghini Huracan Super Trofeo EVO2 panoramic poster series panel 5 of 5'
    }
  }
];

// [Bagian 03: Series B & C] Pasangan poster sampul depan & belakang (Porsche & BMW)
export const DIPTYCH_POSTERS: Array<{
  id: string;
  title: string;
  subtitle: BiText;
  front: PosterPlate;
  back: PosterPlate;
}> = [
  {
    id: 'bmw-m4-csl',
    title: 'BMW M4 CSL',
    subtitle: {
      id: 'Bentangan 2 Lembar Tersambung · Sampul Depan & Belakang',
      en: 'Connected 2-Sheet Spread · Front & Back Cover'
    },
    front: {
      id: 'bmw-m4-csl-front',
      src: '/media/posters/bmw-m4-csl-front.webp',
      width: 1200,
      height: 1703,
      title: 'BMW M4 CSL',
      label: { id: 'Sampul Depan', en: 'Front Cover' },
      series: 'bmw-m4-csl',
      alt: {
        id: 'Desain poster sampul depan BMW M4 CSL karya Atlantik',
        en: 'BMW M4 CSL front cover poster design by Atlantik'
      }
    },
    back: {
      id: 'bmw-m4-csl-back',
      src: '/media/posters/bmw-m4-csl-back.webp',
      width: 1043,
      height: 1466,
      title: 'BMW M4 CSL',
      label: { id: 'Sampul Belakang', en: 'Back Cover' },
      series: 'bmw-m4-csl',
      alt: {
        id: 'Desain poster sampul belakang BMW M4 CSL karya Atlantik',
        en: 'BMW M4 CSL back cover poster design by Atlantik'
      }
    }
  },
  {
    id: 'amg-gt-black-series',
    title: 'Mercedes-AMG GT Black Series',
    subtitle: {
      id: 'Bentangan 2 Lembar Tersambung · Sampul Depan & Belakang',
      en: 'Connected 2-Sheet Spread · Front & Back Cover'
    },
    front: {
      id: 'amg-gt-bs-front',
      src: '/media/posters/amg-gt-bs-front.webp',
      width: 1200,
      height: 1702,
      title: 'Mercedes-AMG GT Black Series',
      label: { id: 'Sampul Depan', en: 'Front Cover' },
      series: 'amg-gt-black-series',
      alt: {
        id: 'Desain poster sampul depan Mercedes-AMG GT Black Series karya Atlantik',
        en: 'Mercedes-AMG GT Black Series front cover poster design by Atlantik'
      }
    },
    back: {
      id: 'amg-gt-bs-back',
      src: '/media/posters/amg-gt-bs-back.webp',
      width: 1200,
      height: 1702,
      title: 'Mercedes-AMG GT Black Series',
      label: { id: 'Sampul Belakang', en: 'Back Cover' },
      series: 'amg-gt-black-series',
      alt: {
        id: 'Desain poster sampul belakang Mercedes-AMG GT Black Series karya Atlantik',
        en: 'Mercedes-AMG GT Black Series back cover poster design by Atlantik'
      }
    }
  }
];

// [Bagian 03: Series D] 4 poster edisi tunggal
export const SINGLE_POSTERS: PosterPlate[] = [
  {
    id: 'porsche-gt3-rs',
    src: '/media/posters/porsche-gt3-rs.webp',
    width: 1200,
    height: 1703,
    title: 'Porsche 911 GT3 RS',
    label: { id: 'Edisi Tunggal · Photoshop', en: 'Single Plate · Photoshop' },
    series: 'singles',
    alt: {
      id: 'Poster grafis Porsche 911 GT3 RS karya Atlantik',
      en: 'Porsche 911 GT3 RS graphic poster by Atlantik'
    }
  },
  {
    id: 'mclaren-765lt',
    src: '/media/posters/mclaren-765lt.webp',
    width: 1200,
    height: 1703,
    title: 'McLaren 765LT',
    label: { id: 'Edisi Tunggal · Photoshop', en: 'Single Plate · Photoshop' },
    series: 'singles',
    alt: {
      id: 'Poster grafis McLaren 765LT karya Atlantik',
      en: 'McLaren 765LT graphic poster by Atlantik'
    }
  },
  {
    id: 'ferrari-458-lbwk',
    src: '/media/posters/ferrari-458-lbwk.webp',
    width: 1200,
    height: 1703,
    title: 'Ferrari 458 LB-Works',
    label: { id: 'Edisi Tunggal · Photoshop', en: 'Single Plate · Photoshop' },
    series: 'singles',
    alt: {
      id: 'Poster grafis Ferrari 458 LB-Works karya Atlantik',
      en: 'Ferrari 458 LB-Works graphic poster by Atlantik'
    }
  },
  {
    id: 'mazda-787b',
    src: '/media/posters/mazda-787b.webp',
    width: 1200,
    height: 1703,
    title: 'Mazda 787B',
    label: { id: 'Edisi Tunggal · Photoshop', en: 'Single Plate · Photoshop' },
    series: 'singles',
    alt: {
      id: 'Poster grafis Mazda 787B karya Atlantik',
      en: 'Mazda 787B graphic poster by Atlantik'
    }
  }
];

// [Bagian 03: Series E] Sampul E-Book Laporan KKN Arkanawasena 275 (Depan & Belakang)
export const KKN_EBOOK_SPREAD = {
  id: 'kkn-ebook-cover',
  title: 'Sampul E-Book Laporan KKN Arkanawasena 275',
  subtitle: {
    id: 'Edit Foto, Kolase Dokumentasi & Tata Letak Sampul · Depan & Belakang',
    en: 'Photo Editing, Documentary Collage & Book Cover Spread · Front & Back'
  },
  roleNote: {
    id: 'Dirancang sebagai Koordinator (Ketua) Divisi PDD KKN Arkanawasena 275 untuk publikasi LP2M UIN Syarif Hidayatullah Jakarta. Mencakup retouching potret tim, pewarnaan atmosfer, tipografi display melengkung, serta tata letak kolase foto polaroid.',
    en: 'Designed as Coordinator (Head) of the PDD Division for KKN Arkanawasena 275 under LP2M UIN Syarif Hidayatullah Jakarta. Covers team portrait retouching, atmospheric color grading, curved display typography, and polaroid collage layout.'
  },
  front: {
    id: 'kkn-ebook-front',
    src: '/media/posters/kkn-ebook-front.webp',
    width: 1200,
    height: 1697,
    title: 'E-Book Laporan KKN Arkanawasena 275',
    label: { id: 'Sampul Depan Resmi', en: 'Official Front Cover' },
    series: 'kkn-ebook',
    alt: {
      id: 'Desain sampul depan E-Book Laporan KKN Arkanawasena 275 karya Atlantik',
      en: 'Front cover design for the KKN Arkanawasena 275 report e-book by Atlantik'
    }
  } satisfies PosterPlate,
  back: {
    id: 'kkn-ebook-back',
    src: '/media/posters/kkn-ebook-back.webp',
    width: 1200,
    height: 1697,
    title: 'E-Book Laporan KKN Arkanawasena 275',
    label: { id: 'Sampul Belakang (Proof Tata Letak)', en: 'Back Cover (Layout Proof)' },
    series: 'kkn-ebook',
    alt: {
      id: 'Proof tata letak sampul belakang E-Book KKN Arkanawasena 275 berisi kolase foto dokumentasi',
      en: 'Back cover layout proof for the KKN Arkanawasena 275 report e-book featuring documentary photo collage'
    }
  } satisfies PosterPlate
};

// [Bagian 03: Lightbox] Gabungan seluruh 15 gambar poster untuk tampilan popup penuh
export const ALL_LIGHTBOX_PLATES: PosterPlate[] = [
  ...LAMBO_PANORAMA,
  DIPTYCH_POSTERS[0].front,
  DIPTYCH_POSTERS[0].back,
  DIPTYCH_POSTERS[1].front,
  DIPTYCH_POSTERS[1].back,
  ...SINGLE_POSTERS,
  KKN_EBOOK_SPREAD.front,
  KKN_EBOOK_SPREAD.back
];

// [Bagian 04A: 4 Monitor Live Loop] ID 4 video yang tampil sejajar di kanan monitor utama
export const LIVE_LOOP_STAGE_IDS = [
  'i-need-you',
  'kiss-the-ground',
  'timeless',
  'porsche-engineers'
] as const;

// [Bagian 04A: 21 Video Otomotif] Daftar lengkap klip GTA 5 (FiveM) & Assetto Corsa
export const CAR_VIDEO_REELS: CarVideoItem[] = [
  {
    id: '2025-after-movie',
    code: 'CUT 01',
    title: '2025 Automotive After Movie',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/2025-after-movie.mp4',
    poster: '/media/videos/posters/2025-after-movie.webp',
    width: 640,
    height: 360,
    durationLabel: '01:10',
    featuredStage: true
  },
  {
    id: 'super-japan-505',
    code: 'CUT 02',
    title: 'Super Japan 505',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/super-japan-505.mp4',
    poster: '/media/videos/posters/super-japan-505.webp',
    width: 960,
    height: 540,
    durationLabel: '00:25',
    featuredStage: false
  },
  {
    id: 'rx7-lbwk',
    code: 'CUT 03',
    title: 'RX-7 LBWK · Imagine All The People',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/rx7-lbwk.mp4',
    poster: '/media/videos/posters/rx7-lbwk.webp',
    width: 960,
    height: 540,
    durationLabel: '00:26',
    featuredStage: false
  },
  {
    id: 'time-trend',
    code: 'CUT 04',
    title: 'Time Trend (Vertical 9:16)',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/time-trend.mp4',
    poster: '/media/videos/posters/time-trend.webp',
    width: 540,
    height: 960,
    durationLabel: '00:14',
    featuredStage: false
  },
  {
    id: 'bimmer',
    code: 'CUT 05',
    title: 'Bimmer Cinematic Cut',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/bimmer.mp4',
    poster: '/media/videos/posters/bimmer.webp',
    width: 640,
    height: 360,
    durationLabel: '00:38',
    featuredStage: false
  },
  {
    id: 'm3-m4',
    code: 'CUT 06',
    title: 'BMW M3 & M4 Twin Cut',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/m3-m4.mp4',
    poster: '/media/videos/posters/m3-m4.webp',
    width: 640,
    height: 480,
    durationLabel: '00:31',
    featuredStage: false
  },
  {
    id: 'e92-blue',
    code: 'CUT 07',
    title: 'BMW E92 M3 Blue',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/e92-blue.mp4',
    poster: '/media/videos/posters/e92-blue.webp',
    width: 960,
    height: 540,
    durationLabel: '00:19',
    featuredStage: false
  },
  {
    id: 'surreal',
    code: 'CUT 08',
    title: 'Surreal Automotive Edit',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/surreal.mp4',
    poster: '/media/videos/posters/surreal.webp',
    width: 640,
    height: 480,
    durationLabel: '00:44',
    featuredStage: false
  },
  {
    id: 'pna',
    code: 'CUT 09',
    title: 'PnA Visual Cut',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/pna.mp4',
    poster: '/media/videos/posters/pna.webp',
    width: 960,
    height: 540,
    durationLabel: '00:23',
    featuredStage: false
  },
  {
    id: 'm3-kisses',
    code: 'CUT 10',
    title: 'M3 Kisses',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/m3-kisses.mp4',
    poster: '/media/videos/posters/m3-kisses.webp',
    width: 960,
    height: 720,
    durationLabel: '00:20',
    featuredStage: false
  },
  {
    id: 'is300',
    code: 'CUT 11',
    title: 'Lexus IS300 Street Cut',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/is300.mp4',
    poster: '/media/videos/posters/is300.webp',
    width: 960,
    height: 720,
    durationLabel: '00:17',
    featuredStage: false
  },
  {
    id: 'porsche-engineers',
    code: 'CUT 12',
    title: 'Porsche Engineers',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/porsche-engineers.mp4',
    poster: '/media/videos/posters/porsche-engineers.webp',
    width: 960,
    height: 540,
    durationLabel: '00:22',
    featuredStage: true
  },
  {
    id: 'bulls-and-horses',
    code: 'CUT 13',
    title: 'Bulls & Horses (w/ @hyperion-iwnl)',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/bulls-and-horses.mp4',
    poster: '/media/videos/posters/bulls-and-horses.webp',
    width: 960,
    height: 540,
    durationLabel: '00:16',
    featuredStage: false
  },
  {
    id: 'limerence',
    code: 'CUT 14',
    title: 'Limerence',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/limerence.mp4',
    poster: '/media/videos/posters/limerence.webp',
    width: 960,
    height: 720,
    durationLabel: '00:35',
    featuredStage: false
  },
  {
    id: 'i-need-you',
    code: 'CUT 15',
    title: 'Even If It Hurts',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/i-need-you.mp4',
    poster: '/media/videos/posters/i-need-you.webp',
    width: 960,
    height: 540,
    durationLabel: '00:38',
    featuredStage: true
  },
  {
    id: 'im-here',
    code: 'CUT 16',
    title: "I'm Here If You Need Me",
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/im-here.mp4',
    poster: '/media/videos/posters/im-here.webp',
    width: 960,
    height: 540,
    durationLabel: '00:19',
    featuredStage: false
  },
  {
    id: 'kiss-the-ground',
    code: 'CUT 17',
    title: 'Kiss The Ground',
    category: 'fivem',
    categoryLabel: { id: 'GTA 5 (FiveM)', en: 'GTA 5 (FiveM)' },
    src: '/media/videos/kiss-the-ground.mp4',
    poster: '/media/videos/posters/kiss-the-ground.webp',
    width: 960,
    height: 540,
    durationLabel: '00:20',
    featuredStage: true
  },
  {
    id: 'low-enough',
    code: 'CUT 18',
    title: 'Low Enough',
    category: 'assettocorsa',
    categoryLabel: { id: 'Assetto Corsa', en: 'Assetto Corsa' },
    src: '/media/videos/low-enough.mp4',
    poster: '/media/videos/posters/low-enough.webp',
    width: 960,
    height: 540,
    durationLabel: '00:37',
    featuredStage: false
  },
  {
    id: 'snazzy',
    code: 'CUT 19',
    title: 'Snazzy',
    category: 'assettocorsa',
    categoryLabel: { id: 'Assetto Corsa', en: 'Assetto Corsa' },
    src: '/media/videos/snazzy.mp4',
    poster: '/media/videos/posters/snazzy.webp',
    width: 960,
    height: 540,
    durationLabel: '00:21',
    featuredStage: false
  },
  {
    id: 'stunning',
    code: 'CUT 20',
    title: 'Stunning',
    category: 'assettocorsa',
    categoryLabel: { id: 'Assetto Corsa', en: 'Assetto Corsa' },
    src: '/media/videos/stunning.mp4',
    poster: '/media/videos/posters/stunning.webp',
    width: 960,
    height: 540,
    durationLabel: '00:21',
    featuredStage: false
  },
  {
    id: 'timeless',
    code: 'CUT 21',
    title: 'Timeless',
    category: 'assettocorsa',
    categoryLabel: { id: 'Assetto Corsa', en: 'Assetto Corsa' },
    src: '/media/videos/timeless.mp4',
    poster: '/media/videos/posters/timeless.webp',
    width: 960,
    height: 540,
    durationLabel: '00:21',
    featuredStage: true
  }
];

// [Bagian 04B: Kanal Pribadi] Kartu YouTube @Atlantikmnwg & TikTok @azurogz
export const MOTION_CHANNELS = [
  {
    platform: 'YouTube',
    handle: '@Atlantikmnwg',
    url: 'https://www.youtube.com/@Atlantikmnwg',
    description: {
      id: 'Arsip penuh editan video format panjang, aftermovie kegiatan sosial, dan demo sistem perangkat lunak.',
      en: 'Full archive of long-form video edits, social-event aftermovies, and software walkthrough demos.'
    },
    cta: { id: 'Buka Kanal YouTube', en: 'Open YouTube Channel' }
  },
  {
    platform: 'TikTok',
    handle: '@azurogz',
    url: 'https://www.tiktok.com/@azurogz',
    description: {
      id: 'Kumpulan editan video format pendek, potongan ritmis visual, dan eksplorasi transisi cepat.',
      en: 'Collection of short-form visual edits, rhythm-timed cuts, and fast pacing experiments.'
    },
    cta: { id: 'Tonton Reel TikTok', en: 'Watch TikTok Reels' }
  }
];

// [Bagian 04B: Video Pilihan] 2 kartu video unggulan di sebelah kanan kanal pribadi
export const FEATURED_VIDEOS = [
  {
    code: 'REEL-01',
    title: {
      id: 'Aftermovie Bakti Sosial TPQ Al-Mujahidin',
      en: 'TPQ Al-Mujahidin Social Service Aftermovie'
    },
    meta: { id: 'Videografi & Penyuntingan · Okt 2023', en: 'Videography & Editing · Oct 2023' },
    description: {
      id: 'Liputan dokumentasi lapangan dan suntingan aftermovie kegiatan edukasi komputer anak bersama relawan kampus.',
      en: 'On-site videography and aftermovie edit capturing a campus-led computer literacy outreach program.'
    },
    url: 'https://www.youtube.com/watch?v=gYmdzcidHCg',
    cta: { id: 'Putar di YouTube', en: 'Watch on YouTube' }
  },
  {
    code: 'REEL-02',
    title: {
      id: 'Walkthrough E-Commerce Toko Juara Kelas',
      en: 'Toko Juara Kelas E-Commerce Walkthrough'
    },
    meta: { id: 'Demo Produk & Suntingan · Juli 2025', en: 'Product Demo & Edit · Jul 2025' },
    description: {
      id: 'Demonstrasi alur etalase pelanggan, manajemen konten dashboard admin, hingga checkout otomatis via WhatsApp.',
      en: 'Guided walkthrough covering the public storefront, admin content dashboard, and automated WhatsApp ordering.'
    },
    url: 'https://www.youtube.com/watch?v=hFh_BcXQcdk',
    cta: { id: 'Putar di YouTube', en: 'Watch on YouTube' }
  }
];

// [Bagian 04C: KKN Arkanawasena 275] 2 film YouTube (Dokumenter & After Movie) + 3 kanal resmi KKN
export const KKN_PDD_SHOWCASE = {
  badge: {
    id: 'KOOR PDD · KETUA DIVISI PUBLIKASI, DESAIN & DOKUMENTASI',
    en: 'HEAD OF PDD · PUBLICATION, DESIGN & DOCUMENTATION COORDINATOR'
  },
  title: 'KKN Arkanawasena 275',
  description: {
    id: 'Menjabat sebagai Koordinator (Ketua) Divisi PDD KKN Arkanawasena 275. Memimpin arah identitas visual, menyunting sampul E-Book laporan KKN, menggarap film dokumenter dan after movie recap, serta mengelola kanal YouTube, Instagram, dan TikTok resmi tim.',
    en: 'Served as Coordinator (Head) of the PDD Division for KKN Arkanawasena 275. Led visual identity direction, edited the official KKN report e-book cover, directed and edited the documentary film and after movie recap, and ran the team YouTube, Instagram, and TikTok channels.'
  },
  productions: [
    {
      id: 'kkn-documentary',
      code: 'KKN-FILM 01',
      title: {
        id: 'Film Dokumenter KKN Arkanawasena 275',
        en: 'KKN Arkanawasena 275 Documentary Film'
      },
      meta: {
        id: 'Koor PDD · Sutradara Visual & Editor',
        en: 'Head of PDD · Visual Director & Editor'
      },
      description: {
        id: 'Film dokumenter penuh perjalanan pengabdian masyarakat KKN Arkanawasena 275, mulai dari narasi lapangan, wawancara warga, hingga penyuntingan audio-visual akhir.',
        en: 'Full documentary chronicling the KKN Arkanawasena 275 community service program from field storytelling and interviews to final audio-visual editing.'
      },
      youtubeId: 'Gi5nwa9oRcY',
      watchUrl: 'https://youtu.be/Gi5nwa9oRcY?si=DgqIOKQtLIrBwIwm'
    },
    {
      id: 'kkn-aftermovie',
      code: 'KKN-FILM 02',
      title: {
        id: 'After Movie & Recap KKN Arkanawasena 275',
        en: 'KKN Arkanawasena 275 After Movie & Recap'
      },
      meta: {
        id: 'Koor PDD · Videografi & Penyuntingan',
        en: 'Head of PDD · Videography & Editing'
      },
      description: {
        id: 'Rangkuman after movie ritmis yang menangkap seluruh momen program kerja, kebersamaan tim, dan kegiatan desa selama masa KKN 2026.',
        en: 'Rhythmic after movie recap capturing key community programs, team collaboration, and village moments across KKN 2026.'
      },
      youtubeId: 'dfuNkKOkmqA',
      watchUrl: 'https://youtu.be/dfuNkKOkmqA?si=ET0rssJHdSRNgQUo'
    }
  ] satisfies KknProductionItem[],
  channels: [
    {
      platform: 'YouTube',
      handle: '@kkn_Arkanawasena275',
      url: 'https://www.youtube.com/@kkn_Arkanawasena275',
      cta: { id: 'Buka YouTube KKN', en: 'Open KKN YouTube' }
    },
    {
      platform: 'Instagram',
      handle: '@kkn_arkanawasena275',
      url: 'https://www.instagram.com/kkn_arkanawasena275/',
      cta: { id: 'Buka Instagram KKN', en: 'Open KKN Instagram' }
    },
    {
      platform: 'TikTok',
      handle: '@kkn_arkanawasena275',
      url: 'https://www.tiktok.com/@kkn_arkanawasena275',
      cta: { id: 'Buka TikTok KKN', en: 'Open KKN TikTok' }
    }
  ]
};

// [Bagian 04: Pita Film Berjalan] Teks kategori editing yang bergerak di pita film
export const FILMSTRIP_ITEMS: BiText[] = [
  { id: 'AFTERMOVIE PRODUCTION', en: 'AFTERMOVIE PRODUCTION' },
  { id: 'SHORT-FORM RHYTHM CUTS', en: 'SHORT-FORM RHYTHM CUTS' },
  { id: 'AUTOMOTIVE VISUAL EDITS', en: 'AUTOMOTIVE VISUAL EDITS' },
  { id: 'EVENT VIDEOGRAPHY', en: 'EVENT VIDEOGRAPHY' },
  { id: 'PRODUCT WALKTHROUGHS', en: 'PRODUCT WALKTHROUGHS' },
  { id: 'COLOR & SOUND SYNC', en: 'COLOR & SOUND SYNC' }
];

// [Bagian 05: Pengalaman] Riwayat kerja & organisasi (Pusdatin, Juara Kelas, KKN, TPQ)
export const EXPERIENCES: ExperienceItem[] = [
  {
    period: { id: 'Okt 2026 - Sekarang', en: 'Oct 2026 - Present' },
    role: { id: 'QA Engineer & UI/UX Intern', en: 'QA Engineer & UI/UX Intern' },
    org: 'Pusdatin · Kementerian Agama Republik Indonesia',
    type: { id: 'Magang', en: 'Internship' },
    description: {
      id: 'Menjalani penugasan magang di Pusat Data dan Informasi (Pusdatin) Kementerian Agama RI, diawali dengan pengujian fungsional (QA) dan uji penetrasi keamanan (pentest) pada aplikasi web pra-rilis. Setelah evaluasi rampung, dipercaya merancang pembaruan UI/UX superapp layanan publik Pusaka Kemenag RI.',
      en: 'Assigned to the Center for Data and Information (Pusdatin) at the Ministry of Religious Affairs, beginning with functional QA testing and web penetration testing on pre-deployment applications before leading the UI/UX redesign of the Pusaka Kemenag public superapp.'
    }
  },
  {
    period: { id: '2022 - Sekarang', en: '2022 - Present' },
    role: { id: 'Owner & Operations Manager', en: 'Owner & Operations Manager' },
    org: 'Toko Seragam Juara Kelas',
    type: { id: 'Bisnis Ritel', en: 'Retail Operations' },
    description: {
      id: 'Mengelola operasional ritel harian secara online dan offline, pembukuan kas serta sistem EPOS, koordinasi pengadaan stok bulanan, supervisi tim berisi 4 karyawan, hingga produksi konten promosi merek.',
      en: 'Manage daily online and offline retail operations, cash-flow bookkeeping and EPOS records, monthly inventory procurement, supervision of four staff members, and brand promotional content.'
    },
    links: [{ label: '@juarakelasjk', url: 'https://www.tiktok.com/@juarakelasjk' }]
  },
  {
    period: { id: '2026', en: '2026' },
    role: {
      id: 'Koordinator (Ketua) Divisi PDD · Publikasi, Desain & Dokumentasi',
      en: 'Coordinator (Head) of PDD Division · Publication, Design & Documentation'
    },
    org: 'KKN Arkanawasena 275',
    type: { id: 'Ketua Divisi / Koor PDD', en: 'Division Head / PDD Lead' },
    description: {
      id: 'Memimpin Divisi PDD (Publikasi, Desain & Dokumentasi) sebagai Koordinator/Ketua. Merancang sampul E-Book laporan KKN, menggarap film dokumenter dan after movie recap, mengoordinasikan dokumentasi lapangan, serta mengelola kanal YouTube, Instagram, dan TikTok resmi KKN Arkanawasena 275.',
      en: 'Led the PDD (Publication, Design & Documentation) Division as Division Coordinator/Head. Designed the official KKN report e-book cover, directed and edited the documentary film and after movie recap, coordinated field documentation, and managed the official YouTube, Instagram, and TikTok channels.'
    },
    links: [
      { label: 'Film Dokumenter', url: 'https://youtu.be/Gi5nwa9oRcY?si=DgqIOKQtLIrBwIwm' },
      { label: 'After Movie', url: 'https://youtu.be/dfuNkKOkmqA?si=ET0rssJHdSRNgQUo' },
      { label: 'YouTube', url: 'https://www.youtube.com/@kkn_Arkanawasena275' },
      { label: 'Instagram', url: 'https://www.instagram.com/kkn_arkanawasena275/' },
      { label: 'TikTok', url: 'https://www.tiktok.com/@kkn_arkanawasena275' }
    ]
  },
  {
    period: { id: '20 Okt 2023', en: 'Oct 20, 2023' },
    role: { id: 'Relawan Dokumentasi & Editor Video', en: 'Documentation Volunteer & Video Editor' },
    org: 'Bakti Sosial TPQ Al-Mujahidin',
    type: { id: 'Relawan', en: 'Volunteer' },
    description: {
      id: 'Bertanggung jawab atas pengambilan gambar video selama kegiatan pengabdian bertema "Smart and Careful Through Computers" serta menyunting aftermovie resmi kegiatan.',
      en: 'Captured on-location video footage for the "Smart and Careful Through Computers" outreach session and edited the official event aftermovie.'
    },
    links: [{ label: 'YouTube Aftermovie', url: 'https://www.youtube.com/watch?v=gYmdzcidHCg' }]
  }
];

// [Bagian 05: Pendidikan] Riwayat kuliah di UIN Syarif Hidayatullah Jakarta
export const EDUCATION = [
  {
    period: '2023 - 2027',
    institution: 'UIN Syarif Hidayatullah Jakarta',
    degree: {
      id: 'S1 Teknik Informatika · Fakultas Sains dan Teknologi',
      en: 'B.Sc. in Informatics · Faculty of Science and Technology'
    },
    detail: {
      id: 'Tahun ke-3 · IPK 3.66 / 4.00 · Mata kuliah relevan: UI/UX Design, Cybersecurity Fundamentals, Computer Networking, Data Science.',
      en: '3rd Year · GPA 3.66 / 4.00 · Relevant coursework: UI/UX Design, Cybersecurity Fundamentals, Computer Networking, Data Science.'
    }
  },
  {
    period: '2020 - 2023',
    institution: 'SMA Yadika 5',
    degree: { id: 'Jurusan IPA', en: 'Science Major' },
    detail: {
      id: 'Pendidikan menengah atas jurusan Ilmu Pengetahuan Alam.',
      en: 'High school diploma in natural sciences.'
    }
  }
];

// [Bagian 05: Matriks Keahlian] 4 kelompok skill & tools yang ditampilkan di kanan
export const SKILL_GROUPS = [
  {
    title: { id: 'Desain UI/UX & Grafis', en: 'UI/UX & Graphic Craft' },
    items: [
      'UI/UX Design',
      'Design Systems',
      'Adobe Photoshop',
      'Canva',
      'CapCut',
      'Automotive Posters',
      'Photography & Videography',
      'Aftermovie Editing'
    ]
  },
  {
    title: { id: 'Rekayasa Web & Full-Stack', en: 'Web & Full-Stack Engineering' },
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'Java',
      'C++',
      'Astro',
      'Next.js',
      'React',
      'Tailwind CSS',
      'FastAPI',
      'Node.js',
      'Prisma',
      'PostgreSQL',
      'MySQL'
    ]
  },
  {
    title: { id: 'QA, Jaringan & Keamanan', en: 'QA, Networking & Security' },
    items: [
      'Functional QA Testing',
      'Web Pentesting',
      'Routing & Switching',
      'VLAN / DHCP / NAT',
      'Subnetting',
      'Network Security',
      'Cisco Packet Tracer'
    ]
  },
  {
    title: { id: 'Sistem & Alat Kerja', en: 'Systems & Tooling' },
    items: [
      'Red Hat Enterprise Linux',
      'Kali Linux',
      'Ubuntu',
      'macOS',
      'Git & GitHub',
      'Vercel',
      'Cloudinary',
      'Clerk',
      'FFmpeg'
    ]
  }
];

// [Bagian 05: Sertifikasi Credly] 6 sertifikat resmi Cisco & Red Hat
export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Red Hat System Administration II (RH134) Ver. 9.3',
    issuer: 'Red Hat Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/96be08d0-c510-41ec-b4d9-6cf856e5e89e/linked_in_profile'
  },
  {
    title: 'Red Hat System Administration I (RH124) Ver. 9.3',
    issuer: 'Red Hat Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/7fb87fa3-1a63-45e4-b79a-9fac17b25216/linked_in_profile'
  },
  {
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/c43ac56a-3a5c-4a20-b90a-a5d1497a0c41/linked_in_profile'
  },
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/08421fac-bee4-4beb-ad8c-b688d006fe8f/linked_in_profile'
  },
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    url: 'https://www.credly.com/badges/759c112e-fbc5-473d-b964-6e87b6e83426/linked_in_profile'
  },
  {
    title: 'Networking Academy Learn-A-Thon 2025: Learner Achievement Award',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/87e8396b-b35e-4518-b7c6-fb9831dd0658/linked_in_profile'
  }
];

// [Bagian 06: Kontak & Medsos] Daftar tautan kanal terverifikasi (LinkedIn, GitHub, Telegram, IG, YT, TikTok)
export const SOCIAL_LINKS = [
  { name: 'Telegram', handle: '@Azurogz', url: 'https://t.me/Azurogz' },
  { name: 'LinkedIn', handle: 'in/lintasatlantikmannawang', url: 'https://www.linkedin.com/in/lintasatlantikmannawang/' },
  { name: 'GitHub', handle: '@Atlantikmnwg', url: 'https://github.com/Atlantikmnwg' },
  { name: 'Instagram', handle: '@atlantik.mnwg', url: 'https://www.instagram.com/atlantik.mnwg/' },
  { name: 'YouTube', handle: '@Atlantikmnwg', url: 'https://www.youtube.com/@Atlantikmnwg' },
  { name: 'TikTok', handle: '@azurogz', url: 'https://www.tiktok.com/@azurogz' }
];
