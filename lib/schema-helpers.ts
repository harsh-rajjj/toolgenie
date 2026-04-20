import type { ToolCategory } from '@/types';

/**
 * Single source of truth for JSON-LD schema objects used across the site.
 *
 * Replaces the previous pattern of three inline JSON-LD blocks per tool
 * layout (one of which was a duplicate WebApplication with the wrong
 * `applicationCategory` value).
 *
 * Canonical base URL. Using the target domain `toolgenie.in` here means
 * all emitted schema URLs are stable across the vercel.app → toolgenie.in
 * migration — Google resolves the final canonical from the rendered <link
 * rel="canonical"> / response URL, and keeping schema URLs on the final
 * host prevents a second round of re-crawling post-migration.
 */
export const BASE_URL = 'https://toolgenie.in';

/**
 * Maps our internal tool categories to schema.org `applicationCategory`
 * enum values. See https://schema.org/applicationCategory for the list.
 *
 * NOTE: `UtilitiesApplication` is plural per schema.org's vocabulary
 * (not the singular "UtilityApplication" that the old duplicate blocks
 * incorrectly used).
 */
const APPLICATION_CATEGORY: Record<ToolCategory, string> = {
  finance: 'FinanceApplication',
  developer: 'DeveloperApplication',
  text: 'UtilitiesApplication',
  image: 'MultimediaApplication',
  seo: 'SecurityApplication',
};

const FREE_OFFER = {
  '@type': 'Offer',
  price: '0',
  priceCurrency: 'USD',
} as const;

// --- WebApplication ------------------------------------------------------

export interface WebApplicationSchemaParams {
  name: string;
  slug: string;
  description: string;
  category: ToolCategory;
}

export function webApplicationSchema(params: WebApplicationSchemaParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: params.name,
    url: `${BASE_URL}/tools/${params.slug}`,
    description: params.description,
    applicationCategory: APPLICATION_CATEGORY[params.category],
    operatingSystem: 'All',
    offers: FREE_OFFER,
    browserRequirements: 'Requires JavaScript',
  };
}

// --- SoftwareApplication (alternative typing) ----------------------------

export interface SoftwareApplicationSchemaParams {
  name: string;
  slug: string;
  description: string;
  category: ToolCategory;
}

/**
 * Broader `SoftwareApplication` shape for tools that want to emphasize
 * installable / offline behaviour. Not used by <ToolSchema /> today;
 * individual tool layouts can opt in by rendering this directly.
 */
export function softwareApplicationSchema(
  params: SoftwareApplicationSchemaParams
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: params.name,
    url: `${BASE_URL}/tools/${params.slug}`,
    description: params.description,
    applicationCategory: APPLICATION_CATEGORY[params.category],
    operatingSystem: 'All',
    offers: FREE_OFFER,
  };
}

// --- BreadcrumbList ------------------------------------------------------

export interface BreadcrumbSchemaParams {
  name: string;
  slug: string;
}

/**
 * Three-item breadcrumb: Home → Tools → {tool}.
 * Including the /tools hub mid-chain produces richer breadcrumb trails in
 * SERPs than the previous two-item Home → {tool} structure.
 */
export function breadcrumbSchema(params: BreadcrumbSchemaParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tools',
        item: `${BASE_URL}/tools`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: params.name,
        item: `${BASE_URL}/tools/${params.slug}`,
      },
    ],
  };
}

// --- FAQPage -------------------------------------------------------------

export interface FaqEntry {
  q: string;
  a: string;
}

export function faqPageSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
