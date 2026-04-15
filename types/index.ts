export type ToolCategory = 'finance' | 'developer' | 'text' | 'image' | 'seo';

export interface Tool {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  category: ToolCategory;
  icon: string;
  tags: string[];
  keywords: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface CategoryInfo {
  id: ToolCategory;
  name: string;
  icon: string;
  color: string;
  gradient: string;
}

export type Currency = 'INR' | 'USD';

export interface CurrencyConfig {
  symbol: string;
  name: string;
  locale: string;
}

/**
 * Pro Tier — Feature flags for premium users ($4.99/mo)
 * Phase 3: localStorage-backed
 * Phase 4: Supabase auth + Stripe payments
 */
export interface ProTier {
  active: boolean;
  features: {
    noAds: boolean;
    batchImageCompressor: boolean;    // 10+ images at once
    maxImageSize: number;             // 50MB vs 10MB free
    invoiceTemplates: boolean;        // Save/load templates
    pdfExport: boolean;               // Export any result as PDF
    apiAccess: boolean;               // REST API for calculators
    prioritySupport: boolean;
  };
  expiresAt: string | null;           // ISO date string
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  currency: Currency;
  recentTools: string[];
  savedValues: Record<string, Record<string, unknown>>;
}

export const DEFAULT_PRO_TIER: ProTier = {
  active: false,
  features: {
    noAds: false,
    batchImageCompressor: false,
    maxImageSize: 10,
    invoiceTemplates: false,
    pdfExport: false,
    apiAccess: false,
    prioritySupport: false,
  },
  expiresAt: null,
};
