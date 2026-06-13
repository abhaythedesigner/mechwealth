// MECHWEALTH — Content loading architecture
// JSON-per-page data collections (recorded deviation from Markdown, PROJECT_UNDERSTANDING §9/A1).
// The Zod schema below is the single source of truth for the content contract that
// every page in src/content/{en,kn}/ must satisfy. A KN file that drifts from the EN
// schema fails the build — this is what enforces the IA full-parity rule mechanically.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** One CTA definition (label + action; action may be a path, anchor, tel:, mailto:, or wa.me URL). */
const cta = z
  .object({
    label: z.string(),
    action: z.string(),
  })
  .passthrough(); // style, note, numberBeneath etc. on specific pages

/**
 * A typed content section. `type` selects the rendering component
 * (see IMPLEMENTATION_PLAN.md §5 renderer contract). Sections are intentionally
 * permissive beyond their core fields: the content repository is authoritative,
 * and section components validate what they consume.
 */
const section = z
  .object({
    id: z.string(),
    type: z.enum([
      'richText',
      'bulletList',
      'steps',
      'table',
      'subSections',
      'serviceCards',
      'leadForm',
      'contactCards',
      'routingList',
      'commitments',
      'appointmentBooking',
      'whatsappContact',
      'officeInfo',
      'founderContactCard',
    ]),
    heading: z.string().optional(),
  })
  .passthrough();

const faq = z.object({
  question: z.string(),
  answer: z.string(),
});

/** Shared page schema — all nine populated EN files conform; KN mirrors must too. */
const pageSchema = z
  .object({
    page: z
      .object({
        id: z.string(),
        lang: z.enum(['en', 'kn']),
        urlSlug: z.string(),
        template: z.string(),
        breadcrumb: z.array(z.string()).optional(),
        source: z.string().optional(),
      })
      .passthrough(),
    seo: z
      .object({
        title: z.string().max(70), // hard limit is 60 (SEO Foundation §6); slack for [to be confirmed] markers
        metaDescription: z.string().max(165), // hard limit is 155
        targetKeyword: z.string(),
      })
      .passthrough(),
    hero: z.object({ headline: z.string() }).passthrough(),
    sections: z.array(section),
    faqs: z.array(faq),
    disclosures: z
      .object({
        heading: z.string(),
        type: z.literal('notice'), // always rendered by the canonical Notice component (Token Spec §16.2)
      })
      .passthrough(),
    cta: z
      .object({
        primary: cta,
        secondary: cta.optional(),
        tertiary: cta.optional(),
      })
      .passthrough(),
  })
  .passthrough(); // brand block (home), finalCta (contact), compliance notes, etc.

// ui.json (nav/form/button strings, Frontend Arch §9) lives beside the page files
// but has its own shape — excluded here and imported directly where needed.
const pagesEn = defineCollection({
  loader: glob({ pattern: ['*.json', '!ui.json'], base: './src/content/en' }),
  schema: pageSchema,
});

const pagesKn = defineCollection({
  loader: glob({ pattern: ['*.json', '!ui.json'], base: './src/content/kn' }),
  schema: pageSchema,
});

const articlesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/articles' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(165),
    publishDate: z.string(),
    updatedDate: z.string().optional(),
    author: z.string().default('Kirankumar K'),
    readingTime: z.string(),
    tags: z.array(z.string()).default([]),
    category: z.string(),
    heroIntro: z.string().optional(),
    cta: z.object({
      heading: z.string().optional(),
      text: z.string(),
      buttonLabel: z.string(),
      buttonUrl: z.string(),
    }).optional(),
  }),
});

const articlesKn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kn/articles' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(165),
    publishDate: z.string(),
    updatedDate: z.string().optional(),
    author: z.string().default('Kirankumar K'),
    readingTime: z.string(),
    tags: z.array(z.string()).default([]),
    category: z.string(),
    heroIntro: z.string().optional(),
    cta: z.object({
      heading: z.string().optional(),
      text: z.string(),
      buttonLabel: z.string(),
      buttonUrl: z.string(),
    }).optional(),
  }),
});

export const collections = {
  'pages-en': pagesEn,
  'pages-kn': pagesKn,
  'articles-en': articlesEn,
  'articles-kn': articlesKn,
};
