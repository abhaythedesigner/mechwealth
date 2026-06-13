# MECHWEALTH Launch Blocker Action Plan

This document details the action plan for resolving all Critical and High launch blockers identified in the launch readiness audit.

---

## 1. Owner Action Required

These items require direct inputs, account setups, or configuration keys from the business owner (Kirankumar K).

| Blocker Item | Affected File(s) | Affected Field(s) | Priority | Impact if Missing |
| :--- | :--- | :--- | :--- | :--- |
| **Street Address** | `src/content/shared/site.json` | `address.street` | **Critical** | LocalBusiness schema fails structure validation; site footer address is empty/broken. |
| **PIN Code** | `src/content/shared/site.json` | `address.pin` | **Critical** | LocalBusiness schema fails structure validation; site footer PIN code is empty/broken. |
| **Final Email Choice** | `src/content/shared/site.json` | `email` | **Critical** | Build warning emitted; schemas, headers, and footer contact cards default to placeholder. |
| **IIFL Authorized Person ID** | `src/content/shared/site.json`<br>`src/content/en/about.json`<br>`src/content/en/demat.json`<br>`src/content/en/contact.json`<br>`src/content/kn/contact.json` | `credentials.iiflApId`<br>`about.json` credentials list<br>`demat.json` disclosures<br>Contact disclaimers | **Critical** | Compliance violation under SEBI regulations; users cannot verify broker authority. |
| **RenewBuy POSP Number** | `src/content/shared/site.json`<br>`src/content/en/about.json`<br>`src/content/en/insurance.json`<br>`src/content/kn/insurance.json`<br>`src/content/en/contact.json`<br>`src/content/kn/contact.json` | `credentials.irdaiPospNo`<br>`about.json` credentials list<br>`insurance.json` disclosures<br>Contact disclaimers | **Critical** | Compliance violation under IRDAI guidelines for insurance POSPs. |
| **ICICI Prudential Agent Code** | `src/content/shared/site.json`<br>`src/content/en/about.json`<br>`src/content/en/insurance.json`<br>`src/content/kn/insurance.json`<br>`src/content/en/contact.json`<br>`src/content/kn/contact.json` | `credentials.iciciAgentCode`<br>`about.json` credentials list<br>`insurance.json` disclosures<br>Contact disclaimers | **Critical** | Compliance violation under IRDAI guidelines for individual life agents. |
| **IIFL SEBI Registration Number** | `src/content/shared/site.json`<br>`src/content/en/demat.json` | `credentials.iiflSebiRegNo`<br>`demat.json` disclosures | **Critical** | Compliance violation; SEBI regulations mandate prominent display of broker registration numbers. |
| **WhatsApp Production Number** | `src/content/shared/site.json` | `whatsapp` & `phone` | **Critical** | User CTAs redirect to placeholder or wrong phone contacts. |
| **Calendly Event URL** | `src/content/en/contact.json`<br>`src/content/kn/contact.json` | `appointmentBooking` CTA URLs | **High** | Direct booking integration fails to link to owner's official calendar. |
| **Web3Forms Access Key** | `src/components/sections/LeadForm.astro` | `web3formsKey` | **Critical** | Form submissions on Contact and Service pages fail to execute/deliver leads. |

---

## 2. Content Team Action Required

These items require translation compilation, proofreading, and JSON structure formatting for Kannada content parity.

### 1. Kannada About Page
* **Source File Required**: `src/content/kn/about.json` (translating biography, credentials list, registrations).
* **Estimated Effort**: 2 hours.
* **Launch Impact**: Blocks `/kn/about/` from rendering (currently returns a stub page).

### 2. Kannada Demat Page
* **Source File Required**: `src/content/kn/demat.json` (translating onboarding steps, pricing comparison table, disclosures, and FAQs).
* **Estimated Effort**: 2.5 hours.
* **Launch Impact**: Blocks `/kn/services/demat-trading-account/` from rendering.

