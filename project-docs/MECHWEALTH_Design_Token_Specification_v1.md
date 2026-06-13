# MECHWEALTH Design Token Specification
**Version 1.0 — Approved Direction: A+B Hybrid ("Blueprint, but Human")**
Scope: tokens and rules only. No UI designs. Targets: Netlify static hosting, mobile-first, budget Android on 4G, WCAG 2.1 AA, EN/KN (HI fast-follow).

---

## 1. Core Color Palette (exact hex)

| Token | Hex | Name | Role |
|---|---|---|---|
| `color.navy.900` | `#122B36` | Ink Navy | Darkest navy — footer bg, hero overlays |
| `color.navy.700` | `#1F4E5F` | Blueprint Navy | **Primary brand color** — headings, primary buttons, links |
| `color.navy.500` | `#3A7186` | Slate Blue | Secondary UI, hover states, info accents |
| `color.navy.100` | `#DCE8ED` | Blueprint Tint | Section bands, table header tints, subtle fills |
| `color.amber.600` | `#B97A1E` | Deep Amber | Amber borders, focus rings on light bg |
| `color.amber.500` | `#E8A13D` | Signal Amber | **CTA fill color** (with ink text) — calls, WhatsApp prompts, enrol |
| `color.amber.100` | `#FFF6E3` | Sand | Disclaimer/notice panel background |
| `color.green.600` | `#2F7A5B` | Steady Green | Success states, "verified/registered" badges |
| `color.green.wa` | `#1FAF5F` | WhatsApp Green | WhatsApp buttons ONLY (with white icon + ink-on-white label variant) |
| `color.ink.900` | `#1C2B33` | Ink | Primary body text |
| `color.ink.600` | `#4A5C66` | Ink Soft | Secondary text, captions, labels |
| `color.line.300` | `#D8E0E4` | Hairline | Borders, dividers, blueprint rule-lines |
| `color.paper.50` | `#FAF8F4` | Warm Paper | **Default page background** |
| `color.surface.0` | `#FFFFFF` | Surface | Cards, form fields, tables |
| `color.error.600` | `#B3261E` | Error Red | Form errors ONLY — never decorative, never disclaimers |

**Rationale.** Blueprint Navy `#1F4E5F` carries the engineering identity (it is already the heading color in the approved content documents — continuity for free). Warm Paper instead of pure white delivers Direction B's warmth and reduces glare on cheap LCD panels. Signal Amber is the single warm accent reserved for actions, so the eye learns "amber = do something." Red is quarantined to errors because the brand is "steady" — red disclaimers signal danger and contradict positioning.

### Blueprint motif tokens
- `motif.grid`: Blueprint Navy at **6% opacity**, 24px grid — allowed only on hero/section backgrounds, never behind body text.
- `motif.rule`: 1px `color.line.300` horizontal rules with a 4px `color.amber.500` tick at the left end — the signature "drafting line."

---

## 2. Semantic Color System

| Semantic token | Maps to | Usage rule |
|---|---|---|
| `bg.page` | paper.50 | Default background |
| `bg.surface` | surface.0 | Cards, inputs, tables |
| `bg.band` | navy.100 | Alternating section bands |
| `bg.inverse` | navy.900 | Footer, hero variant |
| `bg.notice` | amber.100 + 3px left border amber.600 | Disclaimers, compliance notes |
| `text.primary` | ink.900 | Body text |
| `text.secondary` | ink.600 | Captions, meta, helper text |
| `text.heading` | navy.700 | H1–H3 |
| `text.inverse` | `#F4F7F8` | Text on navy.900 / navy.700 |
| `text.link` | navy.700, underlined | Links are always underlined in body copy (accessibility: never color-only) |
| `action.primary.bg / .text` | amber.500 / ink.900 | Primary CTA |
| `action.secondary.bg / .border / .text` | transparent / navy.700 / navy.700 | Secondary (outline) button |
| `action.whatsapp.bg / .text` | green.wa / `#FFFFFF` (icon) with adjacent ink label | WhatsApp actions only |
| `state.focus` | 2px outline amber.600 + 2px offset | All interactive elements, all themes |
| `state.success / .error` | green.600 / error.600 | Form feedback |
| `state.disabled` | line.300 bg, ink.600 text | Disabled controls |

