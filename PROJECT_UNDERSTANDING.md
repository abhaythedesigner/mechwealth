# MECHWEALTH — Project Understanding

**Document status:** Validation & understanding record, generated 2026-06-12 from the authoritative sources:
`project-docs/` (Information Architecture v1, Frontend Architecture v1, Design Token Specification v1, Contact Page Content Spec v1, 8 corrected source documents) and `src/content/en/` (9 populated content files).

---

## 1. Business Understanding

MECHWEALTH is a **solo-founder financial services practice** run by Kirankumar K (MTech, Mechanical Engineering, VTU) in Vijayapura, Karnataka, serving clients across India online. The business model is **consultation-first**: every conversion path leads to a human conversation with the founder, never to a self-serve transaction. Transactions and enrolments complete only through official regulated platforms after a one-to-one suitability discussion.

Five revenue lines, each backed by a specific registration:

| Service | Registration | Revenue model |
|---|---|---|
| Mutual fund distribution | AMFI ARN-195327 | Commission from AMCs (regular-plan expense ratio) |
| Demat & trading accounts | IIFL Authorised Person (AP ID pending) | Share of brokerage from IIFL |
| Life insurance | ICICI Prudential Life agent (code pending) | Commission per IRDAI rules |
| Health/general insurance | RenewBuy POSP (IRDAI no. pending) | Commission per IRDAI rules |
| Technical analysis training | MECHWEALTH Trading Academy | Direct course fees (₹4,999–₹49,999) |

**Compliance posture is the defining business constraint.** The founder is NOT a SEBI-registered Investment Advisor or Research Analyst. The entire content corpus is written to stay inside distributor/agent/educator boundaries: no scheme names, no return figures, no profit promises, no "advisor/advice/financial planning" vocabulary, commission disclosure everywhere, education explicitly separated from advice.

## 2. Brand Understanding

- **Brand:** MECHWEALTH (single brand across all surfaces). **Tagline:** "Engineering Precision. Wealth Outcomes."
- **Positioning:** an engineer's systematic, process-driven approach to money — "Blueprint, but Human" (approved design direction A+B hybrid). Honesty-as-feature: disclaimers are first-class design components, not fine print.
- **Voice:** first-person founder voice, plain language, no jargon, no pressure, no hype. Kannada-equal, not Kannada-afterthought.
- **Visual identity (from Token Spec):** Blueprint Navy `#1F4E5F` primary, Signal Amber `#E8A13D` reserved exclusively for CTAs, Warm Paper `#FAF8F4` background, Noto super-family across Latin/Kannada scripts, blueprint grid/rule-line motifs, pill buttons, minimal shadows, no emoji in UI, light theme only at launch.
- **Audience devices:** budget Android on 4G is the primary design canvas (360px first).

## 3. Content Inventory

### Populated (verbatim-extracted from approved corrected documents) — `src/content/en/`

| File | Source document | Status |
|---|---|---|
| `home.json` | Website Structure + About + IA | ✅ Complete (no approved homepage FAQ — empty by design; SEO keyword flagged `[to be confirmed]`, recommendations delivered separately) |
| `about.json` | 2_About_CORRECTED | ✅ Complete |
| `demat.json` | 3_Services_Demat_Trading_CORRECTED | ✅ Complete |
| `mutual-funds.json` | 4_Services_Mutual_Fund_CORRECTED | ✅ Complete |
| `insurance.json` | 5_Services_Life_Health_Insurance_CORRECTED | ✅ Complete |
| `physical-shares.json` | 6_Services_Physical_Share_Dematerialisation_CORRECTED | ✅ Complete |
| `iepf.json` | 7_Services_IEPF_Claim_CORRECTED | ✅ Complete |
| `training.json` | 8_Technical_Analysis_Training_CORRECTED | ✅ Complete |
| `contact.json` | Contact Page Content Spec v1 | ✅ Complete (all 14 sections) |

Shared schema per file: `page` (slug, template, breadcrumb, source, compliance notes) · `seo` (title ≤60, description ≤155, target keyword) · `hero` · typed `sections` (richText / bulletList / steps / table / serviceCards / leadForm / contactCards / etc.) · `faqs` · `disclosures` (canonical Notice text) · `cta` (primary/secondary/tertiary per IA §8) · `whatsappPrefill` on service pages.

### Not yet authored (required by IA, no approved source copy exists)

- **Services hub page** (`/services/`) — no source document
- **Resources hub** (`/resources/`) + **5 seed articles** (IA §14)
- **4 legal pages** — Disclaimer, Privacy Policy (DPDP Act 2023), Terms of Use, Refund & Cancellation Policy
- **Thank-you page**, **404 page** copy
- **All Kannada content** (`src/content/kn/` — full-parity launch rule; legal disclaimers must be professionally translated)
- **UI strings** (`ui.json` per locale: nav, form labels, errors, buttons)
- **Shared site data** (`site.json`: NAP, credentials, URLs)
- **Chatbot decision trees** (`chatbot/en.json`, `kn.json` — ~30–40 nodes)
- **Downloadable assets:** candlestick PDF, demat checklist, IEPF checklist, founder vCard

