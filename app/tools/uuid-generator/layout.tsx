import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free UUID Generator Online - Generate Random UUIDs (v4) | ToolGenie',
  description: 'Generate random UUID v4 identifiers instantly. Cryptographically secure, RFC 4122 compliant. Batch generate up to 50 UUIDs. Free online tool for developers.',
  keywords: 'uuid generator, guid generator, random uuid, uuid v4, unique id generator, uuid online',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "UUID Generator",
    "url": "https://toolgenie.vercel.app/tools/uuid-generator",
    "description": "Generate cryptographically secure UUID v4 identifiers instantly.",
    "applicationCategory": "DeveloperApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"UUID Generator","item":"https://toolgenie.vercel.app/tools/uuid-generator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"UUID Generator","url":"https://toolgenie.vercel.app/tools/uuid-generator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
