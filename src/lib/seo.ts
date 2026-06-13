// SEO head-data builder (Frontend Arch §14). Consumed only by BaseLayout.
// Centralizes title/description/canonical/hreflang/OG so pages never hand-roll head tags.
import { hreflangAlternates, localeFromPath } from './i18n';

export interface SeoInput {
  title: string;
  metaDescription: string;
  /** Current page pathname (with trailing slash). */
  pathname: string;
  /** Per-page OG overrides; defaults derive from title/description. */
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
}

export function buildHead(input: SeoInput, siteOrigin: string) {
  return {
    title: input.title,
    description: input.metaDescription,
    canonical: new URL(input.pathname, siteOrigin).href,
    lang: localeFromPath(input.pathname),
    alternates: hreflangAlternates(input.pathname, siteOrigin),
    og: {
      title: input.ogTitle ?? input.title,
      description: input.ogDescription ?? input.metaDescription,
      image: input.ogImage ?? '/images/brand/og-default.jpg', // default share image (Frontend Arch §14)
    },
    noindex: input.noindex ?? false,
  };
}