**Hard rules:** Amber is never used as text color on light backgrounds (fails contrast — see §14). WhatsApp green is never reused for anything else. Disclaimer panels always use `bg.notice`, sitewide, no exceptions.

---

## 3. Typography System

**Strategy: one super-family — Noto — across all scripts.** This guarantees Kannada and Hindi look first-class, not fallback. Premium is achieved through weight contrast and spacing discipline, not exotic typefaces.

| Token | Family stack |
|---|---|
| `font.body` | `"Noto Sans", "Noto Sans Kannada", "Noto Sans Devanagari", system-ui, sans-serif` |
| `font.display` | Same stack, weight 700 + tighter letter-spacing (-0.01em Latin only; never negative-track Kannada/Devanagari) |
| `font.numeric` | Noto Sans with `tabular-nums` feature — fees, timelines, tables |

Weights loaded: **400, 500, 700 only** (three weights × three scripts = six subset files max at launch; Devanagari deferred to Hindi phase = four files at launch).

**Performance spec (budget-Android requirement):** self-hosted WOFF2, unicode-range subsets per script, `font-display: swap`, preload only the Latin 400/700 files; total font payload target **< 220 KB** at EN/KN launch. No icon fonts (see §11).

---

## 4. Font Pairings

Single-family system; pairing is achieved by **role contrast**:
- **Display:** Noto Sans 700, navy.700, line-height 1.2 (Latin) / 1.35 (Kannada — taller script needs more leading)
- **Body:** Noto Sans 400, ink.900, line-height 1.65
- **Labels/overlines:** Noto Sans 500, ink.600, letter-spacing +0.06em, uppercase Latin only (never force-uppercase Kannada)
- **Optional phase-2 flourish:** Noto Serif 600 for pull-quotes on About/IEPF pages only (Modern-Heritage borrow). Not loaded at launch.

**Rationale:** every additional family costs ~60–120 KB ×3 scripts and risks mismatched Kannada rendering. One family = fast, consistent, multilingual-safe.

---

## 5. Font Scale (mobile / tablet / desktop)

Base 16px. Ratio 1.2 (mobile) → 1.25 (desktop), fluid between breakpoints.

| Token | Mobile (≥360) | Tablet (≥768) | Desktop (≥1024) | Weight / LH |
|---|---|---|---|---|
| `text.display` (H1) | 28px | 34px | 40px | 700 / 1.2 (KN 1.35) |
| `text.h2` | 23px | 27px | 31px | 700 / 1.25 (KN 1.4) |
| `text.h3` | 19px | 21px | 24px | 700 / 1.3 |
| `text.h4` | 17px | 18px | 19px | 500 / 1.4 |
| `text.body` | 16px | 16px | 17px | 400 / 1.65 |
| `text.body-lg` (intros) | 18px | 19px | 20px | 400 / 1.6 |
| `text.small` | 14px | 14px | 14px | 400 / 1.5 |
| `text.caption` | 13px | 13px | 13px | 500 / 1.4 |

Floor: nothing below 13px anywhere; legal/disclaimer text uses `text.small`, never caption. Kannada body may render optically smaller — apply `+1px` optical compensation to body in the `:lang(kn)` context.

---

## 6. Spacing Scale

4px base unit. Tokens: `space.1=4`, `2=8`, `3=12`, `4=16`, `5=20`, `6=24`, `8=32`, `10=40`, `12=48`, `16=64`, `20=80`, `24=96`.

Usage rules: component-internal padding from 2–6; gaps between related elements 4–6; section padding 12 (mobile) / 16–20 (desktop); page sections separated by 16/24. Minimum touch target **44×44px** with ≥8px between adjacent targets (older users, budget touchscreens).

---

## 7. Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `radius.sm` | 4px | Inputs, tags, table cells |
| `radius.md` | 8px | Cards, panels, disclaimers |
| `radius.lg` | 12px | Feature cards, modals, chatbot window |
| `radius.pill` | 999px | Buttons, WhatsApp FAB, badges |

