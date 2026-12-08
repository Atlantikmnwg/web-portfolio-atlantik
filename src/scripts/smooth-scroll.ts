// [Gulir Halus Halaman] Inersia gulir Lenis yang tersinkron dengan animasi GSAP
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function initSmoothScroll(): Lenis | null {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    lenisInstance = null;
    return null;
  }

  lenisInstance = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
    autoRaf: false,
    anchors: { offset: -80 }
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  prefersReduced.addEventListener('change', (e) => {
    if (e.matches && lenisInstance) {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      lenisInstance.destroy();
      lenisInstance = null;
    }
  });

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function smoothScrollTo(
  target: number | string | HTMLElement,
  opts?: { immediate?: boolean; offset?: number; duration?: number }
): void {
  const immediate = opts?.immediate ?? false;
  const offset = opts?.offset ?? 0;
  const duration = opts?.duration ?? 1.0;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      immediate,
      offset,
      duration: immediate ? 0 : duration,
      easing: (t) => 1 - Math.pow(1 - t, 4)
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector<HTMLElement>(target);
    el?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  } else {
    target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }
}

export function setScrollLocked(locked: boolean): void {
  if (!lenisInstance) return;
  if (locked) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}
