# MECHWEALTH Content Completion Matrix

This matrix inventories every page of the MECHWEALTH site and classifies its current content readiness and localization status.

| Route | Source File | Status | Language | Content Quality | Translation Status | Launch Blocking | Owner Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `src/content/en/home.json` | **Complete** | EN | High (No FAQs) | N/A | **Yes** (site.json credentials) | **Yes** (credentials) |
| `/kn/` | `src/content/kn/home.json` | **Complete** | KN | High (No FAQs) | Translated | **Yes** (site.json credentials) | **Yes** (credentials) |
| `/about/` | `src/content/en/about.json` | **Stub** | EN | Empty Page | N/A | **Yes** | **Yes** (bio copy) |
| `/kn/about/` | `src/content/kn/about.json` | **Missing** | KN | Empty Page | Missing | **Yes** | **Yes** (translation) |
| `/contact/` | `src/content/en/contact.json` | **Complete** | EN | High | N/A | **Yes** (address/email) | **Yes** (NAP details) |
| `/kn/contact/` | `src/content/kn/contact.json` | **Complete** | KN | High | Translated | **Yes** (address/email) | **Yes** (NAP details) |
| `/services/` | `src/pages/services/index.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/services/` | `src/pages/kn/services/index.astro` | **Complete** | KN | High | Translated | No | No |
| `/services/demat-trading-account/` | `src/content/en/demat.json` | **Complete** | EN | High | N/A | **Yes** (AP ID placeholder) | **Yes** (credentials) |
| `/kn/services/demat-trading-account/` | `src/content/kn/demat.json` | **Missing** | KN | Empty Page | Missing | **Yes** | **Yes** (translation) |
| `/services/mutual-fund-distributor/` | `src/content/en/mutual-funds.json` | **Complete** | EN | High | N/A | No | No |
| `/kn/services/mutual-fund-distributor/` | `src/content/kn/mutual-funds.json` | **Missing** | KN | Empty Page | Missing | **Yes** | **Yes** (translation) |
| `/services/life-health-insurance/` | `src/content/en/insurance.json` | **Complete** | EN | High | N/A | **Yes** (POSP/Agent code) | **Yes** (credentials) |
| `/kn/services/life-health-insurance/` | `src/content/kn/insurance.json` | **Complete** | KN | High | Translated | **Yes** (POSP/Agent code) | **Yes** (credentials) |
| `/services/physical-share-dematerialisation/` | `src/content/en/physical-shares.json` | **Complete** | EN | High | N/A | No | No |
| `/kn/services/physical-share-dematerialisation/` | `src/content/kn/physical-shares.json` | **Complete** | KN | High | Translated | No | No |
| `/services/iepf-claim-assistance/` | `src/content/en/iepf.json` | **Complete** | EN | High | N/A | No | No |
| `/kn/services/iepf-claim-assistance/` | `src/content/kn/iepf.json` | **Complete** | KN | High | Translated | No | No |
| `/training/technical-analysis-course/` | `src/content/en/training.json` | **Complete** | EN | High | N/A | No | No |
| `/kn/training/technical-analysis-course/` | `src/content/kn/training.json` | **Missing** | KN | Empty Page | Missing | **Yes** | **Yes** (translation) |
| `/resources/` | `src/pages/resources/index.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/resources/` | `src/pages/kn/resources/index.astro` | **Complete** | KN | High | Translated | No | No |
| `/resources/articles/physical-share-value-dematerialise/` | `src/content/en/articles/physical-share-value-dematerialise.md` | **Complete** | EN | High | N/A | No | No |
| `/resources/articles/iepf-unclaimed-shares-guide/` | `src/content/en/articles/iepf-unclaimed-shares-guide.md` | **Complete** | EN | High | N/A | No | No |
| `/resources/articles/deceased-shareholder-transmission/` | `src/content/en/articles/deceased-shareholder-transmission.md` | **Complete** | EN | High | N/A | No | No |
| `/resources/articles/share-certificate-name-correction/` | `src/content/en/articles/share-certificate-name-correction.md` | **Complete** | EN | High | N/A | No | No |
| `/kn/resources/articles/...` | N/A | **Missing** | KN | Empty list | Missing | No | No |
| `/thank-you/` | `src/pages/thank-you.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/thank-you/` | `src/pages/kn/thank-you.astro` | **Complete** | KN | High | Translated | No | No |
| `/404/` | `src/pages/404.astro` | **Complete** | EN | High | N/A | No | No |
| `/sitemap/` | `src/pages/sitemap.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/sitemap/` | `src/pages/kn/sitemap.astro` | **Complete** | KN | High | Translated | No | No |
| `/legal/privacy-policy/` | `src/pages/legal/privacy-policy.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/legal/privacy-policy/` | `src/pages/kn/legal/privacy-policy.astro` | **Untranslated** | KN | High | Untranslated | **Yes** | **Yes** (translation) |
| `/legal/terms-of-use/` | `src/pages/legal/terms-of-use.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/legal/terms-of-use/` | `src/pages/kn/legal/terms-of-use.astro` | **Untranslated** | KN | High | Untranslated | **Yes** | **Yes** (translation) |
| `/legal/refund-cancellation-policy/` | `src/pages/legal/refund-cancellation-policy.astro` | **Complete** | EN | High | N/A | No | No |
| `/kn/legal/refund-cancellation-policy/` | `src/pages/kn/legal/refund-cancellation-policy.astro` | **Untranslated** | KN | High | Untranslated | **Yes** | **Yes** (translation) |
| `/legal/disclaimer/` | `src/pages/legal/disclaimer.astro` | **Complete** | EN | High | N/A | **Yes** (credentials) | **Yes** (credentials) |
| `/kn/legal/disclaimer/` | `src/pages/kn/legal/disclaimer.astro` | **Untranslated** | KN | High | Untranslated | **Yes** | **Yes** (translation) |