**Rationale:** rounded-pill buttons are the deliberate Direction-B warmth note inside an otherwise rectilinear blueprint layout. Nothing above 12px on containers — keeps the engineered feel.

---

## 8. Shadow System

Shadows are minimal (blueprint = flat, drawn, layered by lines not depth). Three levels only:

| Token | Value | Use |
|---|---|---|
| `shadow.1` | `0 1px 2px rgba(18,43,54,0.06)` | Cards at rest |
| `shadow.2` | `0 2px 8px rgba(18,43,54,0.10)` | Hover/raised cards, sticky header |
| `shadow.3` | `0 8px 24px rgba(18,43,54,0.16)` | Modals, chatbot window, FAB |

Rule: prefer a 1px `color.line.300` border over a shadow wherever both would work. Shadow color is always derived from Ink Navy, never pure black (keeps warmth).

---

## 9. Grid System

- **Columns:** 4 (mobile) / 8 (tablet) / 12 (desktop)
- **Gutter:** 16px (mobile) / 24px (tablet+)
- **Page margin:** 16px (mobile) / 32px (tablet) / auto-centered (desktop)
- **Max content width:** 1200px; **prose measure capped at 720px** (≈70 characters — critical for readability and for Kannada line lengths)
- Section bands run full-bleed; content snaps to the grid inside.

---

## 10. Breakpoints

| Token | Min-width | Target device |
|---|---|---|
| `bp.base` | 0 (design at 360px) | Budget Android — the primary design canvas |
| `bp.sm` | 640px | Large phones landscape |
| `bp.md` | 768px | Tablets |
| `bp.lg` | 1024px | Laptops |
| `bp.xl` | 1280px | Desktop max-layout |

Mobile-first: every token's default value is the mobile value; larger breakpoints only override. No separate "mobile site."

---

## 11. Iconography Specification

- **Set:** Lucide (open-source) as base, customized.
- **Stroke:** 1.75px, rounded caps and joins (precision + warmth in one stroke spec).
- **Grid:** 24×24 design grid; rendered at 20px (inline), 24px (cards), 32px (feature rows).
- **Color:** single-color only — navy.700 on light, text.inverse on dark; amber only for the active/selected state.
- **Delivery:** inline SVG (no icon font — saves a render-blocking request and is screen-reader-safe). Decorative icons get `aria-hidden="true"`; meaningful icons get accessible labels.
- **Tone rule:** literal over abstract (shield, document, rupee, chart, handshake) — must be guessable by a first-time investor or senior. **No emoji anywhere in UI.**

---

## 12. Illustration Specification

Used where real photography doesn't exist yet, and for process explanations.

- **Style:** "annotated diagram" — flat shapes in navy.100/navy.500 with 1.75px navy.700 line work, one amber highlight element per illustration, optional hand-drawn-style measurement marks/arrows (the blueprint signature).
- **Subjects:** processes (demat steps, IEPF flow), documents, simple scenes — never cartoon people with faces (avoids the generic-fintech look and cultural-misfit risk).
- **Format:** optimized inline SVG, target < 15 KB each.
- **Ratio rule:** illustration supports text, never replaces it; max one per section.

---

## 13. Photography Specification

- **Subjects:** Kirankumar (seated, explaining, warm — never arms-crossed), real office, framed credentials, hands + documents/charts, real-looking Karnataka families and seniors. No Western stock, no skyscrapers, no money-fan imagery.
- **Treatment:** natural light, warm grade (+5–8 warmth), slight desaturation of backgrounds so navy/amber UI stays dominant; subject sharp, background soft.
- **Technical:** AVIF with WebP fallback; hero ≤ 90 KB mobile / ≤ 160 KB desktop; explicit width/height attributes (zero layout shift); lazy-load everything below the fold; `srcset` at 480/768/1200w.
- **Overlay rule:** text over photos only with a navy.900 gradient scrim ensuring ≥ 4.5:1 (verify per image).

---

## 14. Accessibility Validation (WCAG 2.1 AA)

Contrast ratios computed for the exact hex values above:

