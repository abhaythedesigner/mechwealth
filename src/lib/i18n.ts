// Language architecture helpers (Frontend Arch §9, IA §12).
// EN at root, KN at /kn/ with identical English slugs. Hindi later: add to LOCALES only.

export const LOCALES = ['en', 'kn'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Locale of a path: '/kn/services/.../' → 'kn', '/about/' → 'en'. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0];
  return (LOCALES as readonly string[]).includes(first ?? '') && first !== 'en'
    ? (first as Locale)
    : DEFAULT_LOCALE;
}

/** Locale-neutral slug: '/kn/about/' → '/about/'. */
export function basePath(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === DEFAULT_LOCALE) return pathname;
  const stripped = pathname.replace(new RegExp(`^/${locale}`), '');
  return stripped === '' ? '/' : stripped;
}

/** Equivalent path in another locale — powers the per-page language switcher (J5 rule: never to KN home). */
export function translatePath(pathname: string, target: Locale): string {
  const base = basePath(pathname);
  return target === DEFAULT_LOCALE ? base : `/${target}${base}`;
}

/** hreflang pairs for a page, including self-reference and x-default → EN (IA §12). */
export function hreflangAlternates(pathname: string, siteOrigin: string) {
  const base = basePath(pathname);
  return [
    ...LOCALES.map((locale) => ({
      hreflang: locale,
      href: new URL(translatePath(base, locale), siteOrigin).href,
    })),
    { hreflang: 'x-default', href: new URL(base, siteOrigin).href },
  ];
}