## 4. Page Inventory (from IA §1–2)

26 unique pages × 2 languages ≈ **52 URLs at launch**:

| Tier | Pages |
|---|---|
| T1 (build first) | Home, IEPF Claims, Physical Shares, Demat, Contact |
| T2 | Mutual Funds, Insurance, Training |
| T3 | About, Services hub, Resources hub, 5 articles |
| T4 | 4 legal pages, 404, Thank-you, HTML sitemap |

URL pattern: EN at root (`/services/iepf-claim-assistance/`), KN mirrored at `/kn/...` with identical English slugs; Hindi mounts later at `/hi/` with zero restructuring.

## 5. User Journeys (IA §5)

- **J1 First-time investor (25–35, mobile, EN/KN):** search → Demat page → 3-step process → WhatsApp. Needs: WhatsApp FAB + process above the fold.
- **J2 Family protector (30–45):** Home → Insurance → free needs review → form → call. Needs: review-framing CTA, never "buy."
- **J3 Heir with old certificates (50+, desktop, calls):** search/article → Physical Shares or IEPF → phone call. Needs: visible phone number without scrolling, large text.
- **J4 Aspiring trader (20–35):** social → Training → free webinar/PDF → later enrols. Needs: free-resource capture before the paid ask.
- **J5 Kannada-first user:** any EN page → "ಕನ್ನಡ" switcher → same page in KN. Rule: per-page language mapping, never to KN home.

## 6. Conversion Strategy (IA §6–8)

Primary conversions are all human contact: **P1 WhatsApp** (pre-filled per page — highest expected volume), **P2 phone**, **P3 Calendly booking** (single embed at `/contact/#book`, click-to-load), **P4 lead form** (Web3Forms, 4–5 fields + unchecked consent box → thank-you page = the tracking event). Secondary: free downloads, webinar registration, chatbot→handoff, article→service links.

CTA hierarchy is locked per page (IA §8) and already encoded in the content files. Global rules: one amber primary per screen; WhatsApp green only on WhatsApp actions; **no cold "buy/enrol" CTA anywhere** — course payment appears only after syllabus + disclaimers.

## 7. Accessibility Requirements

WCAG 2.1 AA, verified pairings in Token Spec §14 (all pass; amber-as-text and white-on-WhatsApp-green prohibited). Beyond contrast: 2px amber focus ring on everything interactive; underlined links; 44×44px touch targets; visible labels (no placeholder-as-label); correct `lang` per locale (KN screen-reader pronunciation); semantic heading order (one H1; H2 sections; H3 FAQs — already structured in content); accordions/chatbot keyboard-operable; `prefers-reduced-motion` honored; alt text mandatory (build fails without it); skip-link first in DOM. QA: axe-core scan, manual keyboard pass, TalkBack on Android, 200% zoom, KN pronunciation check.

## 8. SEO Requirements

- One keyword per page in title/H1/first paragraph/slug (SEO blocks already in content files); titles ≤60 chars, descriptions ≤155.
- FAQ schema on every service page **generated from the same array that renders the visible accordion** (structural compliance guarantee).
- Schema map (IA §15): LocalBusiness(FinancialService) sitewide; WebSite (home); Person (about); Service+FAQPage+BreadcrumbList (services); Course ×5 (training); Article; ContactPage. No review/rating schema until real consented reviews exist.
- hreflang pairs + `x-default`→EN on every page; single `sitemap.xml` with alternates; thank-you/404 `noindex`; robots.txt allow-all.
- NAP consistency: MECHWEALTH, Vijayapura, 8660765416 — must match Google Business Profile exactly.
- Performance is SEO: budgets in §9 below are hard gates.

## 9. Technical Architecture Summary

- **Stack:** Astro v4+ static output, vanilla CSS custom properties (tokens 1:1), ≤3 vanilla-JS islands (nav, chatbot, lazy-embed loader), no frameworks, no CMS.
- **Content model:** all editable text in `src/content/{en,kn}/` (solo-owner rule: never edit components). *Recorded deviation:* Frontend Arch §3 anticipated Markdown collections; the repo uses **JSON-per-page**, which maps cleanly to Astro data collections and suits the highly structured section/table/FAQ content better. Treat JSON as the standing decision.
- **Integrations:** Web3Forms (forms — decision closed), Calendly (click-to-load), WhatsApp `wa.me` plain links (zero JS), rule-based JSON chatbot (no AI, no backend), GA4-or-Plausible (open decision, consent-gated).
- **Performance budget (hard gates):** LCP <2.5s, CLS <0.05, INP <200ms, HTML <45 KB, CSS <35 KB, initial JS <15 KB, fonts <220 KB/language, page <450 KB, **zero third-party requests on load**, Lighthouse ≥95 perf / 100 a11y-SEO-BP on T1 pages. Enforced via Lighthouse CI failing the build.
- **Hosting/deploy:** GoDaddy cPanel static hosting; GitHub Actions → build → Lighthouse CI → FTPS deploy to `public_html/`; `.htaccess` for HTTPS/canonical 301s, 404, compression, caching, security headers; staging subdomain on `develop`; Cloudflare free tier is the pre-approved escape hatch if GoDaddy TTFB >800ms.