| Pairing | Ratio | Verdict |
|---|---|---|
| ink.900 `#1C2B33` on paper.50 `#FAF8F4` | ≈ 13.4:1 | AAA ✅ |
| ink.900 on surface.0 `#FFFFFF` | ≈ 14.3:1 | AAA ✅ |
| navy.700 `#1F4E5F` on paper.50 | ≈ 8.5:1 | AAA ✅ |
| navy.700 on surface.0 | ≈ 9.1:1 | AAA ✅ |
| ink.600 `#4A5C66` on paper.50 | ≈ 6.4:1 | AA ✅ (AAA for large text) |
| ink.900 on amber.500 `#E8A13D` (primary CTA) | ≈ 6.7:1 | AA ✅ |
| text.inverse `#F4F7F8` on navy.900 `#122B36` | ≈ 13.0:1 | AAA ✅ |
| text.inverse on navy.700 | ≈ 7.8:1 | AA/AAA ✅ |
| ink.900 on amber.100 `#FFF6E3` (disclaimers) | ≈ 12.7:1 | AAA ✅ |
| error.600 `#B3261E` on surface.0 | ≈ 6.9:1 | AA ✅ |
| **Prohibited:** amber.500 as text on white | ≈ 2.2:1 | ❌ — hence the "amber is fill-only" rule |
| **Prohibited:** white text on green.wa `#1FAF5F` for labels | ≈ 2.9:1 | ❌ — WhatsApp buttons use white **icon** (logo exemption) + ink text label beside/inside on light chip |

Beyond contrast: visible 2px amber focus ring on every interactive element; links underlined (not color-only); 44px touch targets; all form fields with visible labels (no placeholder-as-label); `lang` attributes per language version (screen-reader pronunciation for KN/HI); motion limited to opacity/transform and disabled under `prefers-reduced-motion`; semantic heading order enforced; FAQ accordions and chatbot fully keyboard-operable.

---

## 15. Light Theme Specification

**Launch ships light theme only.** Decision rationale: dark mode doubles the QA surface (every contrast pair re-verified ×3 languages) for an audience that gains little from it; budget-Android default browsers render light reliably.

- Theme = the semantic layer in §2 exactly as mapped.
- All tokens are defined as semantic variables from day one, so a future dark theme is a remap, not a rebuild (architecture decision, zero launch cost).
- `color-scheme: light` declared so form controls render consistently.

---

## 16. Component Design Principles

1. **One action per component.** Every card, banner, and section has exactly one primary CTA (amber). Secondary action is the outline button. Never two amber buttons side by side.
2. **Disclaimer is a first-class component.** One canonical Notice component (`bg.notice`, amber left border, `text.small`) reused everywhere — honesty with a consistent face.
3. **Steps are the house pattern.** Numbered process components (the strongest pattern in the approved content) get a signature treatment: amber number chip + rule-line connector.
4. **Credentials strip is global.** ARN/AP/POSP numbers in a footer component on every page — non-removable by design.
5. **Forms: short, labeled, forgiving.** Max 4–5 fields, label above field, inline validation in error.600 with text (never color alone), one consent checkbox with plain-language text.
6. **WhatsApp FAB:** bottom-right, pill, 56px, shadow.3, present sitewide except inside open forms; never overlaps the chatbot launcher (chatbot docks bottom-left or merges as a second action under the same FAB — decide in wireframes).
7. **Tables collapse responsibly.** On mobile, comparison tables become stacked definition cards — never horizontal scroll for primary content.
8. **Language switcher is visible, not buried** — header, text-labeled ("English | ಕನ್ನಡ"), not a globe icon alone.
9. **Performance is a design constraint:** every component must work without JavaScript except chatbot/Calendly embeds, which lazy-load on interaction. Core Web Vitals budget: LCP < 2.5s on simulated 4G/mid-tier Android, CLS < 0.1, total page weight < 450 KB excluding lazy embeds.
10. **Restraint = premium.** If a component needs decoration to look finished, the layout is wrong. Whitespace, alignment, and the rule-line motif do the premium work.

---

*End of specification. Next phase consumes this document: sitemap + URL map, then wireframes for the four core templates.*
