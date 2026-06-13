# MECHWEALTH Frontend Architecture Specification
**Version 1.0 — builds on approved Brand Foundation, Design Tokens v1, IA v1**
Targets: static output, GoDaddy hosting, no CMS, EN+KN (HI-ready), mobile-first, WCAG 2.1 AA, SEO-first, fast on budget Android, maintainable by a solo owner.

---

## 1. Recommended Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Static site generator | **Astro (v4+)** | Zero JS shipped by default (Core Web Vitals), file-based routing, first-class i18n, component model without framework lock-in, plain HTML/CSS output GoDaddy can serve |
| Templating | Astro components (`.astro`) | No React/Vue runtime needed — nothing here requires one |
| Styling | **Vanilla CSS with custom properties** (design tokens), no framework | Tailwind/Bootstrap add build complexity and unused bytes; the token spec maps 1:1 to CSS custom properties; easiest for any future maintainer |
| Interactivity | Minimal vanilla JS (~3 small scripts) | Nav toggle, chatbot, lazy embed loader — no framework justified |
| Content storage | **Markdown + JSON in the repo** (Astro Content Collections) | "No CMS, rare updates" → editing a markdown file is the CMS |
| Package manager / Node | npm, Node LTS | Standard |
| Version control | Git + GitHub (private repo) | History, rollback, and CI deploy (see §20) |
| Forms | **Web3Forms** (or Formspree) endpoint | Keeps site fully static on GoDaddy (no PHP maintenance); decision confirmed from IA §decision-1 |
| Scheduling | Calendly (free) | Per requirements |
| Analytics | GA4 (with consent) or Plausible | Decide pre-launch; architecture supports either as a deferred script |

What is deliberately **excluded**: React/Vue/Svelte runtimes, Tailwind, CSS-in-JS, any CMS, jQuery, icon fonts, carousel/slider libraries, cookie-consent SaaS (a small self-built notice suffices for the minimal data collected).

## 2. Static Site Architecture

- Astro pre-renders **every URL in IA §2 to plain HTML at build time**. No server rendering, no client routing — each page is a standalone document (best for SEO, resilience, and GoDaddy).
- JavaScript is opt-in per component via Astro islands; budget: ≤ 3 islands sitewide (mobile nav, chatbot, embed-loader).
- Site works fully with JS disabled except chatbot/Calendly (which degrade to WhatsApp/phone links — progressive enhancement rule).
- Build output: `dist/` — flat HTML/CSS/JS/assets, uploadable to any host.

## 3. Folder Structure

```
mechwealth/
├── src/
│   ├── pages/                  # routes (EN)
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services/ (hub + 5 pages)
│   │   ├── training/technical-analysis-course.astro
│   │   ├── resources/ (hub + articles/[slug].astro)
│   │   ├── contact.astro
│   │   ├── legal/ (4 pages)
│   │   └── kn/                 # Kannada mirror (same tree)  [hi/ later]
│   ├── layouts/
│   │   ├── BaseLayout.astro    # shell: head/SEO/schema/header/footer
│   │   ├── ServiceLayout.astro
│   │   └── ArticleLayout.astro
│   ├── components/             # see §5
│   ├── content/                # ALL editable text lives here
│   │   ├── en/  (pages/*.md, articles/*.md)
│   │   ├── kn/  (mirror)
│   │   ├── shared/ (site.json: NAP, credentials, URLs)
│   │   └── chatbot/ (en.json, kn.json — the Q&A tree)
│   ├── styles/
│   │   ├── tokens.css          # Design Token spec → custom properties
│   │   ├── base.css            # reset, typography, a11y utilities
│   │   └── components/*.css
│   └── scripts/ (nav.js, chatbot.js, lazy-embeds.js)
├── public/                     # copied as-is
│   ├── fonts/ (woff2 subsets)
│   ├── images/ (source-organized)
│   ├── downloads/ (PDFs)
│   ├── robots.txt
│   └── favicon set + manifest
├── astro.config.mjs            # i18n, sitemap integration
└── package.json
```

**Solo-owner rule:** all text edits happen only in `src/content/` — never inside components. One folder to learn.

## 4. Component Architecture

Three layers, strict dependency direction (Layouts → Sections → Primitives, never upward):
1. **Primitives** — Button, Notice, Icon, Card, Input… Take tokens only; no content knowledge.
2. **Sections** — Hero, ProcessSteps, FAQAccordion, ServiceCards, LeadForm… Compose primitives; receive content as props from markdown frontmatter/collections.
3. **Layouts** — page shells injecting SEO/schema/header/footer.

Rules: every component self-contained (markup + its CSS file + a11y built in); no component fetches data; language never hardcoded inside components (all strings via props/content files — this is what makes `/hi/` an additive mount).

## 5. Reusable Component Inventory

