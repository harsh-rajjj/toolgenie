import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Text Case Converter Online - UPPER, lower, Title, camelCase | ToolGenie',
  description: 'Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case and more. Free online text case converter tool.',
  keywords: 'case converter, text case converter, uppercase to lowercase, title case converter, camelcase converter, snake case converter',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Text Case Converter", "url": "https://toolgenie.vercel.app/tools/case-converter",
        "description": "Convert text between multiple cases including UPPER, lower, Title, camelCase, snake_case.",
        "applicationCategory": "UtilitiesApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Text Case Converter","item":"https://toolgenie.vercel.app/tools/case-converter"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Text Case Converter","url":"https://toolgenie.vercel.app/tools/case-converter","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
