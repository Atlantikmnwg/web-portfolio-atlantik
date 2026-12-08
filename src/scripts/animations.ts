// [Animasi Halaman] Koreografi masuk Hero [01], animasi gulir judul/kartu, & efek hover
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { hover } from 'motion';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitEntry {
  heading: HTMLElement;
  split: SplitText;
  tween: gsap.core.Tween;
  st: ScrollTrigger;
}

interface ReversibleEntry {
  el: HTMLElement;
  anim: gsap.core.Animation;
  st: ScrollTrigger;
}

export function initAnimations(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) return;

  const preloaderEl = document.getElementById('site-preloader');
  const heroBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-hero]'));
  const heroGlyphs = Array.from(document.querySelectorAll<HTMLElement>('#kinetic-word .kinetic-glyph'));
  const chromeEls = Array.from(
    document.querySelectorAll<HTMLElement>('.site-header, #vernier-rail, .vernier-mobile-strip')
  );

  let heroPlayed = false;

  // Pre-stage Hero & navigation chrome before the preloader fades so there is zero static flash
  if (preloaderEl && !preloaderEl.hidden) {
    if (chromeEls.length > 0) {
      gsap.set(chromeEls, { autoAlpha: 0 });
    }
    if (heroBlocks.length > 0) {
      gsap.set(heroBlocks, { autoAlpha: 0, y: 34 });
    }
    if (heroGlyphs.length > 0) {
      gsap.set(heroGlyphs, { autoAlpha: 0, yPercent: 42 });
    }
  }

  const playHeroEntrance = (fast = false) => {
    if (heroPlayed) return;
    heroPlayed = true;

    const baseDelay = fast ? 0.04 : 0.12;

    if (chromeEls.length > 0) {
      gsap.to(chromeEls, {
        autoAlpha: 1,
        duration: fast ? 0.55 : 0.9,
        delay: baseDelay * 0.5,
        ease: 'power2.out',
        clearProps: 'opacity,visibility'
      });
    }

    if (heroBlocks.length > 0) {
      gsap.to(heroBlocks, {
        autoAlpha: 1,
        y: 0,
        duration: fast ? 0.95 : 1.35,
        stagger: 0.14,
        delay: baseDelay,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility'
      });
    }

    if (heroGlyphs.length > 0) {
      gsap.to(heroGlyphs, {
        autoAlpha: 1,
        yPercent: 0,
        duration: fast ? 0.9 : 1.25,
        stagger: 0.05,
        delay: baseDelay + 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity,visibility'
      });
    }
  };

  if (!preloaderEl || preloaderEl.hidden) {
    playHeroEntrance(true);
  } else {
    window.addEventListener(
      'atlantik:preloader-exit',
      (e) => {
        const fast = Boolean((e as CustomEvent<{ fast?: boolean }>).detail?.fast);
        playHeroEntrance(fast);
      },
      { once: true }
    );
    window.addEventListener(
      'atlantik:preloader-done',
      () => {
        playHeroEntrance(false);
        ScrollTrigger.refresh();
      },
      { once: true }
    );
  }

  const splitEntries: SplitEntry[] = [];
  const reversibleEntries: ReversibleEntry[] = [];

  function teardownSplitHeadings(): void {
    splitEntries.forEach(({ st, tween, split }) => {
      st.kill();
      tween.kill();
      try {
        split.revert();
      } catch {
        // Ignore already reverted instances
      }
    });
    splitEntries.length = 0;
  }

  // Memecah judul bagian [02]-[06] per huruf/kata & memutar ulang animasi saat gulir
  function setupSplitHeadings(): void {
    teardownSplitHeadings();
    const splitHeadings = Array.from(document.querySelectorAll<HTMLElement>('[data-split-heading]'));
    splitHeadings.forEach((heading) => {
      const split = SplitText.create(heading, {
        type: 'words,chars',
        mask: 'words'
      });

      const tween = gsap.fromTo(
        split.chars,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.35,
          stagger: 0.038,
          ease: 'expo.out',
          paused: true
        }
      );

      const st = ScrollTrigger.create({
        trigger: heading,
        start: 'top 86%',
        onEnter: () => tween.timeScale(1).play(),
        onLeaveBack: () => tween.timeScale(2.4).reverse()
      });

      if (heading.getBoundingClientRect().top <= window.innerHeight * 0.86) {
        tween.progress(1);
      }

      splitEntries.push({ heading, split, tween, st });
    });
  }

  function syncVisibleReversibles(): void {
    const threshold = window.innerHeight * 0.87;
    reversibleEntries.forEach(({ el, anim }) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top <= threshold && rect.bottom > 0) {
        if (anim.progress() < 1 && !anim.isActive()) {
          anim.timeScale(1).play();
        }
      }
    });
  }

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    setupSplitHeadings();

    // Longer, reversible section structural reveals via ScrollTrigger
    const revealBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-reveal]'));
    revealBlocks.forEach((block) => {
      const tween = gsap.fromTo(
        block,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.35,
          ease: 'power3.out',
          paused: true
        }
      );

      const st = ScrollTrigger.create({
        trigger: block,
        start: 'top 86%',
        onEnter: () => tween.timeScale(1).play(),
        onLeaveBack: () => tween.timeScale(2.4).reverse()
      });

      reversibleEntries.push({ el: block, anim: tween, st });
    });

    // Longer, reversible staggered card group reveals via ScrollTrigger
    const motionGroups = Array.from(document.querySelectorAll<HTMLElement>('[data-motion-group]'));
    motionGroups.forEach((group) => {
      const items = Array.from(group.querySelectorAll<HTMLElement>('[data-motion-item]'));
      if (items.length === 0) return;

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.25,
          stagger: {
            amount: Math.min(0.65, items.length * 0.11),
            from: 'start'
          },
          ease: 'power3.out'
        }
      );

      const st = ScrollTrigger.create({
        trigger: group,
        start: 'top 87%',
        onEnter: () => tl.timeScale(1).play(),
        onLeaveBack: () => tl.timeScale(2.4).reverse()
      });

      reversibleEntries.push({ el: group, anim: tl, st });
    });

    return () => {
      teardownSplitHeadings();
      reversibleEntries.forEach(({ st, anim }) => {
        st.kill();
        anim.kill();
      });
      reversibleEntries.length = 0;
    };
  });

  // Revert SplitText before bilingual text updates and rebuild cleanly afterward
  window.addEventListener('atlantik:beforelangchange', () => {
    teardownSplitHeadings();
  });

  window.addEventListener('atlantik:langchange', () => {
    setupSplitHeadings();
    ScrollTrigger.refresh();
  });

  window.addEventListener('atlantik:layoutchange', () => {
    ScrollTrigger.refresh();
    window.requestAnimationFrame(syncVisibleReversibles);
  });

  // Tactile hover lift via independent CSS --hover-lift so it never conflicts with GSAP transform
  hover('[data-hover-card]', (el) => {
    gsap.to(el, { '--hover-lift': '-4px', duration: 0.28, ease: 'power2.out' });
    return () => {
      gsap.to(el, { '--hover-lift': '0px', duration: 0.32, ease: 'power2.out' });
    };
  });

  window.setTimeout(() => {
    ScrollTrigger.refresh();
    syncVisibleReversibles();
  }, 550);
}