**Primitives (10):** Button (primary/secondary/whatsapp variants), LinkText, Notice (the canonical disclaimer), Icon (inline SVG wrapper), Card, Badge (credentials/verified), Input + Select + Checkbox, Accordion item, Breadcrumbs, ResponsiveImage (wraps `<picture>` + srcset).

**Sections (14):** SiteHeader (nav + lang switcher + phone), SiteFooter (4 columns + credentials strip), Hero (home + interior variants), ServiceCards, ProcessSteps (the signature numbered pattern), ComparisonTable (collapses to stacked cards on mobile per Component Principle 7), FAQSection (accordion + FAQPage schema emit), LeadForm, ContactBlock (phone/WA/email/hours), CalendlyEmbed (lazy), WhatsAppFAB, ChatbotWidget, TestimonialBlock (built, hidden until consented testimonials exist), ArticleCard/List.

**Layout shells (3):** BaseLayout, ServiceLayout (hero → intro → process → table → fees → disclaimers → FAQ → CTA — mirrors the approved content structure exactly), ArticleLayout.

≈ 27 components total — deliberately small inventory; every approved page composes from these.

## 6. Layout Architecture

- BaseLayout owns: `<head>` (meta/SEO/schema/hreflang per IA), skip-link, SiteHeader, `<main id="content">`, SiteFooter, WhatsAppFAB, deferred scripts.
- Grid per token spec §9: CSS Grid for page scaffolding, Flexbox inside components; prose capped at 720px; section bands full-bleed with inner max-width 1200px.
- Mobile-first stacking: every section defined for 360px first; `bp.md`/`bp.lg` only add columns.
- Sticky header ≤64px; FAB resolution (IA decision #3) implemented as **one FAB that expands to two actions (WhatsApp / Chat)** — final behavior confirmed in wireframes.

## 7. Asset Management Strategy

- **Fonts:** self-hosted WOFF2 in `/public/fonts/`, four files at launch (Noto Sans Latin 400/700, Kannada 400/700; 500 synthesized→ no, load 500 only if visual QA demands — start with 4 files), `font-display: swap`, preload Latin 400+700 only on EN pages / Kannada pair on KN pages.
- **Icons:** Lucide SVGs vendored into the Icon component at build time (tree-shaken — only used icons ship); no runtime icon requests.
- **Images:** sources in `/public/images/` organized by purpose (`brand/`, `people/`, `illustrations/`, `articles/`); processed at build (see §8).
- **PDFs:** `/public/downloads/`, filenames versioned (`candlestick-guide-v1.pdf`).
- **Cache strategy:** hashed filenames for CSS/JS (Astro default) → long cache headers; images/PDFs stable-named with 30-day cache (see §20 `.htaccess`).

## 8. Image Optimization Strategy

- Astro's built-in image service generates **AVIF + WebP + fallback** and the `srcset` widths 480/768/1200 at build time — zero runtime cost, works on any host.
- Budgets (from token spec §13): hero ≤90 KB mobile variant; content images ≤60 KB; illustrations are inline SVG ≤15 KB.
- Every image: explicit `width`/`height` (CLS = 0), `loading="lazy"` below fold, `fetchpriority="high"` on the LCP hero only, meaningful alt text from content files (translated per language), empty `alt=""` for decorative.
- Founder photo and credential scans pre-processed once (crop/grade) before entering the repo.

## 9. EN + Kannada Architecture

- Astro i18n routing: `defaultLocale: en`, `locales: [en, kn]` (add `hi` later — config change + content folder only).
- **Content-mirror model:** `src/content/en/...` and `src/content/kn/...` share identical filenames; a page component loads its content by `(locale, slug)`. Missing-translation = build error → enforces the IA full-parity rule mechanically.
- UI strings (nav labels, form labels, errors, button text, chatbot) in `src/content/{en,kn}/ui.json`.
- Every page emits: `<html lang>`, self+alternate hreflang pairs + `x-default`, translated meta/OG, translated schema text with `inLanguage`.
- Language switcher receives the current page's translation path from the layout (per-page mapping, per IA §12). No auto-redirects.
- Kannada typographic adjustments scoped via `:lang(kn)` (line-height, +1px body) in `base.css` — no separate stylesheet.

## 10. Calendly Integration Architecture

- **Click-to-load pattern** (performance rule: no third-party JS on page load): Contact page renders a static "Book a free 15-minute call" panel showing available-hours text + a button; first interaction injects Calendly's inline widget script; subsequent visits in-session reuse it.
- Fallbacks if Calendly fails/blocked: the panel always also shows phone + WhatsApp (progressive enhancement).
- Service-page "Book" CTAs link to `/contact/#book` (one embed location to maintain) — popup-widget mode rejected (heavier, a11y-harder).
- Calendly event types configured externally: "Free 15-min Consultation" (+ optionally per-service types later); IST timezone; confirmation via SMS+email.
- Privacy: embed loads only after user intent (click) — aligns with the consent posture.

## 11. WhatsApp Integration Architecture

- All WhatsApp actions are plain `https://wa.me/918660765416?text=<urlencoded>` links — **zero JS, works everywhere**.
- Pre-filled message per page from content frontmatter, translated (e.g., KN IEPF page sends a Kannada opener). Maintained as a `whatsapp_text` field per page.
- Surfaces: global FAB (expandable, per §6), inline secondary CTAs, footer ContactBlock, chatbot terminal nodes.
- Target the **WhatsApp Business** number (Phase-0 item): greeting message, quick replies mirroring the 5 services, business profile NAP matching site exactly.
- `rel="noopener"`, accessible name "Chat on WhatsApp" (icon never alone), tracked via a `data-action` attribute for analytics event delegation.

## 12. Rule-Based Chatbot Architecture

- **Pure static decision tree — no AI, no backend, no external service.** Compliance rationale locked in planning: zero hallucination risk on a financial site.
- Content: `src/content/chatbot/{en,kn}.json` — nodes of `{id, message, options[{label, next}]}`; leaf nodes terminate in actions: WhatsApp deep-link, tel:, Calendly link, or page link (IA rule: no dead ends).
- Tree scope v1: ~30–40 nodes covering the 5 services + training + fees + "is this advice?" compliance branch ("I can't recommend specific funds or stocks — that needs a one-to-one suitability discussion. Want to set one up?").
- Runtime: one vanilla-JS island (~4–6 KB) rendering from JSON; loaded **only when the user opens the widget** (zero cost otherwise).
- A11y: `role="dialog"` with focus trap, full keyboard operation, options as real buttons, ESC closes, announced via `aria-live="polite"`.
- Solo-owner maintenance: editing the JSON edits the bot — documented in the runbook.

## 13. Forms Architecture

- LeadForm component → POST to **Web3Forms** endpoint (access key in the static form — designed-for-public, abuse-limited) → email notification to professional inbox → redirect to `/thank-you/` (`noindex`), which is the analytics conversion event.
- Fields per IA: Name, Phone, City, Service (select), optional message + **consent checkbox** (unchecked by default; plain-language text; DPDP posture).
- Spam: honeypot field + Web3Forms' server-side filtering; no CAPTCHA (per safety/no-CAPTCHA policy and UX — honeypot suffices at this volume).
- Validation: native HTML validation enhanced with inline messages (error.600 + text, never color-only); labels always visible; `autocomplete` attributes set (`tel`, `name`).
- No-JS path: plain POST still works (Web3Forms hosted redirect) — forms never depend on JS.
- Data minimization: nothing stored on the site; submissions live only in email. Privacy Policy documents exactly this flow.

## 14. SEO Implementation Architecture

- BaseLayout centralizes: unique `<title>`/meta description (from each page's frontmatter — already drafted in Content v1 SEO blocks), canonical URL, hreflang set, OG/Twitter tags with a default share image + per-page overrides.
- `@astrojs/sitemap` generates `sitemap.xml` with hreflang alternates per IA §16; `robots.txt` static in `/public/`.
- Semantic HTML enforced by components (one H1, landmark elements, BreadcrumbList).
- Clean-URL trailing-slash policy: directory-style URLs (`/about/` → `about/index.html`) — GoDaddy-native, no rewrites needed.
- Redirect map (www↔non-www, http→https) via `.htaccess` (§20); 404 page configured via `.htaccess` `ErrorDocument`.
- Performance IS the SEO architecture (Core Web Vitals) — see §17.

## 15. Schema Implementation Architecture

- One `Schema.astro` utility renders JSON-LD per page type from the IA §15 mapping; data sourced from `site.json` (LocalBusiness/Person constants) + page frontmatter (FAQ items, Course offers).
- FAQ schema **generated from the same content array that renders the visible accordion** — guarantees the "schema mirrors visible content" compliance rule structurally, not by discipline.
- `inLanguage` set per locale; prices in Course offers as `priceCurrency: INR` matching the published fee table.
- Validation step in QA: Rich Results Test on one page per template type, per language.

## 16. Accessibility Implementation Strategy

- Baseline in `base.css`: visible focus ring token, skip-link, `prefers-reduced-motion` guard, minimum target sizes.
- Per-component a11y acceptance criteria written into the component inventory (e.g., Accordion = `button` + `aria-expanded` + `aria-controls`; nav = `aria-current="page"`; FAB dialog = focus trap).
- Authoring rules enforced at build: every image requires alt in frontmatter (build fails otherwise); heading-order lint.
- QA gates (Phase 4): axe-core automated scan on all templates, manual keyboard pass, screen-reader spot-check (TalkBack on Android — the real audience device), 200% zoom check, KN-language screen-reader pronunciation check (`lang` correctness).
- Documented exception ledger: any AA exception must be recorded with rationale (target: zero).

## 17. Performance Budget (hard gates, budget Android / simulated 4G)

| Metric | Budget |
|---|---|
| LCP | < 2.5s (target 1.8s) |
| CLS | < 0.05 |
| INP | < 200ms |
| HTML per page | < 45 KB |
| CSS total | < 35 KB (single bundled file) |
| JS on initial load | **< 15 KB** (nav + embed-loader; chatbot loads on open) |
| Fonts | < 220 KB total per language |
| Page weight (initial, excl. lazy embeds) | < 450 KB |
| Third-party requests on load | **0** (Calendly/analytics deferred/consent-gated) |
| Lighthouse | ≥ 95 Performance, 100 A11y/SEO/Best-Practices on T1 pages |

Enforced via Lighthouse CI run in the deploy workflow (§20) — a failing budget fails the build.

## 18. CSS Architecture

- **ITCSS-lite layering**, one compiled bundle: `tokens.css` (custom properties only — the Design Token spec verbatim) → `base.css` (reset, typography, global a11y) → `components/*.css` → `utilities.css` (tiny: visually-hidden, container, flow spacing).
- Methodology: **BEM naming, no utility-class framework**; component CSS colocated and imported by the component; cascade depth ≤ 2; no `!important`; no inline styles except dynamic safe cases (none expected).
- All values reference tokens (`var(--color-navy-700)`) — raw hex in component CSS is a code-review failure; this makes future theming/dark-mode a token remap per Token spec §15.
- Media queries: `min-width` only (mobile-first), using the 5 breakpoints; `:lang(kn)` scoping for script adjustments.

## 19. Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Files/folders | kebab-case | `process-steps.astro` |
| Components | PascalCase names | `ProcessSteps` |
| CSS classes | BEM: `block__element--modifier` | `c-card__title--featured` (prefixes: `c-` component, `u-` utility, `is-/has-` state) |
| CSS custom properties | Token-spec mirroring | `--color-navy-700`, `--space-4`, `--radius-pill` |
| Content files | locale mirror, kebab slugs | `content/kn/pages/iepf-claim-assistance.md` |
| Images | `purpose-subject-variant` | `people-kirankumar-portrait.jpg` |
| JS | camelCase functions, `data-action` hooks for behavior (never style classes as JS hooks) | `data-action="open-chatbot"` |
| Git | `main` protected; feature branches `feat/...`, content edits `content/...`; conventional commits | `feat: chatbot widget`, `content: update IEPF fees` |

## 20. Deployment Architecture for GoDaddy Hosting

GoDaddy (shared/cPanel) serves static files; the pipeline brings modern CI to it:

1. **Build & deploy:** GitHub Actions on push to `main` → `npm run build` → Lighthouse CI budget check → deploy `dist/` via **FTPS** (cPanel FTP credentials in GitHub Secrets, e.g. `SamKirkland/FTP-Deploy-Action`) to `public_html/`. Solo-owner flow: edit markdown → commit (even via GitHub web UI) → site updates in ~3 minutes. No local tooling required for content edits.
2. **`.htaccess` (versioned in `/public/`):** force HTTPS 301; canonical-host 301 (www decision from IA); `ErrorDocument 404 /404.html`; gzip/brotli compression; cache headers (1 year immutable for hashed assets, 30 days images/PDFs, no-cache HTML); basic security headers (X-Content-Type-Options, Referrer-Policy, Content-Security-Policy allowing self + Calendly + form endpoint + analytics).
3. **TLS:** GoDaddy AutoSSL/Let's Encrypt via cPanel — verify before launch; HSTS after one clean week.
4. **Environments:** `staging.mechwealth.in` subdomain receiving the `develop` branch (same workflow, different FTP path) — QA happens here; `main` = production.
5. **Rollback:** redeploy any previous commit (Actions "re-run") — Git is the backup; plus cPanel's periodic backup enabled.
6. **DNS cutover (launch):** point domain to GoDaddy hosting, verify HTTPS + redirects, submit sitemap in Search Console same day.
7. **Honest architect's note:** GoDaddy shared hosting lacks a CDN and HTTP/3; budgets in §17 absorb this (tiny payloads beat slow edges). If TTFB from GoDaddy measures poorly in QA (>800ms for Indian users), the zero-rework escape hatch is putting **Cloudflare free tier** in front via DNS — no site changes needed. Flagged now to prevent launch-week surprises.

---

## Build-phase decisions now closed
- Form backend: **Web3Forms** ✅  | FAB pattern: **single expandable FAB** ✅ (confirm in wireframes) | Remaining open: canonical host (www/non-www), analytics choice (GA4 vs Plausible), PDF gating.

*Next phase consumes this document: low-fi wireframes for Home, Service, Training, Contact templates.*
