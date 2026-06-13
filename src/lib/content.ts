// Content access layer — the only module pages use to obtain content.
// Keeps the "(locale, slug) → content entry" contract in one place (Frontend Arch §9).
import { getCollection, getEntry } from 'astro:content';
import type { Locale } from './i18n';

const COLLECTION: Record<Locale, 'pages-en' | 'pages-kn'> = {
  en: 'pages-en',
  kn: 'pages-kn',
};

/**
 * Load one page's content by locale + content id (file name without .json,
 * e.g. getPage('en', 'iepf')). Throws at build time if the entry is missing —
 * this is the mechanical enforcement of the full-parity rule for KN.
 */
export async function getPage(locale: Locale, id: string) {
  const entry = await getEntry(COLLECTION[locale], id);
  if (!entry) {
    throw new Error(
      `Missing content: ${locale}/${id}.json — full-parity rule (IA §12) requires every page in both languages.`
    );
  }
  return entry.data;
}

/** All pages for a locale (e.g. for the HTML sitemap or hub pages). */
export async function getAllPages(locale: Locale) {
  return getCollection(COLLECTION[locale]);
}

// site.json (NAP, credentials, canonical constants) is imported statically where
// needed: `import site from '../content/shared/site.json'` — no helper required.

const ARTICLE_COLLECTION: Record<Locale, 'articles-en' | 'articles-kn'> = {
  en: 'articles-en',
  kn: 'articles-kn',
};

/** Load one article entry by locale + file slug. Returns the full content collection entry. */
export async function getArticle(locale: Locale, slug: string) {
  return getEntry(ARTICLE_COLLECTION[locale], slug);
}

/** Get all articles for a locale, sorted by publishDate descending. */
export async function getAllArticles(locale: Locale) {
  const articles = await getCollection(ARTICLE_COLLECTION[locale]);
  return articles.sort((a, b) => {
    return new Date(b.data.publishDate).getTime() - new Date(a.data.publishDate).getTime();
  });
}
