import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://toolgenie.vercel.app';
  const tools = [
    'loan-emi-calculator',
    'compound-interest-calculator',
    'json-formatter',
    'qr-code-generator',
    'image-compressor',
    'word-counter',
    'password-generator',
    'base64-encoder-decoder',
    'sip-calculator',
    'case-converter',
    'gst-calculator',
    'age-calculator',
    'percentage-calculator',
    'uuid-generator',
    'lorem-ipsum-generator',
    'fd-calculator',
    'url-encoder-decoder',
    'color-picker',
    'hash-generator',
    'income-tax-calculator',
    'bmi-calculator',
    'unit-converter',
    'invoice-generator',
    'salary-calculator',
  ];

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/tools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    ...tools.map(slug => ({
      url: `${baseUrl}/tools/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
