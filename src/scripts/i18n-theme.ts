// [Sistem Bahasa & Tema] Mengatur tombol ID/EN di header serta tema Gelap/Terang
import type { Lang } from '../data/portfolio';

const THEME_KEY = 'atlantik-theme';
const LANG_KEY = 'atlantik-lang';

export function getActiveLang(): Lang {
  const attr = document.documentElement.getAttribute('data-lang');
  return attr === 'en' ? 'en' : 'id';
}

// Menerapkan bahasa ID/EN ke seluruh teks halaman (data-i18n-id / data-i18n-en)
export function applyLanguage(lang: Lang): void {
  window.dispatchEvent(new CustomEvent('atlantik:beforelangchange', { detail: { lang } }));

  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem(LANG_KEY, lang);

  document.title =
    lang === 'en'
      ? 'Atlantik | UI/UX Designer, Poster Artist & Multidisciplinary Engineer'
      : 'Atlantik | UI/UX Designer, Desainer Poster & Engineer Multidisiplin';

  document.querySelectorAll<HTMLElement>('[data-i18n-id]').forEach((el) => {
    const val = lang === 'en' ? el.dataset.i18nEn : el.dataset.i18nId;
    if (val !== undefined) {
      el.textContent = val;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-aria-id]').forEach((el) => {
    const val = lang === 'en' ? el.dataset.ariaEn : el.dataset.ariaId;
    if (val !== undefined) {
      el.setAttribute('aria-label', val);
    }
  });

  document.querySelectorAll<HTMLInputElement>('[data-placeholder-id]').forEach((el) => {
    const val = lang === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderId;
    if (val !== undefined) {
      el.placeholder = val;
    }
  });

  document.querySelectorAll<HTMLImageElement>('img[data-alt-id]').forEach((img) => {
    const val = lang === 'en' ? img.dataset.altEn : img.dataset.altId;
    if (val !== undefined) {
      img.alt = val;
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(lang === 'en'));
    const label = btn.querySelector<HTMLElement>('[data-lang-label]');
    if (label) {
      label.textContent = lang === 'en' ? 'EN / ID' : 'ID / EN';
    }
  });

  window.dispatchEvent(new CustomEvent('atlantik:langchange', { detail: { lang } }));
}

// Mengubah tema gelap/terang & memperbarui warna ikon tombol tema
export function applyTheme(theme: 'dark' | 'light'): void {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    const label = btn.querySelector<HTMLElement>('[data-theme-label]');
    if (label) {
      const lang = getActiveLang();
      if (lang === 'en') {
        label.textContent = isLight ? 'PAPER' : 'CHARCOAL';
      } else {
        label.textContent = isLight ? 'TERANG' : 'GELAP';
      }
    }
  });
}

export function initThemeAndLang(): void {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme: 'dark' | 'light' = savedTheme === 'light' ? 'light' : 'dark';
  const savedLang = localStorage.getItem(LANG_KEY);
  const initialLang: Lang = savedLang === 'en' ? 'en' : 'id';

  applyLanguage(initialLang);
  applyTheme(initialTheme);

  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: Lang = getActiveLang() === 'id' ? 'en' : 'id';
      applyLanguage(next);
      const currentTheme =
        document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(currentTheme);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next: 'dark' | 'light' = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  });

  // Live Jakarta (WIB / UTC+7) clock in header
  const clockEls = document.querySelectorAll<HTMLElement>('[data-jkt-clock]');
  if (clockEls.length > 0) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const tick = () => {
      const timeStr = `${fmt.format(new Date())} WIB`;
      clockEls.forEach((el) => {
        el.textContent = timeStr;
      });
    };
    tick();
    window.setInterval(tick, 1000);
  }
}
