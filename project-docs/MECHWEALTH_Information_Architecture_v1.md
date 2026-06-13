# MECHWEALTH Information Architecture Specification
**Version 1.0 — builds on approved Content v1, Brand Foundation, Design Tokens v1**
Targets: static site, GoDaddy hosting, no CMS, EN + KN at launch (HI fast-follow), mobile-first, WCAG 2.1 AA, SEO-first.

> **Hosting change note (Netlify → GoDaddy):** static architecture is unaffected, but forms can no longer use Netlify Forms. Decision required in build phase: (a) third-party form endpoint (Web3Forms / Formspree free tier — recommended, keeps site fully static), or (b) GoDaddy PHP mail script. IA below is agnostic; all form behavior is identical to the user.

---

## 1. Final Sitemap

```
Home
├── About
├── Services (hub page)
│   ├── Demat & Trading Account
│   ├── Mutual Funds
│   ├── Life & Health Insurance
│   ├── Physical Share Services
│   └── IEPF Claims
├── Training (Technical Analysis)
├── Resources (hub)
│   ├── Articles (5 seed articles at launch — see §14)
│   ├── Free Downloads (candlestick PDF, demat checklist, IEPF document checklist)
│   └── Calculators [phase 2 — SIP calculator]
├── Contact / Book a Call
├── Legal
│   ├── Disclaimer
│   ├── Privacy Policy
│   ├── Terms of Use
│   └── Refund & Cancellation Policy
└── System pages: 404, Thank-You (post-form), Sitemap (HTML)
```
Total at launch: 14 content pages + 5 articles + 4 legal + 3 system = **26 URLs × 2 languages ≈ 52 URLs**.

---

## 2. URL Structure

Rules: lowercase, hyphenated, no trailing parameters, no dates in slugs, English slugs for both languages (Kannada-slug URLs hurt shareability on WhatsApp and add maintenance cost — `lang` attribute and hreflang carry the language signal).

| Page | EN | KN |
|---|---|---|
| Home | `/` | `/kn/` |
| About | `/about/` | `/kn/about/` |
| Services hub | `/services/` | `/kn/services/` |
| Demat | `/services/demat-trading-account/` | `/kn/services/demat-trading-account/` |
| Mutual funds | `/services/mutual-fund-distributor/` | `/kn/services/mutual-fund-distributor/` |
| Insurance | `/services/life-health-insurance/` | `/kn/services/life-health-insurance/` |
| Physical shares | `/services/physical-share-dematerialisation/` | `/kn/...` |
| IEPF | `/services/iepf-claim-assistance/` | `/kn/...` |
| Training | `/training/technical-analysis-course/` | `/kn/...` |
| Resources | `/resources/` | `/kn/resources/` |
| Articles | `/resources/articles/<slug>/` | `/kn/resources/articles/<slug>/` |
| Contact | `/contact/` | `/kn/contact/` |
| Legal | `/legal/disclaimer/` etc. | `/kn/legal/...` |

Hindi later mounts at `/hi/` with zero restructuring.

---

## 3. Navigation Architecture

Three navigation systems, strictly separated:
1. **Primary (header):** task navigation — the 6 items in §10. Maximum 6; never grows.
2. **Contextual (in-page):** cross-links inside content (related services, "see IEPF page"), breadcrumbs on all non-home pages (`Home › Services › IEPF Claims`) with BreadcrumbList schema.
3. **Utility (footer):** exhaustive — every page reachable from the footer (see §11). Rule: **every page reachable within 2 clicks from Home; no orphan pages.**

Mobile: hamburger opens a full-screen panel; Services expands inline (accordion, not flyout); language switcher and the two conversion actions (Call, WhatsApp) pinned at panel bottom. All keyboard/screen-reader operable per token spec.

---

## 4. Page Hierarchy

| Level | Pages | Role |
|---|---|---|
| L0 | Home | Route traffic to the right service in one screen |
| L1 | About, Services hub, Training, Resources, Contact | Orientation + conversion |
| L2 | 5 service pages | **The money pages** — deepest content, strongest CTAs, primary SEO targets |
| L2 | Articles | SEO entry doors feeding L2 |
| L3 | Legal, downloads, thank-you | Trust + utility |

Heading discipline: one H1 per page (the keyword-bearing title from the content docs), H2 sections, H3 FAQ questions — already structured this way in approved content.

---

## 5. User Journeys (primary personas)

**J1 — First-time investor (25–35, mobile, EN/KN):** Google "open demat account vijayapura" → Demat page → reads 3-step process → WhatsApp tap → call-back. *IA need: WhatsApp FAB + process section above the fold on mobile.*

**J2 — Family protector (30–45):** Home → Insurance page → "free insurance review" → form → call. *IA need: needs-review framing in the page's first CTA, not "buy."*

**J3 — Heir with old certificates (50+, often desktop, may arrive via article):** Google "father's old share certificates what to do" → Article → Physical Shares or IEPF page → phone call (this persona calls, not forms). *IA need: phone number visible without scrolling; large text; article→service links.*

