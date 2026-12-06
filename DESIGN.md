# DESIGN.md - Web Portfolio Atlantik

## Design Read
Reading this as: personal multidisciplinary design & engineering portfolio for hiring managers, studios, and collaborators, in a Refined Brutalist + Kinetic Poster Editorial language, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Visual Identity & Rationale (R-31)
1. **Why Refined Brutalist + Kinetic Poster**: Matches Atlantik's dual craft in automotive graphic poster design (Photoshop spreads), automotive cinematography, and structured software/QA engineering.
2. **Why Deep Charcoal Default + Warm Archival Paper Toggle (R-21)**: Dark asphalt charcoal (`#0E0E0C`) frames high-saturation motorsport posters and local video reels like print proofs on a darkroom table; Warm Archival Paper (`#F3EFE6`) delivers a full exhibition catalog light mode with equal WCAG AA/AAA fidelity.
3. **Why Motorsport Vermilion Accent (`#FF5A26` dark / `#B82E00` light, R-29)**: Single deliberate accent inspired by motorsport caliper gauges and print registration marks; restrained to active focus states, caliper needle, and key calls to action.
4. **Why Custom Dual-Theme Calligraphic `Lan` Logo (`lan-dark.webp` / `lan-light.webp`)**: User-supplied blackletter signature wordmark extracted with clean alpha transparency to match `--text-primary` in both dark (`17.0:1`) and light (`16.34:1`) modes without rectangular box seams across the header, mobile drawer, Hero card, footer, and dual-scheme favicons.
5. **Why Self-Hosted Typography Trio (R-06, R-40)**:
   - `Big Shoulders Display`: condensed industrial poster grotesque enabling monumental asymmetric scale without horizontal overflow on mobile.
   - `Instrument Serif` (italic): editorial contrast accent on select display words to avoid sterile tech uniformity.
   - `Plus Jakarta Sans`: high-legibility humanist sans tuned for bilingual Indonesian and English case-study prose.
   - `IBM Plex Mono`: reserved strictly for functional vernier coordinates, Jakarta WIB live clock, index numbers (`01`..`06`), and verification dates (never large headings).
6. **Why Sharp Radius Hierarchy (R-11)**: `0px` on poster frames, video monitors, and structural ledger cells; `2px` on interactive buttons/inputs; `4px` on modal dialogs and the Vernier readout capsule.
7. **Why Hybrid Vernier Coordinate Rail Scrollbar + Smooth Click Glide + 3-State Datum Lines + Mobile 6-Section Strip**: Replaces generic scrollbars on viewports `>= 768px` with a calibrated vertical millimeter/percentage ruler, clickable section detents (`01`..`06`) paired with straight horizontal datum lines under each index number, and three scroll-proximity states (`idle`, `approaching` pre-highlight before reaching a section, and full vermilion `active` highlight on arrival), synced with Lenis on GSAP's ticker (`lerp: 0.085`). Clicking any empty track coordinate smoothly glides (`0.68s` quartic-out) while dragging `> 5px` scrubs 1:1. On mobile (`< 768px`), a sticky 6-section horizontal Vernier strip displays all sections (`01`..`06`) with matching underline datum rules and 3-state highlighting.
8. **Why Brutalist Vernier Preloader Crossfade & Longer Reversible GSAP + SplitText Entrance Cadence (R-19, MOTION 3)**:
   - A dual-theme Vernier Calibration Preloader (`Preloader.astro`) frames the custom `Lan` logo with a 21-tick ruler gauge (`000%` to `100%` over `2.5s`) and dissolves via a layered crossfade (`0.55s` inner card + `0.9s` backdrop fade) overlapping directly with the pre-staged Hero and header reveal (`atlantik:preloader-exit`) so there is zero static flash or abrupt snap, backed by a fast-fade `SKIP` control, `Escape` shortcut, `prefers-reduced-motion` instant bypass, and CSS failsafe (`5.8s`).
   - `GSAP` + `ScrollTrigger` + `SplitText` (`mask: 'words'`, `duration: 1.25s - 1.35s`, `stagger: 0.038`, `start: 'top 86%'`) run at a deliberate editorial cadence across headings, structural blocks, and card groups, automatically reversing/resetting on scroll-up (`onLeaveBack`) so scrolling down replays each entrance cleanly, while card hover lifts via independent CSS `--hover-lift` without clashing with GSAP transforms.
   - Mobile/tablet burger navigation (`Header.astro` + `interactions.ts`) pairs a 3-bar kinetic burger icon with a right-anchored architectural slide-and-staggered-fade drawer (`xPercent: 102 -> 0`, `expo.out`, backdrop scrim fade, staggered `01`..`06` reveal) and a responsive `matchMedia` slide+fade morph whenever the horizontal desktop navbar transitions into the `< 1024px` burger trigger.
