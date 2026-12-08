// [Kontrol Interaksi Web] Mengatur seluruh tombol, filter, modal, video, & menu halaman
import gsap from 'gsap';
import type { CarVideoItem, PosterPlate } from '../data/portfolio';
import { getActiveLang } from './i18n-theme';
import { setScrollLocked, smoothScrollTo } from './smooth-scroll';

export function initInteractions(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // 1. [Header Seluler] Laci menu geser-dan-fade saat tombol MENU diklik di HP/tablet
  const menuTrigger = document.getElementById('mobile-menu-trigger') as HTMLButtonElement | null;
  const menuSheet = document.getElementById('mobile-nav-sheet');
  const menuBackdrop = document.getElementById('mobile-nav-backdrop');
  const menuClose = document.getElementById('mobile-menu-close') as HTMLButtonElement | null;
  const sheetHeader = menuSheet?.querySelector<HTMLElement>('[data-mobile-sheet-header]') ?? null;
  const sheetFooter = menuSheet?.querySelector<HTMLElement>('[data-mobile-sheet-footer]') ?? null;
  const mobileLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]'));

  let menuOpen = false;
  let menuTl: gsap.core.Timeline | null = null;

  function setMenuOpen(open: boolean, opts?: { immediate?: boolean; restoreFocus?: boolean }): void {
    if (!menuTrigger || !menuSheet) return;
    const immediate = Boolean(opts?.immediate) || prefersReduced.matches;
    if (menuOpen === open && !opts?.immediate) return;

    menuOpen = open;
    menuTrigger.setAttribute('aria-expanded', String(open));
    menuTl?.kill();
    menuTl = null;

    const animTargets = [menuBackdrop, menuSheet, sheetHeader, ...mobileLinks, sheetFooter].filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (immediate) {
      menuSheet.hidden = !open;
      if (menuBackdrop) menuBackdrop.hidden = !open;
      gsap.set(animTargets, { clearProps: 'transform,opacity,visibility' });
      document.body.style.overflow = open ? 'hidden' : '';
      setScrollLocked(open);
      if (open) {
        menuClose?.focus();
      } else if (opts?.restoreFocus !== false) {
        menuTrigger.focus();
      }
      return;
    }

    if (open) {
      if (menuBackdrop) menuBackdrop.hidden = false;
      menuSheet.hidden = false;
      document.body.style.overflow = 'hidden';
      setScrollLocked(true);

      menuTl = gsap.timeline({
        onComplete: () => {
          menuClose?.focus();
        }
      });

      if (menuBackdrop) {
        menuTl.fromTo(
          menuBackdrop,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.36, ease: 'power2.out' },
          0
        );
      }

      menuTl.fromTo(
        menuSheet,
        { xPercent: 102, autoAlpha: 1 },
        { xPercent: 0, autoAlpha: 1, duration: 0.54, ease: 'expo.out' },
        0
      );

      if (sheetHeader) {
        menuTl.fromTo(
          sheetHeader,
          { x: 22, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.38, ease: 'power3.out' },
          0.12
        );
      }

      if (mobileLinks.length > 0) {
        menuTl.fromTo(
          mobileLinks,
          { x: 32, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.46, stagger: 0.045, ease: 'power3.out' },
          0.15
        );
      }

      if (sheetFooter) {
        menuTl.fromTo(
          sheetFooter,
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.38, ease: 'power3.out' },
          0.3
        );
      }
    } else {
      document.body.style.overflow = '';
      setScrollLocked(false);

      const innerTargets = [sheetHeader, ...mobileLinks, sheetFooter].filter(
        (el): el is HTMLElement => Boolean(el)
      );

      menuTl = gsap.timeline({
        onComplete: () => {
          menuSheet.hidden = true;
          if (menuBackdrop) menuBackdrop.hidden = true;
          gsap.set(animTargets, { clearProps: 'transform,opacity,visibility' });
          if (opts?.restoreFocus !== false) {
            menuTrigger.focus();
          }
        }
      });

      if (innerTargets.length > 0) {
        menuTl.to(
          innerTargets,
          {
            x: 18,
            autoAlpha: 0,
            duration: 0.2,
            stagger: 0.015,
            ease: 'power2.in'
          },
          0
        );
      }

      menuTl.to(
        menuSheet,
        {
          xPercent: 102,
          duration: 0.42,
          ease: 'expo.inOut'
        },
        0.04
      );

      if (menuBackdrop) {
        menuTl.to(
          menuBackdrop,
          {
            autoAlpha: 0,
            duration: 0.34,
            ease: 'power2.inOut'
          },
          0.06
        );
      }
    }
  }

  menuTrigger?.addEventListener('click', () => setMenuOpen(!menuOpen));
  menuClose?.addEventListener('click', () => setMenuOpen(false));
  menuBackdrop?.addEventListener('click', () => setMenuOpen(false));

  mobileLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        const target = document.querySelector<HTMLElement>(href);
        if (target) {
          e.preventDefault();
          setMenuOpen(false, { restoreFocus: false });
          smoothScrollTo(target, {
            immediate: prefersReduced.matches,
            offset: href === '#top' ? 0 : -118,
            duration: 0.85
          });
          return;
        }
      }
      setMenuOpen(false, { restoreFocus: false });
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      e.preventDefault();
      setMenuOpen(false);
    }
  });

  // Smooth breakpoint morph when horizontal navbar switches to burger trigger (< 1024px) and back
  const burgerBreakpoint = window.matchMedia('(max-width: 1023px)');
  burgerBreakpoint.addEventListener('change', (e) => {
    if (prefersReduced.matches) {
      if (!e.matches && menuOpen) {
        setMenuOpen(false, { immediate: true, restoreFocus: false });
      }
      return;
    }

    if (e.matches) {
      if (menuTrigger) {
        gsap.fromTo(
          menuTrigger,
          { x: 16, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.42,
            ease: 'expo.out',
            clearProps: 'transform,opacity,visibility'
          }
        );
      }
    } else {
      if (menuOpen) {
        setMenuOpen(false, { immediate: true, restoreFocus: false });
      }
      const desktopNavLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-header-nav]'));
      if (desktopNavLinks.length > 0) {
        gsap.fromTo(
          desktopNavLinks,
          { y: -10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.42,
            stagger: 0.035,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility'
          }
        );
      }
    }
  });

  // 2. [Bagian 02: Karya Digital] Filter kategori proyek & kotak pencarian teknologi
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-work-filter]'));
  const searchInput = document.getElementById('work-search') as HTMLInputElement | null;
  const countEl = document.getElementById('work-count');
  const emptyStateEl = document.getElementById('work-empty-state');
  const resetFilterBtn = document.getElementById('work-reset-btn');
  const projectCards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));

  let activeCategory = 'all';

  function applyWorkFilter(): void {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const cats = (card.dataset.categories || '').split(',');
      const hay = card.dataset.search || '';
      const catMatch = activeCategory === 'all' || cats.includes(activeCategory);
      const queryMatch = query === '' || hay.includes(query);
      const show = catMatch && queryMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = `${visibleCount} / ${projectCards.length}`;
    }
    if (emptyStateEl) {
      emptyStateEl.hidden = visibleCount > 0;
    }
    window.dispatchEvent(new CustomEvent('atlantik:layoutchange'));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.workFilter || 'all';
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyWorkFilter();
    });
  });

  searchInput?.addEventListener('input', applyWorkFilter);

  resetFilterBtn?.addEventListener('click', () => {
    activeCategory = 'all';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.workFilter === 'all')));
    applyWorkFilter();
    searchInput?.focus();
  });

  // 3. [Bagian 02: Karya Digital] Popup Catatan Kasus (Pusaka Kemenag & Neraca Aljabar)
  let lastDialogTrigger: HTMLElement | null = null;

  document.querySelectorAll<HTMLButtonElement>('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const caseId = btn.dataset.openCase;
      const dialog = caseId ? (document.getElementById(`case-dialog-${caseId}`) as HTMLDialogElement | null) : null;
      if (!dialog) return;
      lastDialogTrigger = btn;
      setScrollLocked(true);
      dialog.showModal();
    });
  });

  document.querySelectorAll<HTMLDialogElement>('dialog.editorial-dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      setScrollLocked(false);
      lastDialogTrigger?.focus();
    });
    dialog.querySelectorAll<HTMLButtonElement>('[data-close-dialog]').forEach((closeBtn) => {
      closeBtn.addEventListener('click', () => dialog.close());
    });
  });

  // 4. [Bagian 03: Poster & Edit Foto] Lightbox popup gambar penuh (15 plate + Prev/Next)
  const lightbox = document.getElementById('poster-lightbox') as HTMLDialogElement | null;
  const platesScript = document.getElementById('poster-plates-data');
  const lbImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const lbTitle = document.getElementById('lightbox-title');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbLoading = document.getElementById('lightbox-loading');
  const lbError = document.getElementById('lightbox-error');
  const lbRetry = document.getElementById('lightbox-retry');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  const plates: PosterPlate[] = platesScript?.textContent ? JSON.parse(platesScript.textContent) : [];
  let currentPlateIdx = 0;

  function renderLightboxPlate(idx: number): void {
    if (!lbImg || plates.length === 0) return;
    currentPlateIdx = ((idx % plates.length) + plates.length) % plates.length;
    const plate = plates[currentPlateIdx];
    const lang = getActiveLang();

    if (lbTitle) lbTitle.textContent = `${plate.title} · ${plate.label[lang]}`;
    if (lbCounter) {
      lbCounter.textContent = `${String(currentPlateIdx + 1).padStart(2, '0')} / ${String(plates.length).padStart(2, '0')}`;
    }

    if (lbError) lbError.hidden = true;
    if (lbLoading) lbLoading.hidden = false;
    lbImg.hidden = false;
    lbImg.width = plate.width;
    lbImg.height = plate.height;
    lbImg.alt = plate.alt[lang];
    lbImg.src = plate.src;

    if (lbImg.complete && lbImg.naturalWidth > 0 && lbLoading) {
      lbLoading.hidden = true;
    }
  }

  lbImg?.addEventListener('load', () => {
    if (lbLoading) lbLoading.hidden = true;
    if (lbError) lbError.hidden = true;
    lbImg.hidden = false;
  });

  lbImg?.addEventListener('error', () => {
    if (lbLoading) lbLoading.hidden = true;
    if (lbError) lbError.hidden = false;
    lbImg.hidden = true;
  });

  lbRetry?.addEventListener('click', () => renderLightboxPlate(currentPlateIdx));
  lbPrev?.addEventListener('click', () => renderLightboxPlate(currentPlateIdx - 1));
  lbNext?.addEventListener('click', () => renderLightboxPlate(currentPlateIdx + 1));

  document.querySelectorAll<HTMLButtonElement>('[data-open-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox) return;
      const idx = Number(btn.dataset.openLightbox ?? 0);
      lastDialogTrigger = btn;
      renderLightboxPlate(idx);
      setScrollLocked(true);
      lightbox.showModal();
    });
  });

  lightbox?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      renderLightboxPlate(currentPlateIdx - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      renderLightboxPlate(currentPlateIdx + 1);
    }
  });

  window.addEventListener('atlantik:langchange', () => {
    if (lightbox?.open) {
      renderLightboxPlate(currentPlateIdx);
    }
  });

  // 5. [Bagian 04: Pita Film] Tombol JEDA REEL untuk menghentikan/menjalankan pita teks
  const filmstripViewport = document.getElementById('filmstrip-viewport');
  const filmstripBtn = document.getElementById('filmstrip-pause-btn') as HTMLButtonElement | null;
  const filmstripLabel = filmstripBtn?.querySelector<HTMLElement>('[data-filmstrip-btn-label]');
  let filmstripPaused = prefersReduced.matches;

  function syncFilmstrip(): void {
    if (!filmstripViewport || !filmstripBtn) return;
    filmstripViewport.dataset.paused = String(filmstripPaused);
    filmstripBtn.setAttribute('aria-pressed', String(filmstripPaused));
    if (filmstripLabel) {
      const lang = getActiveLang();
      if (lang === 'en') {
        filmstripLabel.textContent = filmstripPaused ? 'PLAY REEL' : 'PAUSE REEL';
      } else {
        filmstripLabel.textContent = filmstripPaused ? 'PUTAR REEL' : 'JEDA REEL';
      }
    }
  }

  filmstripBtn?.addEventListener('click', () => {
    filmstripPaused = !filmstripPaused;
    syncFilmstrip();
  });
  window.addEventListener('atlantik:langchange', syncFilmstrip);
  syncFilmstrip();

  // 6. [Bagian 04A: Ruang Putar Otomotif] Kontrol 21 video, 4 live loop, & filter game
  const carStage = document.getElementById('car-reel-stage');
  const carDataEl = document.getElementById('car-videos-data');
  const mainVideo = document.getElementById('car-reel-main-video') as HTMLVideoElement | null;
  const miniVideos = Array.from(document.querySelectorAll<HTMLVideoElement>('.car-reel-mini-video'));
  const carTitleEl = document.getElementById('car-reel-title');
  const carMetaEl = document.getElementById('car-reel-meta');
  const carCounterEl = document.getElementById('car-reel-counter');
  const carPlayBtn = document.getElementById('car-reel-play-btn') as HTMLButtonElement | null;
  const carMuteBtn = document.getElementById('car-reel-mute-btn') as HTMLButtonElement | null;
  const carPrevBtn = document.getElementById('car-reel-prev-btn');
  const carNextBtn = document.getElementById('car-reel-next-btn');
  const carThumbBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-select-car-video]'));
  const carStageBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-select-car-video-stage]'));
  const carCatBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-car-cat]'));
  const carFilterCountEl = document.getElementById('car-reel-filter-count');
  const carGridEl = document.getElementById('car-reel-grid');
  const carExpandBtn = document.getElementById('car-reel-expand-btn') as HTMLButtonElement | null;
  const carExpandLabel = carExpandBtn?.querySelector<HTMLElement>('[data-car-expand-label]');
  let carMobileExpanded = false;

  const carVideos: CarVideoItem[] = carDataEl?.textContent ? JSON.parse(carDataEl.textContent) : [];
  let currentCarIdx = 0;
  let carUserPaused = prefersReduced.matches;
  let carStageVisible = false;

  function syncCarControls(): void {
    const lang = getActiveLang();
    if (carPlayBtn) {
      carPlayBtn.setAttribute('aria-pressed', String(carUserPaused));
      const lbl = carPlayBtn.querySelector<HTMLElement>('[data-car-play-label]');
      const iconPause = carPlayBtn.querySelector<SVGElement>('[data-icon-pause]');
      const iconPlay = carPlayBtn.querySelector<SVGElement>('[data-icon-play]');
      if (lbl) {
        lbl.textContent = lang === 'en' ? (carUserPaused ? 'Play' : 'Pause') : carUserPaused ? 'Putar' : 'Jeda';
      }
      iconPause?.classList.toggle('hidden', carUserPaused);
      iconPlay?.classList.toggle('hidden', !carUserPaused);
    }

    if (carMuteBtn && mainVideo) {
      const isMuted = mainVideo.muted;
      carMuteBtn.setAttribute('aria-pressed', String(isMuted));
      const lbl = carMuteBtn.querySelector<HTMLElement>('[data-car-mute-label]');
      const iconMuted = carMuteBtn.querySelector<SVGElement>('[data-icon-muted]');
      const iconUnmuted = carMuteBtn.querySelector<SVGElement>('[data-icon-unmuted]');
      if (lbl) {
        lbl.textContent =
          lang === 'en' ? (isMuted ? 'Unmute' : 'Mute') : isMuted ? 'Suara' : 'Bisukan';
      }
      iconMuted?.classList.toggle('hidden', !isMuted);
      iconUnmuted?.classList.toggle('hidden', isMuted);
    }
  }

  function selectCarVideo(idx: number, autoplayNow = true): void {
    if (!mainVideo || carVideos.length === 0) return;
    currentCarIdx = ((idx % carVideos.length) + carVideos.length) % carVideos.length;
    const item = carVideos[currentCarIdx];
    const lang = getActiveLang();

    if (mainVideo.getAttribute('src') !== item.src) {
      mainVideo.src = item.src;
      mainVideo.poster = item.poster;
      mainVideo.width = item.width;
      mainVideo.height = item.height;
      mainVideo.load();
    }

    if (carTitleEl) carTitleEl.textContent = item.title;
    if (carMetaEl) {
      carMetaEl.textContent = `${item.code} · ${item.categoryLabel[lang]} · ${item.durationLabel}`;
    }
    if (carCounterEl) {
      carCounterEl.textContent = `${String(currentCarIdx + 1).padStart(2, '0')} / ${String(carVideos.length).padStart(2, '0')}`;
    }

    carThumbBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.selectCarVideo === item.id));
    });

    if (autoplayNow && !carUserPaused) {
      mainVideo.play().catch(() => {});
    }
    syncCarControls();
  }

  if (mainVideo && carStage && carVideos.length > 0) {
    mainVideo.defaultMuted = true;
    mainVideo.muted = true;
    miniVideos.forEach((v) => {
      v.defaultMuted = true;
      v.muted = true;
    });

    const stageObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        carStageVisible = Boolean(entry?.isIntersecting);
        if (carStageVisible && !carUserPaused) {
          mainVideo.play().catch(() => {});
          miniVideos.forEach((v) => v.play().catch(() => {}));
        } else {
          mainVideo.pause();
          miniVideos.forEach((v) => v.pause());
        }
      },
      { threshold: 0.12, rootMargin: '180px 0px' }
    );
    stageObserver.observe(carStage);

    carPlayBtn?.addEventListener('click', () => {
      carUserPaused = !carUserPaused;
      if (carUserPaused) {
        mainVideo.pause();
        miniVideos.forEach((v) => v.pause());
      } else {
        mainVideo.play().catch(() => {});
        miniVideos.forEach((v) => v.play().catch(() => {}));
      }
      syncCarControls();
    });

    carMuteBtn?.addEventListener('click', () => {
      mainVideo.muted = !mainVideo.muted;
      if (!mainVideo.muted && mainVideo.paused) {
        carUserPaused = false;
        mainVideo.play().catch(() => {});
      }
      syncCarControls();
    });

    carPrevBtn?.addEventListener('click', () => selectCarVideo(currentCarIdx - 1, true));
    carNextBtn?.addEventListener('click', () => selectCarVideo(currentCarIdx + 1, true));

    const bindSelectById = (id: string | undefined) => {
      if (!id) return;
      const foundIdx = carVideos.findIndex((v) => v.id === id);
      if (foundIdx >= 0) {
        carUserPaused = false;
        selectCarVideo(foundIdx, true);
      }
    };

    carThumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => bindSelectById(btn.dataset.selectCarVideo));
    });
    carStageBtns.forEach((btn) => {
      btn.addEventListener('click', () => bindSelectById(btn.dataset.selectCarVideoStage));
    });

    const syncExpandBtn = () => {
      if (!carGridEl || !carExpandBtn) return;
      carGridEl.dataset.mobileExpanded = String(carMobileExpanded);
      carExpandBtn.setAttribute('aria-expanded', String(carMobileExpanded));
      if (carExpandLabel) {
        const lang = getActiveLang();
        if (lang === 'en') {
          carExpandLabel.textContent = carMobileExpanded ? 'Collapse Clip List (6)' : 'Show All Selected Clips (21)';
        } else {
          carExpandLabel.textContent = carMobileExpanded ? 'Ringkas Daftar (6)' : 'Tampilkan Semua Klip Pilihan (21)';
        }
      }
    };

    carExpandBtn?.addEventListener('click', () => {
      carMobileExpanded = !carMobileExpanded;
      syncExpandBtn();
      window.dispatchEvent(new CustomEvent('atlantik:layoutchange'));
    });

    carCatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.carCat || 'all';
        carCatBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        let shown = 0;
        carThumbBtns.forEach((card) => {
          const match = cat === 'all' || card.dataset.carCategory === cat;
          card.hidden = !match;
          if (match) shown += 1;
        });
        if (carFilterCountEl) {
          carFilterCountEl.textContent = `${shown} / ${carThumbBtns.length}`;
        }
        if (cat !== 'all') {
          carMobileExpanded = true;
        } else {
          carMobileExpanded = false;
        }
        syncExpandBtn();
        window.dispatchEvent(new CustomEvent('atlantik:layoutchange'));
      });
    });

    window.addEventListener('atlantik:langchange', () => {
      selectCarVideo(currentCarIdx, false);
      syncExpandBtn();
    });
    syncExpandBtn();
    syncCarControls();
  }

  // 7. [Bagian 04C: KKN Arkanawasena 275] Embed 2 film YouTube muted-autoplay + tombol stop/putar
  const kknShowcase = document.getElementById('kkn-pdd-showcase');
  const ytIframes = Array.from(document.querySelectorAll<HTMLIFrameElement>('iframe[data-yt-embed-id]'));
  const ytToggleBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-yt-toggle]'));

  function buildYoutubeEmbedUrl(videoId: string, autoplay: boolean): string {
    const autoFlag = autoplay && !prefersReduced.matches ? '1' : '0';
    return `https://www.youtube.com/embed/${videoId}?autoplay=${autoFlag}&mute=1&loop=1&playlist=${videoId}&playsinline=1&rel=0&modestbranding=1`;
  }

  function hydrateYoutubeIframe(iframe: HTMLIFrameElement, autoplay: boolean): void {
    const id = iframe.dataset.ytEmbedId;
    if (!id) return;
    const card = iframe.closest<HTMLElement>('[data-yt-card]');
    const loadingEl = card?.querySelector<HTMLElement>('[data-yt-loading]');
    if (loadingEl) loadingEl.hidden = false;
    iframe.src = buildYoutubeEmbedUrl(id, autoplay);
    iframe.dataset.ytActive = 'true';
  }

  ytIframes.forEach((iframe) => {
    iframe.addEventListener('load', () => {
      const card = iframe.closest<HTMLElement>('[data-yt-card]');
      const loadingEl = card?.querySelector<HTMLElement>('[data-yt-loading]');
      if (loadingEl && iframe.getAttribute('src')) {
        loadingEl.hidden = true;
      }
    });
  });

  if (kknShowcase && ytIframes.length > 0) {
    let hydratedOnce = false;
    const ytObserver = new IntersectionObserver(
      (entries) => {
        if (hydratedOnce || !entries[0]?.isIntersecting) return;
        hydratedOnce = true;
        ytIframes.forEach((iframe) => hydrateYoutubeIframe(iframe, true));
        ytObserver.disconnect();
      },
      { rootMargin: '350px 0px' }
    );
    ytObserver.observe(kknShowcase);
  }

  function syncYtToggleLabel(btn: HTMLButtonElement, stopped: boolean): void {
    const lbl = btn.querySelector<HTMLElement>('[data-yt-toggle-label]');
    const lang = getActiveLang();
    btn.setAttribute('aria-pressed', String(stopped));
    if (!lbl) return;
    if (lang === 'en') {
      lbl.textContent = stopped ? 'Resume Preview' : 'Stop Preview';
    } else {
      lbl.textContent = stopped ? 'Putar Ulang Pratinjau' : 'Hentikan Pratinjau';
    }
  }

  ytToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.ytToggle;
      if (!id) return;
      const iframe = document.querySelector<HTMLIFrameElement>(`iframe[data-yt-embed-id="${id}"]`);
      if (!iframe) return;
      const currentlyStopped = btn.getAttribute('aria-pressed') === 'true';
      if (currentlyStopped) {
        hydrateYoutubeIframe(iframe, true);
        syncYtToggleLabel(btn, false);
      } else {
        iframe.removeAttribute('src');
        iframe.dataset.ytActive = 'false';
        const card = iframe.closest<HTMLElement>('[data-yt-card]');
        const loadingEl = card?.querySelector<HTMLElement>('[data-yt-loading]');
        if (loadingEl) {
          loadingEl.hidden = false;
          const lang = getActiveLang();
          loadingEl.textContent =
            lang === 'en' ? 'Preview paused. Click Resume Preview or watch on YouTube.' : 'Pratinjau dihentikan. Klik Putar Ulang atau tonton di YouTube.';
        }
        syncYtToggleLabel(btn, true);
      }
    });
  });

  window.addEventListener('atlantik:langchange', () => {
    ytToggleBtns.forEach((btn) => {
      syncYtToggleLabel(btn, btn.getAttribute('aria-pressed') === 'true');
    });
  });

  // 8. [Bagian 06: Kontak] Tombol salin email + pesan status tersalin
  const copyBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
  const copyStatus = document.getElementById('copy-email-status');
  let copyTimer: number | null = null;

  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || '';
    if (!email) return;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      temp.remove();
    }

    if (copyStatus) {
      const lang = getActiveLang();
      copyStatus.textContent = copied
        ? lang === 'en'
          ? `Copied ${email} to clipboard.`
          : `Email ${email} tersalin ke papan klip.`
        : lang === 'en'
          ? `Email address: ${email}`
          : `Alamat email: ${email}`;
      if (copyTimer !== null) window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyStatus.textContent = '';
      }, 4500);
    }
  });

  // 8b. [Bagian 05: Riwayat HP/Tablet] Pengalih 2 tab (Pengalaman vs Keahlian & Sertifikasi)
  const ledgerEl = document.getElementById('experience-ledger');
  const ledgerTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-ledger-tab]'));
  ledgerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetPane = tab.dataset.ledgerTab || 'history';
      if (ledgerEl) ledgerEl.dataset.ledgerActive = targetPane;
      ledgerTabs.forEach((btn) => {
        const isSel = btn === tab;
        btn.setAttribute('aria-selected', String(isSel));
        btn.setAttribute('aria-pressed', String(isSel));
      });
      window.dispatchEvent(new CustomEvent('atlantik:layoutchange'));
    });
  });

  // 9. [Footer Bawah] Tombol KEMBALI KE ATAS [01]
  const topBtn = document.getElementById('back-to-top-btn');
  topBtn?.addEventListener('click', () => {
    smoothScrollTo(0, { immediate: prefersReduced.matches, duration: 0.9 });
  });
}