**J4 — Aspiring trader (20–35):** Instagram/YouTube → Training page → free webinar/PDF → later enrols. *IA need: free-resource capture path before the paid ask.*

**J5 — Kannada-first user (any age):** lands on EN page → sees "ಕನ್ನಡ" in header → switches → same page in KN (switcher maps to the equivalent page, never to KN home). *IA rule: per-page language mapping is mandatory.*

---

## 6. Primary Conversion Paths

All primary conversions are **human contact** (the business model is consultation-first):
- **P1 WhatsApp chat** — FAB sitewide + inline CTAs. Pre-filled message per page (e.g., "Hi, I want help with IEPF claims"). Highest expected volume.
- **P2 Phone call** — `tel:` links; header (mobile) + every page's contact block.
- **P3 Book a Call (Calendly)** — `/contact/` embed + "Book Free Consultation" CTAs on service pages. Lazy-loaded on interaction per performance budget.
- **P4 Lead form** — short form on Contact and each service page (4–5 fields + consent) → thank-you page (enables conversion tracking).

## 7. Secondary Conversion Paths
- **S1 Free download** (PDF/checklists) — soft capture, especially Training and IEPF audiences.
- **S2 Free webinar registration** (Training).
- **S3 Chatbot → handoff** — the rule-based bot's every branch terminates in P1/P2/P3 (the bot never dead-ends and never answers product-advice questions; compliance branch: "I can't recommend schemes — let's talk one-to-one").
- **S4 Article → service page** — every article ends with one contextual service CTA.

---

## 8. CTA Hierarchy

Per token spec: one amber primary per screen, outline secondary, underlined-link tertiary.

| Page | Primary (amber) | Secondary (outline) | Tertiary |
|---|---|---|---|
| Home | Book Free Consultation | WhatsApp Me | Explore services (cards) |
| Demat | Open Your Account – Talk to Me | WhatsApp | Documents checklist link |
| Mutual funds | Start with a Free 15-min Call | WhatsApp | "How I work" anchor |
| Insurance | Get Your Free Insurance Review | WhatsApp | Claim-support anchor |
| Physical shares / IEPF | Get Free Guidance | WhatsApp | Self-check steps (IEPF: iepf.gov.in link) |
| Training | Book Free 15-min Call (fit check) | Download Free PDF | Course syllabus anchors |
| About / Articles | Contact page link | WhatsApp | Related service |
| Contact | Calendly embed (is the page) | Form | tel:/mailto: |

Global rule: **no "Buy/Enroll-and-pay" as a cold first CTA anywhere** — consultation-first protects both conversion quality and compliance posture. Course payment links appear only after the syllabus + disclaimer sections on the Training page.

---

## 9. Internal Linking Strategy

- **Hub-and-spoke:** Services hub links to all 5 service pages; each service page links back to hub + 2 sibling services max (related, not all).
- **The natural service chain is linked contextually:** Physical Shares ↔ IEPF (inheritance overlap), Physical Shares → Demat (demat needed to dematerialise), Training → Demat (account for practice — clearly optional), Mutual Funds ↔ Insurance (protection-first messaging).
- **Articles → one target service page each** with keyword-bearing anchor text ("convert physical shares to demat"), never "click here."
- **Footer = flat sitemap** (every page) so crawl depth ≤ 2 sitewide.
- Disclaimers on every page link to `/legal/disclaimer/`.
- EN↔KN equivalents linked via hreflang + the visible switcher (counts as bidirectional language linking).

---

## 10. Header Navigation Structure

`[Logo] Home | About | Services ▾ | Training | Resources | Contact   [English | ಕನ್ನಡ]  [📞 8660765416 — mobile: icon]`

- Services dropdown lists the 5 pages with one-line plain-language descriptors.
- Sticky on scroll (shadow.2), height ≤ 64px.
- Phone number visible in header on mobile (persona J3 requirement).
- Skip-to-content link first in DOM (WCAG).

## 11. Footer Structure

Four columns (stacked on mobile), navy.900 inverse:
1. **Brand:** logo, one-line positioning, Vijayapura address, hours, phone, email (NAP — exact match with Google Business Profile).
2. **Services:** all 5 + Training.
3. **Resources & Company:** About, Articles, Downloads, Contact, HTML sitemap.
4. **Legal:** Disclaimer, Privacy, Terms, Refund Policy.

**Credentials strip (full-width, above copyright, non-removable per component principles):** "AMFI ARN-195327 | IIFL Authorised Person ID [###] | IRDAI POSP No. [###] | ICICI Prudential Life Agent Code [###]" + one-line risk disclaimer + "Insurance is the subject matter of solicitation."

---

## 12. Language Architecture (EN + KN)

