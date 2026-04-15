import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Hash Generator - SHA-1, SHA-256, SHA-512 Online | ToolGenie',
  description: 'Generate SHA-1, SHA-256, SHA-384, SHA-512 hash digests from any text. 100% client-side, private, and free. No data uploaded.',
  keywords: 'hash generator, sha256 generator, sha1 hash, sha512 hash, hash calculator online, crypto hash',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Hash Generator",
    "url": "https://toolgenie.vercel.app/tools/hash-generator",
    "description": "Generate SHA-1, SHA-256, SHA-384, SHA-512 hash digests from any text.",
    "applicationCategory": "DeveloperApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Hash Generator","item":"https://toolgenie.vercel.app/tools/hash-generator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Hash Generator","url":"https://toolgenie.vercel.app/tools/hash-generator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