## 10. Risks and Assumptions

| # | Risk / Assumption | Impact | Mitigation |
|---|---|---|---|
| R1 | GoDaddy shared hosting TTFB may be slow for Indian users | Core Web Vitals / SEO | Measured in QA; Cloudflare DNS-level fix pre-approved (zero rework) |
| R2 | Dual insurance engagement (ICICI agency + RenewBuy POSP) may not be permitted under IRDAI rules | Insurance page cannot publish both | Written confirmation required **before** publishing — explicit action item in two source docs |
| R3 | Kannada translation quality (especially legal text) | Compliance + brand | Professional translation mandated; machine translation explicitly prohibited |
| R4 | Solo owner maintainability | Site rots after launch | All text in content files; chatbot is editable JSON; content edits via GitHub web UI deploy automatically |
| R5 | Skeleton drift: current `src/` placeholder tree (from project setup) differs from Frontend Arch §3 (e.g., `styles/global.css` vs `tokens.css`/`base.css`; no `ServiceLayout`) | Confusion at build start | Implementation plan Phase 0 realigns the skeleton to Frontend Arch before any code |
| A1 | Assumption: JSON content files are accepted in place of Markdown collections | — | Recorded above; reverse before Phase 1 if rejected |
| A2 | Assumption: emoji in Contact spec card labels ("📞 Call me") yields to Token Spec "no emoji in UI" rule | — | Content files already store emoji-free labels; icons rendered via Lucide instead |
| A3 | Assumption: homepage SEO metadata recommendations (delivered 2026-06-12) will be approved and applied to `home.json` | SEO | Pending owner sign-off |

## 11. Missing Information

1. **Credential numbers:** IIFL AP ID, IIFL SEBI registration number, ICICI Prudential agent code, IRDAI POSP number — placeholders `[to be added]` / `[###]` appear in about, demat, insurance, contact files and the footer credentials strip.
2. **Office street address + PIN** (contact page, NAP, LocalBusiness schema, Google Business Profile).
3. **Canonical email:** source docs say `mechwealth26@gmail.com`; Contact spec says `info@mechwealth.in`. One must be chosen and the professional inbox confirmed.
4. **Homepage focus keyword** decision (and resolution of the About-page keyword collision on "financial services Vijayapura").
5. **Trainer experience/student counts** — publish only with verifiable records (currently bracketed out).
6. **Canonical host** (www vs non-www) — needed for `.htaccess`, sitemap, schema.
7. **Analytics choice** (GA4 vs Plausible).
8. **PDF gating decision** (candlestick guide gated or not — affects thank-you variants).
9. **Assets that don't exist yet:** founder photography per Photography spec, credential scans, 3 PDFs, vCard, logo files, favicon set.
10. **Account setups:** Web3Forms key, Calendly event type, WhatsApp Business profile, Google Business Profile.

## 12. Launch Blockers

Ordered by lead time (start the slow ones now):

1. **IRDAI dual-engagement written confirmation** from ICICI Prudential Life and RenewBuy — blocks the Insurance page as written. *(External dependency, unknown duration.)*
2. **Professional Kannada translation** of all content including legal disclaimers — blocks the entire `/kn/` tree (full-parity launch rule). *(Cannot start for legal pages until #4.)*
3. **All four credential numbers** — blocks the global footer on every page, plus four content files.
4. **Legal page content** (Disclaimer, Privacy/DPDP, Terms, Refund) — mandated pages with no source copy; Refund Policy is referenced by the Training page.
5. **Office address + PIN and email decision** — blocks Contact page, NAP/schema, Google Business Profile.
6. **Founder photography** — Contact and About heroes specify real founder photos; stock is explicitly prohibited.
7. **Download PDFs + vCard** — Training secondary CTA and Contact "Save My Contact" point at files that don't exist.
8. **Services hub + resources/articles copy** — IA-mandated pages with no approved content.
9. **Third-party accounts** (Web3Forms, Calendly, WhatsApp Business) — block forms, booking, and the FAB's pre-fill targets.
10. **Domain/host decisions** (canonical host, TLS verification on GoDaddy).
