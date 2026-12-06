import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const siteUrl =
  process.env.PUBLIC_SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://atlantik.pages.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()]
  }
});