9. **Why Functional `@lucide/astro` (shadcn) Icons Only (R-04)**: Zero-JS build-time SVG icons (`Play`, `Pause`, `Volume2`, `VolumeX`, `ChevronLeft`, `ChevronRight`, `ExternalLink`, `Copy`, `Search`, `FileText`, `Sun`, `Moon`, `Menu`, `X`, `ArrowUp`) are used strictly on media transport, external links, theme toggle, search, and copy controls where an icon accelerates recognition; no decorative AI sparkle/orb icons are used.
10. **Why Varied Section Rhythm & Compact Mobile/Tablet Portrait Reflow (RHYTHM 3, R-05, R-03)**:
    - `[01]` Hero: Asymmetric 8/4 broadsheet on desktop; compact Kinetic Stage + 2-column portrait/bio magazine card on mobile/tablet portrait; full `01`..`06` top navbar links including `01 BERANDA`.
    - `[02]` Works: Filterable 2-tier editorial hierarchy (alternating 7/5 & 5/7 flagship case spreads + compact 2-col dossiers featuring real `epub-arab-to-video` UI preview & dual-app `Toko Juara Kelas` Storefront/Admin UI preview).
    - `[03]` Posters & Photo Edits: Mounted non-scrollable 5-column panoramic Lambo strip (`gap: 0`, zero vertical wheel trapping), paired flush Front/Back diptychs, 2-up mobile / 4-up desktop single poster wall, Series E A4 KKN E-Book Cover spread, and pinned non-wrapping top-right Lightbox controls across all 15 plates.
    - `[04]` Motion & Koor PDD KKN: Full-bleed filmstrip marquee, **21-clip Local Automotive Screening Deck** with 2 game filters (`GTA 5 (FiveM)` & `Assetto Corsa`), 1 main monitor + 4 larger height-matched live loop monitors (`Even If It Hurts`, `Kiss The Ground`, `Timeless`, `Porsche Engineers`) in a 2x2 wall, mobile-collapsible 21-clip archive, personal YouTube & TikTok channels, and **KKN Arkanawasena 275 (Koor PDD / Ketua Divisi PDD)** showcase with 2 muted-autoplay YouTube embeds and 3 official channels.
    - `[05]` Experience & Credentials: 6/6 archival ledger highlighting **Pusdatin Kementerian Agama RI** internship, Toko Seragam Juara Kelas, **Koordinator (Ketua) Divisi PDD KKN Arkanawasena 275**, TPQ Al-Mujahidin, UIN Jakarta, 2-up mobile skill matrix, and compact single-row Credly verification entries.
    - `[06]` Contact & Colophon: Poster-scale callout, one-click copy email, 2-up mobile verified links, and high-visibility vermilion stamp **Back to Top [01]** button in the bottom-right footer.

## Verified WCAG AA/AAA Color Tokens (R-25)
| Token | Dark (`#0E0E0C` / `#171714`) | Light (`#F3EFE6` / `#EAE4D7`) | Purpose |
|---|---|---|---|
| `--bg-canvas` | `#0E0E0C` | `#F3EFE6` | Page ground |
| `--bg-surface` | `#171714` | `#EAE4D7` | Raised structural surface |
| `--bg-elevated` | `#201F1B` | `#FAF7F2` | Dialogs, active plates |
| `--text-primary` | `#F4F0E8` (17.00:1) | `#121210` (16.34:1) | Headlines & primary copy |
| `--text-secondary` | `#B8B2A6` (9.16:1) | `#3D3A34` (9.87:1) | Body prose & descriptions |
| `--text-muted` | `#948E82` (5.94:1) | `#59554D` (6.46:1) | Technical metadata & captions |
| `--accent` | `#FF5A26` (6.20:1) | `#B82E00` (5.34:1) | Active needle, focus, CTA |
| `--on-accent` | `#0E0E0C` (6.20:1) | `#FAF7F2` (5.73:1) | Text on solid accent fills |
| `--border-hairline` | `#2E2C27` | `#CFC8BA` | Non-interactive registration lines |
| `--border-interactive` | `#736E63` (>=3.4:1) | `#6E695E` (>=4.3:1) | Control borders (WCAG 1.4.11) |
