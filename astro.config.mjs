// MECHWEALTH — Astro configuration
// Per Frontend Architecture §1–2, §9, §14 and IMPLEMENTATION_PLAN.md Phase 0.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';

export default defineConfig({
  // OPEN DECISION (PROJECT_UNDERSTANDING §11.6): canonical host www vs non-www.
  // www assumed as working default — change here + .htaccess together before DNS cutover.
  site: 'https://www.mechwealth.in',

  // Fully static output: every URL pre-rendered to plain HTML for GoDaddy (Frontend Arch §2).
  output: 'static',

  // Netlify deployment adapter
  adapter: netlify(),

  // Directory-style URLs (/about/ → about/index.html) — GoDaddy-native, no rewrites (Frontend Arch §14).
  trailingSlash: 'always',
  build: { format: 'directory' },

  // EN at root, KN at /kn/. Hindi later = add 'hi' here + content folder only (Frontend Arch §9).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'kn'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    // sitemap.xml with hreflang alternates per IA §16.
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', kn: 'kn' },
      },
      // noindex pages excluded from the sitemap (IA §16).
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/404'),
    }),
  ],
});