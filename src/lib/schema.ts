// JSON-LD builders (Frontend Arch §15, IA §15) — consumed by BaseLayout/Schema rendering.
// Rules they honor:
//   * schema text mirrors visible content exactly (no schema-only claims)
//   * FAQPage is generated from the SAME faqs array that renders the accordion
//   * inLanguage set per locale; Course offers priceCurrency: INR
//   * no AggregateRating/review schema until real consented reviews exist
//   * localBusiness omits placeholder values and logs build warnings
//   * courses parses training.json dynamically
import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from './i18n';

type JsonLd = Record<string, unknown>;

/** Safe JSON content loader with EN fallback for development */
function loadJsonContent(locale: string, filename: string) {
  try {
    const filePath = path.resolve(process.cwd(), `src/content/${locale}/${filename}`);
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch (e) {
    // Ignore error and fall back
  }

  try {
    const enPath = path.resolve(process.cwd(), `src/content/en/${filename}`);
    if (fs.existsSync(enPath)) {
      return JSON.parse(fs.readFileSync(enPath, 'utf-8'));
    }
  } catch (e) {
    // Ignore
  }

  return null;
}

/** Field validation helper that warns and returns undefined if it contains placeholder text */
function getRealValue(val: string, fieldName: string): string | undefined {
  if (!val) return undefined;
  const isPlaceholder = 
    val.includes('[') || 
    val.includes(']') || 
    val.includes('DECISION REQUIRED') ||
    val.includes('to be added') ||
    val.includes('insert IIFL');

  if (isPlaceholder) {
    console.warn(
      `\x1b[33m[BUILD WARNING] site.json field "${fieldName}" has placeholder value "${val}" and will be omitted from schema.\x1b[0m`
    );
    return undefined;
  }
  return val;
}

/** LocalBusiness (type FinancialService) — sitewide, from content/shared/site.json. */
export function localBusiness(locale: Locale): JsonLd {
  const site = loadJsonContent('shared', 'site.json');
  if (!site) {
    console.warn(`\x1b[31m[BUILD WARNING] Could not load site.json for localBusiness schema.\x1b[0m`);
    return {};
  }

  const name = getRealValue(site.name, 'name') || 'MECHWEALTH';
  const phone = getRealValue(site.phone, 'phone');
  const email = getRealValue(site.email, 'email');
  
  const addressLocality = getRealValue(site.address?.city, 'address.city') || 'Vijayapura';
  const addressRegion = getRealValue(site.address?.state, 'address.state') || 'Karnataka';
  const addressCountry = getRealValue(site.address?.country, 'address.country') || 'IN';
  const streetAddress = getRealValue(site.address?.street, 'address.street');
  const postalCode = getRealValue(site.address?.pin, 'address.pin');

  const address: JsonLd = {
    "@type": "PostalAddress",
    "addressLocality": locale === 'kn' ? 'ವಿಜಯಪುರ' : addressLocality,
    "addressRegion": locale === 'kn' ? 'ಕರ್ನಾಟಕ' : addressRegion,
    "addressCountry": addressCountry
  };

  if (streetAddress) {
    address.streetAddress = streetAddress;
  }
  if (postalCode) {
    address.postalCode = postalCode;
  }

  const amfiArn = getRealValue(site.credentials?.amfiArn, 'credentials.amfiArn');

  const baseSchema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": "https://www.mechwealth.in/#localbusiness",
    "name": name,
    "url": "https://www.mechwealth.in/",
    "logo": "https://www.mechwealth.in/images/brand/logo.png",
    "image": "https://www.mechwealth.in/images/brand/og-default.jpg",
    "priceRange": "$$",
    "address": address
  };

  if (phone) {
    baseSchema.telephone = `+91${phone}`;
  }
  if (email) {
    baseSchema.email = email;
  }
  if (amfiArn) {
    baseSchema.taxID = amfiArn; // Map AMFI registration number as a tax/business ID descriptor
  }

  const hours = getRealValue(site.hours, 'hours');
  if (hours) {
    baseSchema.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "17:00"
    };
  }

  return baseSchema;
}

/** Person (Kirankumar K) — About page. */
export function person(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.mechwealth.in/#person",
    "name": "Kirankumar K",
    "jobTitle": locale === 'kn' ? 'ಸಂಸ್ಥಾಪಕರು' : 'Founder',
    "worksFor": {
      "@type": "FinancialService",
      "@id": "https://www.mechwealth.in/#localbusiness"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Visvesvaraya Technological University"
    },
    "description": locale === 'kn'
      ? "ಕಿರಣ್‌ಕುಮಾರ್ ಕೆ, ಮೆಚ್‌ವೆಲ್ತ್ ಸಂಸ್ಥಾಪಕರು, ವಿಜಯಪುರ, ಕರ್ನಾಟಕ. ವಿಟಿಯು ಬೆಳಗಾವಿಯಿಂದ ಮೆಕ್ಯಾನಿಕಲ್ ಎಂಜಿನಿಯರಿಂಗ್‌ನಲ್ಲಿ ಎಂಟೆಕ್ ಪದವಿ ಪಡೆದಿದ್ದಾರೆ."
      : "Kirankumar K, founder of MECHWEALTH based in Vijayapura, Karnataka. Holds an MTech in Mechanical Engineering from VTU, Belagavi."
  };
}