### 3. Kannada Mutual Funds Page
* **Source File Required**: `src/content/kn/mutual-funds.json` (translating fee structures, distribution models, disclosures, and FAQs).
* **Estimated Effort**: 2.5 hours.
* **Launch Impact**: Blocks `/kn/services/mutual-fund-distributor/` from rendering.

### 4. Kannada Training Page
* **Source File Required**: `src/content/kn/training.json` (translating 5 course syllabi details, fee structure tables, disclosures, and FAQs).
* **Estimated Effort**: 3 hours.
* **Launch Impact**: Blocks `/kn/training/technical-analysis-course/` from rendering.

### 5. Kannada Legal Pages
* **Source Files Required**: `src/pages/kn/legal/privacy-policy.astro`, `disclaimer.astro`, `terms-of-use.astro`, `refund-cancellation-policy.astro`.
* **Estimated Effort**: 4 hours.
* **Launch Impact**: Currently renders English text in Kannada locales; posing compliance risks under DPDP Act 2023.

---

## 3. Development Action Required

These items require technical implementation, code cleanup, or integration scaffolding in the codebase.

### 1. Thank-You Page Implementation
* **Files Affected**: `src/pages/thank-you.astro`, `src/pages/kn/thank-you.astro`
* **Estimated Effort**: 1 hour.
* **Dependencies**: Thank-you copy and navigation button back to Home.

### 2. 404 Page Implementation
* **Files Affected**: `src/pages/404.astro`, `src/pages/kn/404.astro` (to be created)
* **Estimated Effort**: 1 hour.
* **Dependencies**: Design token compliant layout and basic custom illustration/grid styles.

### 3. Services Hub Page
* **Files Affected**: `src/pages/services/index.astro`, `src/pages/kn/services/index.astro`
* **Estimated Effort**: 2 hours.
* **Dependencies**: Service overview description copy and ServiceCards component linkage.

### 4. Training Placeholder Cleanup
* **Files Affected**: `src/content/en/training.json`
* **Estimated Effort**: 0.5 hours.
* **Dependencies**: Owner confirmation of experience/student counts (or removal of bracketed placeholder statement).

### 5. Analytics Integration Readiness
* **Files Affected**: `src/layouts/BaseLayout.astro`
* **Estimated Effort**: 1.5 hours.
* **Dependencies**: Verification of analytics script loader (consent-gated cookie checks).

---

## 4. Launch Readiness Checklist

□ Address added
□ PIN added
□ Email finalized
□ AP ID added
□ POSP number added
□ Agent code added
□ Web3Forms configured
□ Kannada pages completed
□ Kannada legal pages completed
□ Thank-you page completed
□ 404 page completed
□ Services hub completed
□ Analytics configured

---

## 5. Final Estimates & Readiness

### 1. Estimated Hours Remaining
* **Owner Inputs Entry**: 1.0 hour
* **Content Team Translations**: 14.0 hours
* **Development Actions**: 6.0 hours
* **Total Estimated Hours**: **21.0 hours**

### 2. Estimated Days Remaining
* **Estimated Calendar Days**: **2 to 3 days** (assuming content translation and business details can be provided in parallel).

### 3. What Can Be Completed Immediately (No Owner Blockers)
* Development of the Services Hub pages (`/services/` and `/kn/services/`).
* Implementation of the Thank-you and 404 pages in both English and Kannada.
* Cleanup of the experience placeholder in `training.json` (removing it by default until verified).
* Adding the consent-gated Analytics script shell in `BaseLayout.astro`.
* Scaffolding the HTML sitemap page `/sitemap/`.

### 4. What Is Blocked on Owner Input
* Regulatory credentials placement (AP ID, POSP, Agent code).
* Exact street address and PIN.
* Web3Forms submission key.
* Official email decision.
* Final Kannada translation copy files.

### 5. Revised Production Readiness %
* **Current Status**: **55%**
* **Expected after Immediate Dev Tasks**: **70%** (ready to receive credentials and Kannada copy drops).
