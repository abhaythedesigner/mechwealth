# MECHWEALTH Website

Static bilingual (English + Kannada) website built with **Astro**, deployed as plain static files to **GoDaddy hosting**. No CMS — all content lives in version-controlled JSON/Markdown files.

> **Status:** Project skeleton only. All files are empty placeholders — no code implemented yet.

## Top-Level Structure

```
project-docs/   Planning & architecture documentation (not deployed)
src/            Astro source code (pages, components, content, styles)
public/         Files copied as-is to the built site (images, downloads, fonts)
assets/         Raw working files (source images, documents, design files — not deployed)
```

## 1. Content Architecture

Content is separated from presentation. Pages stay thin; text lives in JSON per language.

```
src/content/
├── en/                 English page content (home.json, about.json, services.json, contact.json, downloads.json)
└── kn/                 Kannada page content (mirrors en/ file-for-file)

src/i18n/
├── ui.en.json          UI strings (nav labels, buttons, footer) — English
├── ui.kn.json          UI strings — Kannada
└── utils.ts            Helpers: detect language from URL, look up translations
```

**URL strategy:** English is the default at the root (`/`, `/about`), Kannada is prefixed (`/kn/`, `/kn/about`). Every English page has a Kannada twin in `src/pages/kn/`.

See [project-docs/content-architecture.md](project-docs/content-architecture.md).

## 2. Component Architecture

```
src/layouts/
├── BaseLayout.astro    HTML shell: <head>, SEO, fonts, global styles
└── PageLayout.astro    BaseLayout + Header + Footer wrapper

src/components/
├── common/             Site-wide chrome: Header, Footer, Navigation, LanguageSwitcher, SEO
├── sections/           Page sections: Hero, Services, About, ContactForm, DownloadList
└── ui/                 Small reusable primitives: Button, Card, Icon
```

Rule of thumb: `pages` compose `sections`, `sections` compose `ui`, `common` appears on every page via layouts. All components receive content as props — no hardcoded text.

See [project-docs/component-architecture.md](project-docs/component-architecture.md).

## 3. Style Architecture

Plain CSS with custom properties (no framework dependency assumed yet).

```
src/styles/
├── variables.css       Design tokens: colors, spacing, breakpoints, font stacks
├── typography.css      Type scale; includes Kannada font handling (e.g. Noto Sans Kannada)
├── global.css          Reset + base element styles; imports the others
├── components.css      Shared component patterns
└── utilities.css       Helper classes (spacing, visibility, alignment)
```

Component-specific styles go in scoped `<style>` blocks inside each `.astro` file; these files cover everything global.

See [project-docs/style-architecture.md](project-docs/style-architecture.md).

## 4. Image Architecture

```
public/images/          Optimized, web-ready images (deployed as-is)
├── logo/               Brand marks (SVG preferred)
├── hero/               Banner/hero imagery
├── products/           Product & service photos
├── team/               People photos
└── icons/              Standalone icons not inlined as SVG

assets/source-images/   Originals (PSD, RAW, full-res) — never deployed
```

Workflow: originals go in `assets/source-images/`, exported/compressed versions (WebP/AVIF + fallbacks) go in `public/images/`. Naming: `kebab-case`, descriptive (`hero-factory-floor.webp`).

See [project-docs/image-architecture.md](project-docs/image-architecture.md).

## 5. Download Architecture

User-downloadable documents served directly from the static host:

```
public/downloads/
├── brochures/          Company/marketing brochures (PDF)
├── catalogues/         Product catalogues (PDF)
└── forms/              Forms users can download and fill

assets/source-documents/  Editable originals (DOCX, INDD) — never deployed
```

The Downloads page (`src/pages/downloads.astro` + `/kn/downloads.astro`) lists these files via `src/content/{en,kn}/downloads.json`, so adding a file = drop the PDF in + add one JSON entry.

See [project-docs/download-architecture.md](project-docs/download-architecture.md).

## Project Docs

```
project-docs/
├── content-architecture.md
├── component-architecture.md
├── style-architecture.md
├── image-architecture.md
├── download-architecture.md
└── deployment-godaddy.md    Build (`astro build` → dist/) and FTP/cPanel upload notes
```

## Root Config Files (placeholders)

- `astro.config.mjs` — Astro config (site URL, i18n routing)
- `package.json` — dependencies & scripts
- `tsconfig.json` — TypeScript config
- `.gitignore` — node_modules, dist, etc.

## Deployment (GoDaddy)

Astro builds to a fully static `dist/` folder. Deployment is uploading `dist/` contents to GoDaddy's web root (`public_html/`) via FTP or cPanel File Manager — no server runtime needed. Details to be documented in [project-docs/deployment-godaddy.md](project-docs/deployment-godaddy.md).
