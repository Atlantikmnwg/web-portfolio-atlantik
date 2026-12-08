// [Bagian 01: Hero Tipografi Kinetik] Efek gerak huruf ATLANTIK (MAGNET, SHEAR, STAMP, RESET, JEDA)
import { getActiveLang } from './i18n-theme';

type KineticMode = 'magnet' | 'shear' | 'stamp';

interface GlyphState {
  el: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scaleY: number;
  vScaleY: number;
  skewX: number;
  vSkewX: number;
  targetX: number;
  targetY: number;
  targetScaleY: number;
  targetSkewX: number;
}

export function initKineticHero(): void {
  const stage = document.getElementById('kinetic-stage');
  const word = document.getElementById('kinetic-word');
  const readout = document.getElementById('kinetic-readout');
  const resetBtn = document.getElementById('kinetic-reset');
  const pauseBtn = document.getElementById('kinetic-pause');
  const modeBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-kinetic-btn]'));

  if (!stage || !word || !pauseBtn || !resetBtn) return;

  const glyphEls = Array.from(word.querySelectorAll<HTMLElement>('.kinetic-glyph'));
  if (glyphEls.length === 0) return;

  const states: GlyphState[] = glyphEls.map((el) => ({
    el,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    scaleY: 1,
    vScaleY: 0,
    skewX: 0,
    vSkewX: 0,
    targetX: 0,
    targetY: 0,
    targetScaleY: 1,
    targetSkewX: 0
  }));

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mode: KineticMode = 'magnet';
  let paused = prefersReduced.matches;
  let rafId: number | null = null;
  let lastPointerX = 0;

  function syncPauseLabel(): void {
    const lang = getActiveLang();
    pauseBtn.setAttribute('aria-pressed', String(paused));
    if (lang === 'en') {
      pauseBtn.textContent = paused ? 'RESUME MOTION' : 'PAUSE MOTION';
    } else {
      pauseBtn.textContent = paused ? 'LANJUT GERAK' : 'JEDA GERAK';
    }
  }

  function updateReadout(): void {
    if (!readout) return;
    readout.textContent = paused ? `MODE: ${mode.toUpperCase()} (PAUSED)` : `MODE: ${mode.toUpperCase()}`;
  }

  function startLoop(): void {
    if (rafId !== null || paused) return;
    rafId = window.requestAnimationFrame(step);
  }

  function step(): void {
    rafId = null;
    if (paused) return;

    const stiffness = 0.16;
    const damping = 0.74;
    let activeMotion = false;

    for (const s of states) {
      s.vx = (s.vx + (s.targetX - s.x) * stiffness) * damping;
      s.vy = (s.vy + (s.targetY - s.y) * stiffness) * damping;
      s.vScaleY = (s.vScaleY + (s.targetScaleY - s.scaleY) * stiffness) * damping;
      s.vSkewX = (s.vSkewX + (s.targetSkewX - s.skewX) * stiffness) * damping;

      s.x += s.vx;
      s.y += s.vy;
      s.scaleY += s.vScaleY;
      s.skewX += s.vSkewX;

      s.el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) scaleY(${s.scaleY.toFixed(3)}) skewX(${s.skewX.toFixed(2)}deg)`;

      if (
        Math.abs(s.vx) > 0.02 ||
        Math.abs(s.vy) > 0.02 ||
        Math.abs(s.targetX - s.x) > 0.05 ||
        Math.abs(s.targetY - s.y) > 0.05 ||
        Math.abs(s.targetScaleY - s.scaleY) > 0.002 ||
        Math.abs(s.targetSkewX - s.skewX) > 0.05
      ) {
        activeMotion = true;
      }
    }

    if (activeMotion) {
      rafId = window.requestAnimationFrame(step);
    }
  }

  function resetAll(): void {
    for (const s of states) {
      s.targetX = 0;
      s.targetY = 0;
      s.targetScaleY = 1;
      s.targetSkewX = 0;
      s.el.dataset.stamped = 'false';
      if (paused) {
        s.x = 0;
        s.y = 0;
        s.scaleY = 1;
        s.skewX = 0;
        s.el.style.transform = 'none';
      }
    }
    startLoop();
  }

  function applyPointer(clientX: number, clientY: number): void {
    if (paused) return;
    const dxVel = Math.max(-24, Math.min(24, clientX - lastPointerX));
    lastPointerX = clientX;

    for (const s of states) {
      const rect = s.el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distX = clientX - cx;
      const distY = clientY - cy;
      const dist = Math.hypot(distX, distY);
      const radius = Math.max(180, rect.width * 2.6);

      if (dist < radius) {
        const force = 1 - dist / radius;
        if (mode === 'magnet') {
          s.targetX = Math.max(-14, Math.min(14, distX * 0.09 * force));
          s.targetY = Math.max(-18, Math.min(14, distY * 0.1 * force - 8 * force));
          s.targetScaleY = 1 + force * 0.24;
          s.targetSkewX = -dxVel * 0.35 * force;
        } else if (mode === 'shear') {
          s.targetX = Math.max(-10, Math.min(10, dxVel * 0.5 * force));
          s.targetY = -12 * force;
          s.targetScaleY = 1 + force * 0.16;
          s.targetSkewX = Math.max(-22, Math.min(22, -16 * force - dxVel * 0.45));
        } else {
          s.targetY = -10 * force;
          s.targetScaleY = 1 + force * 0.14;
          s.targetSkewX = 0;
        }
      } else {
        s.targetX = 0;
        s.targetY = 0;
        s.targetScaleY = 1;
        s.targetSkewX = 0;
      }
    }
    startLoop();
  }

  word.addEventListener('pointermove', (e) => {
    applyPointer(e.clientX, e.clientY);
  });

  word.addEventListener('pointerleave', () => {
    for (const s of states) {
      s.targetX = 0;
      s.targetY = 0;
      s.targetScaleY = 1;
      s.targetSkewX = 0;
    }
    startLoop();
  });

  word.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('.kinetic-glyph');
    if (!target) return;
    const idx = Number(target.dataset.glyphIdx ?? -1);
    if (idx < 0) return;

    if (mode === 'stamp') {
      const next = target.dataset.stamped !== 'true';
      target.dataset.stamped = String(next);
    }

    if (!paused) {
      states.forEach((s, i) => {
        const hop = Math.abs(i - idx);
        const impulse = Math.max(0, 1 - hop * 0.28);
        s.vy -= 9 * impulse;
        s.vScaleY += 0.12 * impulse;
        s.vSkewX += (i < idx ? -6 : 6) * impulse;
      });
      startLoop();
    }
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.kineticBtn as KineticMode | undefined;
      if (!nextMode) return;
      mode = nextMode;
      stage.dataset.kineticMode = mode;
      modeBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      updateReadout();
    });
  });

  resetBtn.addEventListener('click', resetAll);

  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    if (paused) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const s of states) {
        s.x = 0;
        s.y = 0;
        s.scaleY = 1;
        s.skewX = 0;
        s.el.style.transform = 'none';
      }
    }
    syncPauseLabel();
    updateReadout();
  });

  window.addEventListener('atlantik:langchange', syncPauseLabel);

  syncPauseLabel();
  updateReadout();
}
