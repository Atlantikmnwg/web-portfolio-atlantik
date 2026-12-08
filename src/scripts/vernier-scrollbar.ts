// [Scrollbar Vernier] Sinkronisasi rel penggaris kanan desktop & strip 6 bagian di HP saat gulir
import { SECTIONS } from '../data/portfolio';
import { getActiveLang } from './i18n-theme';
import { getLenis, smoothScrollTo } from './smooth-scroll';

export function initVernierScrollbar(): void {
  const rail = document.getElementById('vernier-rail');
  const track = document.getElementById('vernier-track');
  const caliper = document.getElementById('vernier-caliper');
  const needle = document.getElementById('vernier-needle');
  const secNumEl = document.querySelector<HTMLElement>('[data-vernier-sec-num]');
  const pctEl = document.querySelector<HTMLElement>('[data-vernier-pct]');
  const capsuleSecEl = document.querySelector<HTMLElement>('[data-vernier-capsule-sec]');
  const capsulePctEl = document.querySelector<HTMLElement>('[data-vernier-capsule-pct]');
  const mobileLabelEl = document.querySelector<HTMLElement>('[data-vernier-mobile-label]');
  const mobilePctEl = document.querySelector<HTMLElement>('[data-vernier-mobile-pct]');
  const mobileFillEl = document.querySelector<HTMLElement>('[data-vernier-mobile-fill]');
  const mobileBarEl = document.querySelector<HTMLElement>('.vernier-mobile-bar');

  if (!rail || !track || !caliper || !needle) return;

  document.documentElement.classList.add('has-vernier-rail');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const detents = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-vernier-detent]'));
  const mobileSecBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-vernier-mobile-sec]'));
  const headerNavLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-header-nav]'));

  let lastScrollY = window.scrollY;
  let lastTime = performance.now();
  let scrollIdleTimer: number | null = null;
  let isDragging = false;
  let rafScheduled = false;
  let activePointerId: number | null = null;
  let pointerDownY: number | null = null;
  let hasDragged = false;
  let startedOnCaliper = false;

  function getMaxScroll(): number {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  const TRACK_TOP_INSET = 24;
  const TRACK_BOTTOM_INSET = 18;

  function clientYToScrollTarget(clientY: number): number {
    const rect = track.getBoundingClientRect();
    const usable = Math.max(1, rect.height - TRACK_TOP_INSET - TRACK_BOTTOM_INSET);
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top - TRACK_TOP_INSET) / usable));
    return ratio * getMaxScroll();
  }

  function updateDetentPositions(): void {
    const maxScroll = getMaxScroll();
    const usable = Math.max(1, track.clientHeight - TRACK_TOP_INSET - TRACK_BOTTOM_INSET);
    const minGapPx = Math.min(28, usable / Math.max(1, detents.length));

    const positions = detents.map((btn, idx) => {
      const id = btn.dataset.vernierDetent;
      const target = id ? document.getElementById(id) : null;
      if (!target) return (idx / Math.max(1, detents.length - 1)) * usable;
      const rawRatio = idx === 0 ? 0 : Math.min(1, Math.max(0, target.offsetTop / maxScroll));
      return rawRatio * usable;
    });

    for (let i = 1; i < positions.length; i += 1) {
      if (positions[i] < positions[i - 1] + minGapPx) {
        positions[i] = positions[i - 1] + minGapPx;
      }
    }
    if (positions.length > 0 && positions[positions.length - 1] > usable) {
      positions[positions.length - 1] = usable;
      for (let i = positions.length - 2; i >= 0; i -= 1) {
        if (positions[i] > positions[i + 1] - minGapPx) {
          positions[i] = Math.max(0, positions[i + 1] - minGapPx);
        }
      }
    }

    detents.forEach((btn, idx) => {
      const pct = (positions[idx] / usable) * 100;
      btn.style.top = `${pct.toFixed(2)}%`;
    });
  }

  function computeSectionStates(): {
    active: (typeof SECTIONS)[number];
    approachingId: string | null;
  } {
    const marker = window.scrollY + window.innerHeight * 0.32;
    const approachWindow = Math.max(320, window.innerHeight * 0.72);
    let active: (typeof SECTIONS)[number] = SECTIONS[0];

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el && el.offsetTop <= marker) {
        active = sec;
      }
    }

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
      active = SECTIONS[SECTIONS.length - 1];
    }

    let approachingId: string | null = null;
    for (const sec of SECTIONS) {
      if (sec.id === active.id) continue;
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const distAhead = el.offsetTop - marker;
      if (distAhead > 0 && distAhead <= approachWindow) {
        approachingId = sec.id;
        break;
      }
    }

    return { active, approachingId };
  }

  function renderScrollState(): void {
    rafScheduled = false;
    const now = performance.now();
    const currentY = window.scrollY;
    const maxScroll = getMaxScroll();
    const ratio = Math.min(1, Math.max(0, currentY / maxScroll));
    const pctInt = Math.round(ratio * 100);
    const pctStr = `${String(pctInt).padStart(2, '0')}%`;

    const dt = Math.max(16, now - lastTime);
    const velocity = Math.abs(currentY - lastScrollY) / dt;
    lastScrollY = currentY;
    lastTime = now;

    const trackHeight = Math.max(1, track.clientHeight - TRACK_TOP_INSET - TRACK_BOTTOM_INSET);
    const topPx = TRACK_TOP_INSET + ratio * trackHeight;
    caliper.style.top = `${topPx}px`;

    const scaleY = prefersReducedMotion.matches ? 1 : Math.min(2.2, 1 + velocity * 0.45);
    needle.style.transform = `scaleY(${scaleY.toFixed(2)})`;

    const { active, approachingId } = computeSectionStates();
    const lang = getActiveLang();
    const activeTitle = `${active.num} / ${active.label[lang]}`;

    if (secNumEl) secNumEl.textContent = active.num;
    if (pctEl) pctEl.textContent = pctStr;
    if (capsuleSecEl) capsuleSecEl.textContent = activeTitle;
    if (capsulePctEl) capsulePctEl.textContent = pctStr;
    if (mobileLabelEl) mobileLabelEl.textContent = activeTitle;
    if (mobilePctEl) mobilePctEl.textContent = pctStr;
    if (mobileFillEl) mobileFillEl.style.width = `${(ratio * 100).toFixed(2)}%`;

    caliper.setAttribute('aria-valuenow', String(pctInt));
    caliper.setAttribute('aria-valuetext', `${activeTitle}, ${pctStr}`);

    const resolveState = (id: string | undefined): 'active' | 'approaching' | 'idle' => {
      if (!id) return 'idle';
      if (id === active.id) return 'active';
      if (id === approachingId) return 'approaching';
      return 'idle';
    };

    detents.forEach((btn) => {
      const state = resolveState(btn.dataset.vernierDetent);
      btn.dataset.state = state;
      btn.dataset.active = state === 'active' ? 'true' : 'false';
    });

    mobileSecBtns.forEach((btn) => {
      const state = resolveState(btn.dataset.vernierMobileSec);
      btn.dataset.state = state;
      btn.setAttribute('aria-current', state === 'active' ? 'location' : 'false');
    });

    headerNavLinks.forEach((link) => {
      link.dataset.active = link.dataset.headerNav === active.id ? 'true' : 'false';
    });
  }

  function scheduleRender(): void {
    if (!rafScheduled) {
      rafScheduled = true;
      window.requestAnimationFrame(renderScrollState);
    }
  }

  function handleScrollActivity(): void {
    rail.dataset.scrolling = 'true';
    scheduleRender();
    if (scrollIdleTimer !== null) window.clearTimeout(scrollIdleTimer);
    scrollIdleTimer = window.setTimeout(() => {
      rail.dataset.scrolling = 'false';
      needle.style.transform = 'scaleY(1)';
    }, 650);
  }

  const lenis = getLenis();
  if (lenis) {
    lenis.on('scroll', handleScrollActivity);
  }

  window.addEventListener('scroll', handleScrollActivity, { passive: true });

  window.addEventListener('resize', () => {
    updateDetentPositions();
    scheduleRender();
  });

  if (typeof ResizeObserver !== 'undefined') {
    let resizeRaf = false;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = true;
      window.requestAnimationFrame(() => {
        resizeRaf = false;
        updateDetentPositions();
        scheduleRender();
      });
    });
    ro.observe(document.body);
  }

  window.addEventListener('atlantik:langchange', () => {
    scheduleRender();
  });

  detents.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.vernierDetent;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      smoothScrollTo(target, {
        immediate: prefersReducedMotion.matches,
        offset: id === 'top' ? 0 : -80,
        duration: 0.9
      });
    });
  });

  mobileSecBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.vernierMobileSec;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      smoothScrollTo(target, {
        immediate: prefersReducedMotion.matches,
        offset: id === 'top' ? 0 : -118,
        duration: 0.78
      });
    });
  });

  // Track click glides smoothly; dragging > 5px transitions to 1:1 live scrubbing
  track.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('[data-vernier-detent]')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    activePointerId = e.pointerId;
    pointerDownY = e.clientY;
    hasDragged = false;
    startedOnCaliper = Boolean((e.target as HTMLElement).closest('#vernier-caliper'));
    track.setPointerCapture(e.pointerId);

    if (!startedOnCaliper) {
      smoothScrollTo(clientYToScrollTarget(e.clientY), {
        immediate: prefersReducedMotion.matches,
        duration: 0.68
      });
    }
  });

  track.addEventListener('pointermove', (e) => {
    if (activePointerId !== e.pointerId || pointerDownY === null) return;
    if (!hasDragged && Math.abs(e.clientY - pointerDownY) > 5) {
      hasDragged = true;
      isDragging = true;
      rail.dataset.dragging = 'true';
    }
    if (hasDragged) {
      smoothScrollTo(clientYToScrollTarget(e.clientY), { immediate: true });
      scheduleRender();
    }
  });

  const endDrag = (e: PointerEvent) => {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    pointerDownY = null;
    hasDragged = false;
    startedOnCaliper = false;
    if (isDragging) {
      isDragging = false;
      rail.dataset.dragging = 'false';
    }
  };

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  mobileBarEl?.addEventListener('click', (e) => {
    const rect = mobileBarEl.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
    smoothScrollTo(ratio * getMaxScroll(), {
      immediate: prefersReducedMotion.matches,
      duration: 0.68
    });
  });

  caliper.addEventListener('keydown', (e) => {
    const maxScroll = getMaxScroll();
    const step = Math.max(80, Math.round(window.innerHeight * 0.25));
    let targetY: number | null = null;
    if (e.key === 'ArrowDown') targetY = Math.min(maxScroll, window.scrollY + step);
    else if (e.key === 'ArrowUp') targetY = Math.max(0, window.scrollY - step);
    else if (e.key === 'PageDown') targetY = Math.min(maxScroll, window.scrollY + window.innerHeight * 0.85);
    else if (e.key === 'PageUp') targetY = Math.max(0, window.scrollY - window.innerHeight * 0.85);
    else if (e.key === 'Home') targetY = 0;
    else if (e.key === 'End') targetY = maxScroll;

    if (targetY !== null) {
      e.preventDefault();
      smoothScrollTo(targetY, {
        immediate: prefersReducedMotion.matches,
        duration: 0.55
      });
      scheduleRender();
    }
  });

  updateDetentPositions();
  renderScrollState();
  window.setTimeout(() => {
    updateDetentPositions();
    renderScrollState();
  }, 450);
}
