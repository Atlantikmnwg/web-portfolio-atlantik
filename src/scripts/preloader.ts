// [Preloader Pembuka] Mengatur bar kalibrasi 000%-100% (2.5 detik) & tombol LEWATI/SKIP
import gsap from 'gsap';
import { setScrollLocked } from './smooth-scroll';

export function initPreloader(): void {
  const preloader = document.getElementById('site-preloader');
  if (!preloader) {
    window.dispatchEvent(new CustomEvent('atlantik:preloader-exit', { detail: { fast: true } }));
    window.dispatchEvent(new CustomEvent('atlantik:preloader-done'));
    return;
  }

  const cardEl = preloader.querySelector<HTMLElement>('.preloader-card');
  const fillEl = document.getElementById('preloader-fill');
  const pctEl = document.getElementById('preloader-pct');
  const skipBtn = document.getElementById('preloader-skip');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let exiting = false;
  let finished = false;
  let calibrationTimeline: gsap.core.Timeline | null = null;
  let exitTimeline: gsap.core.Timeline | null = null;

  function finalize(): void {
    if (finished) return;
    finished = true;
    preloader.hidden = true;
    preloader.style.pointerEvents = 'none';
    setScrollLocked(false);
    window.dispatchEvent(new CustomEvent('atlantik:preloader-done'));
  }

  function beginSeamlessExit(fast: boolean): void {
    if (exiting) return;
    exiting = true;

    if (fast) {
      calibrationTimeline?.kill();
    }

    preloader.style.pointerEvents = 'none';
    setScrollLocked(false);
    window.dispatchEvent(new CustomEvent('atlantik:preloader-exit', { detail: { fast } }));

    exitTimeline = gsap.timeline({ onComplete: finalize });

    if (skipBtn) {
      exitTimeline.to(
        skipBtn,
        {
          autoAlpha: 0,
          duration: fast ? 0.18 : 0.25,
          ease: 'power2.out'
        },
        0
      );
    }

    if (cardEl) {
      exitTimeline.to(
        cardEl,
        {
          autoAlpha: 0,
          y: -14,
          scale: 0.975,
          duration: fast ? 0.28 : 0.55,
          ease: 'power2.inOut'
        },
        0
      );
    }

    exitTimeline.to(
      preloader,
      {
        autoAlpha: 0,
        duration: fast ? 0.4 : 0.9,
        ease: 'power2.inOut'
      },
      fast ? 0 : 0.08
    );
  }

  if (prefersReduced.matches) {
    exiting = true;
    window.dispatchEvent(new CustomEvent('atlantik:preloader-exit', { detail: { fast: true } }));
    finalize();
    return;
  }

  setScrollLocked(true);

  const counter = { val: 0 };
  calibrationTimeline = gsap.timeline();

  calibrationTimeline.to(counter, {
    val: 100,
    duration: 2.5,
    ease: 'power2.inOut',
    onUpdate: () => {
      const n = Math.round(counter.val);
      if (fillEl) fillEl.style.width = `${n}%`;
      if (pctEl) pctEl.textContent = `${String(n).padStart(3, '0')}%`;
    }
  });

  calibrationTimeline.call(() => beginSeamlessExit(false), undefined, '+=0.08');

  skipBtn?.addEventListener('click', () => beginSeamlessExit(true));
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && !exiting) {
        beginSeamlessExit(true);
      }
    },
    { once: true }
  );
}