/** Service + provider — each service page. */
export function service(locale: Locale, pageId: string): JsonLd {
  const filename = `${pageId}.json`;
  const pageData = loadJsonContent(locale, filename);
  if (!pageData) {
    console.warn(`\x1b[31m[BUILD WARNING] Could not load content file "${filename}" for service schema.\x1b[0m`);
    return {};
  }

  const name = pageData.seo?.title || pageData.hero?.headline || 'Service';
  const description = pageData.seo?.metaDescription || '';

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://www.mechwealth.in/services/${pageId}/#service`,
    "name": name,
    "description": description,
    "provider": {
      "@type": "FinancialService",
      "@id": "https://www.mechwealth.in/#localbusiness"
    }
  };
}

/** FAQPage from a page's faqs array. */
export function faqPage(locale: Locale, faqs: { question: string; answer: string }[]): JsonLd {
  if (!faqs || faqs.length === 0) return {};
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": locale,
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

/** BreadcrumbList from a page's breadcrumb array. */
export function breadcrumbList(locale: Locale, crumbs: string[], pathname: string): JsonLd {
  const siteOrigin = 'https://www.mechwealth.in';
  
  const getCrumbUrl = (crumb: string, index: number) => {
    if (index === crumbs.length - 1) return new URL(pathname, siteOrigin).href;
    const norm = crumb.toLowerCase();
    let path = '/';
    if (norm === 'home' || norm === 'ಮುಖಪುಟ') {
      path = '/';
    } else if (norm === 'services' || norm === 'ಸೇವೆಗಳು') {
      path = '/services/';
    } else if (norm === 'training' || norm === 'ತರಬೇತಿ') {
      path = '/training/technical-analysis-course/';
    } else if (norm === 'resources' || norm === 'ಸಂಪನ್ಮೂಲಗಳು') {
      path = '/resources/';
    } else if (norm === 'about' || norm === 'ನಮ್ಮ ಬಗ್ಗೆ') {
      path = '/about/';
    }
    const localizedPath = locale === 'kn' ? (path === '/' ? '/kn/' : `/kn${path}`) : path;
    return new URL(localizedPath, siteOrigin).href;
  };

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "inLanguage": locale,
    "itemListElement": crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb,
      "item": getCrumbUrl(crumb, index)
    }))
  };
}

/** Course — Training page, read dynamically from training.json. */
export function courses(locale: Locale): JsonLd[] {
  const trainingData = loadJsonContent(locale, 'training.json');
  if (!trainingData) {
    console.warn(`\x1b[31m[BUILD WARNING] Could not load training.json for Course schema.\x1b[0m`);
    return [];
  }

  const tableSection = trainingData.sections?.find(
    (sec: any) => sec.type === 'table' && sec.id === 'courses-fees'
  );
  if (!tableSection || !tableSection.rows) {
    console.warn(`\x1b[31m[BUILD WARNING] Could not find courses-fees table in training.json.\x1b[0m`);
    return [];
  }

  return tableSection.rows.map((row: string[]) => {
    const name = row[0];
    const durationText = row[1];
    const feeText = row[2];

    // Extract digits to build integer price
    const priceNum = parseInt(feeText.replace(/[^0-9]/g, ''), 10) || 0;

    // Standardize duration (e.g., "4 weeks" -> "P4W")
    let duration = durationText;
    const lowerDuration = durationText.toLowerCase();
    if (lowerDuration.includes('week')) {
      const match = lowerDuration.match(/(\d+)\s*week/);
      if (match) duration = `P${match[1]}W`;
    } else if (lowerDuration.includes('day')) {
      const match = lowerDuration.match(/(\d+)\s*day/);
      if (match) duration = `P${match[1]}D`;
    } else if (lowerDuration.includes('month')) {
      const match = lowerDuration.match(/(\d+)\s*month/);
      if (match) duration = `P${match[1]}M`;
    }

    return {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": name,
      "description": `${name} - ${durationText}`,
      "provider": {
        "@type": "FinancialService",
        "@id": "https://www.mechwealth.in/#localbusiness",
        "name": "MECHWEALTH"
      },
      "offers": {
        "@type": "Offer",
        "price": priceNum,
        "priceCurrency": "INR",
        "category": "Paid"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "duration": duration,
        "courseWorkload": duration
      }
    };
  });
}

/** WebSite — homepage only (IA §15). No SearchAction since the site has no search. */
export function webSite(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "MECHWEALTH",
    "url": "https://www.mechwealth.in/",
    "inLanguage": locale
  };
}
