# MECHWEALTH Content Recovery Plan

This document details the action plan to recover and translate the missing content components before launching the MECHWEALTH website.

---

## 1. Prioritized Actions

### Priority 1: Core Content & Compliance (Launch Blockers)

These items directly block launch due to regulatory compliance or severe user-experience gaps.

#### 1. About Pages
* **Action**: Author the English founder biography and compile VTU MTech background details, then translate to Kannada.
* **Target Files**:
  * `src/content/en/about.json` (Populate content structure)
  * `src/content/kn/about.json` (Create and translate)
* **Estimated Effort**: 3.5 hours.

#### 2. Kannada Service Pages
* **Action**: Translate Demat, Mutual Funds, and Training course descriptions, details, tables, and FAQs into Kannada.
* **Target Files**:
  * `src/content/kn/demat.json` (Create and translate)
  * `src/content/kn/mutual-funds.json` (Create and translate)
  * `src/content/kn/training.json` (Create and translate)
* **Estimated Effort**: 7.5 hours.

#### 3. Kannada Legal Pages
* **Action**: Professionally translate legal page body copy to replace English text placeholders on Kannada paths.
* **Target Files**:
  * `src/pages/kn/legal/privacy-policy.astro` (Translate body text)
  * `src/pages/kn/legal/terms-of-use.astro` (Translate body text)
  * `src/pages/kn/legal/refund-cancellation-policy.astro` (Translate body text)
  * `src/pages/kn/legal/disclaimer.astro` (Translate body text)
* **Estimated Effort**: 4.0 hours.

---

### Priority 2: Kannada Articles (multilingual SEO indexation)

These items are highly recommended for local search visibility but can be launched sequentially post-deployment.

#### 1. Kannada Articles translation
* **Action**: Translate the 4 recovery articles into Kannada and create Markdown files under `src/content/kn/articles/`.
* **Target Files**:
  * `src/content/kn/articles/physical-share-value-dematerialise.md`
  * `src/content/kn/articles/iepf-unclaimed-shares-guide.md`
  * `src/content/kn/articles/deceased-shareholder-transmission.md`
  * `src/content/kn/articles/share-certificate-name-correction.md`
* **Estimated Effort**: 6.0 hours.

---

### Priority 3: Content Enhancements (post-launch)

* **Action**: Integrate chatbot decision nodes and author PDFs for training giveaways (candlestick guide, demat checklist, IEPF checklist).
* **Target Files**:
  * `src/content/chatbot/en.json` (Populate nodes tree)
  * `src/content/chatbot/kn.json` (Populate nodes tree)
* **Estimated Effort**: 2.0 hours.

---

## 2. Recovery Tally & Estimates

1. **Total Pages Complete**: **26**
2. **Total Pages Incomplete**: **13** (About EN/KN, Demat KN, Mutual Funds KN, Training KN, 4 Legal KN, 4 Articles KN)
3. **Total Pages Blocking Launch**: **9** (About EN/KN, Demat KN, Mutual Funds KN, Training KN, 4 Legal KN)
4. **Estimated Hours Remaining**: **23.0 hours** (Priority 1: 15.0 hrs | Priority 2: 6.0 hrs | Priority 3: 2.0 hrs)

---

## 3. Fastest Path to Launch

To achieve a compliant, functioning live site with the absolute minimum turnaround:

1. **Credentials & NAP Placement**: Update all credential registrations, street addresses, and Web3Forms keys in [site.json](file:///Users/arunkumarkajagar/Desktop/Mech/Mech%20Wealth%20-%20Antigravity/src/content/shared/site.json) (1.0 hr).
2. **English About content**: Author and save `src/content/en/about.json` (1.5 hrs).
3. **Professional Translations compilation**: Focus translators strictly on Priority 1 pages first (Kannada Demat, Mutual Funds, Training, About, and the 4 legal pages) (12.5 hrs).
4. **Deploy Phase 1**: Compile and launch with the completed EN/KN routes.
5. **Phase 2 (Post-Launch)**: Drop translated Kannada articles into `/kn/resources/articles/` and wire analytics.