- `/` = English (default), `/kn/` = Kannada mirror; identical structure, per-page mapping.
- `<html lang="en">` / `lang="kn"`; hreflang pairs on every page including self-reference + `x-default` → EN.
- Switcher: text-labeled in header ("English | ಕನ್ನಡ"), maps to the equivalent page; if a KN page is ever missing (e.g., a new article pre-translation), switcher links to KN home with a notice — **but the launch rule is full parity for all core pages**.
- Translated per language: all visible content, meta titles/descriptions, image alt text, form labels/errors, chatbot script, schema text fields. Shared: slugs, structured data IDs, media files.
- No browser-language auto-redirects (breaks shared WhatsApp links and confuses crawlers); the choice is always the user's.
- Hindi `/hi/` is an additive mount later — zero refactoring by design.

---

## 13. Resources Architecture

`/resources/` is a simple hub with three blocks: **Articles** (list, newest first, no pagination needed until >12), **Free Downloads** (each download = small card → direct PDF; optional name/phone gate ONLY on the candlestick PDF as the Training soft-capture; checklists ungated — trust first), **Calculators** (phase-2 placeholder hidden at launch). Each PDF lives at `/downloads/<name>.pdf`, linked—not orphaned—so crawlers index them.

## 14. Blog / Articles Recommendation

Launch with **5 seed articles** targeting the underserved-keyword goldmine (each maps to a journey + service page):

1. "Found old share certificates? Here's what they're worth and what to do" → Physical Shares (J3)
2. "How to check unclaimed shares and dividends in IEPF — step-by-step" → IEPF
3. "Demat account explained for complete beginners (and how to open one)" → Demat (J1)
4. "SIP for beginners: how ₹500 a month works" → Mutual Funds (compliance-safe: concepts only, no schemes)
5. "Term insurance vs traditional policies: a plain-language guide" → Insurance (J2)

Cadence after launch: 1–2/month is enough; consistency beats volume. Articles follow the same compliance rules as service pages (no schemes, no return promises). KN translations of at least articles 1–3 at launch (they serve the most Kannada-first personas).

---

## 15. Schema Mapping by Page (JSON-LD)

| Page | Schema types |
|---|---|
| All pages | `LocalBusiness` (type `FinancialService`) in site shell — name, NAP, geo, hours, sameAs |
| Home | + `WebSite` |
| About | + `Person` (Kirankumar K, credentials, worksFor) |
| Each service page | + `Service` (provider → LocalBusiness) + `FAQPage` (from the FAQ sections) + `BreadcrumbList` |
| Training | + `Course` ×5 (each program; provider, offers with price/INR) + `FAQPage` + `BreadcrumbList` |
| Articles | + `Article` (author → Person) + `BreadcrumbList` |
| Contact | + `ContactPage` |
| Legal | `WebPage` only |

Rules: schema content must mirror visible page content exactly (no schema-only claims); KN pages carry translated text fields with `inLanguage: "kn"`; no `AggregateRating`/review schema until real, consented reviews exist.

## 16. Search Console / Sitemap Structure

- Single `sitemap.xml` at root listing **all EN + KN URLs** with `<xhtml:link rel="alternate" hreflang>` entries per URL (the multilingual-correct pattern). Split into an index (`sitemap-en.xml`, `sitemap-kn.xml`) only if URLs ever exceed ~500 — not needed now.
- Exclude: thank-you page, 404 (`noindex` both).
- `robots.txt`: allow all, sitemap reference.
- Search Console: verify the domain property (covers both language paths); submit sitemap at launch; monitor coverage + Core Web Vitals reports in the 30-day post-launch checklist.
- One canonical host decision before DNS: `https://www.mechwealth.in` vs non-www — pick one, 301 the other (configure in GoDaddy).

## 17. Page Prioritization

Build/QA/SEO effort allocated in this order:

| Tier | Pages | Why |
|---|---|---|
| **T1** | Home, IEPF, Physical Shares, Demat, Contact | IEPF + Physical Shares are the low-competition SEO wedge; Demat is the volume service; Home routes everything; Contact converts everything |
| **T2** | Mutual Funds, Insurance, Training | High value, but MF/Insurance keywords are competitive (these win via local + Kannada) and Training has its own social traffic |
| **T3** | About, Resources hub, 5 articles | Trust + SEO feeders |
| **T4** | Legal, system pages | Mandatory but templated |

Sitemap `<priority>`: T1 = 1.0/0.9, T2 = 0.8, T3 = 0.6, T4 = 0.3 (advisory only, but keeps intent documented).

---

## Decisions this document surfaces for the build phase
1. Form backend (Web3Forms/Formspree vs GoDaddy PHP) — recommend Web3Forms to stay fully static.
2. Canonical host (www vs non-www).
3. Chatbot placement resolution (single FAB with two actions vs two FABs) — to be settled in wireframes per Component Principle 6.
4. Whether the candlestick PDF is gated (recommended) — affects thank-you-page variants.

*Next phase consumes this document: low-fi wireframes for the four core templates (Home, Service page, Training, Contact).*
