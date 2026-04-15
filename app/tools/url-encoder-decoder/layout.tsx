import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free URL Encoder & Decoder Online - Encode/Decode URLs Instantly | ToolGenie',
  description: 'Encode or decode URLs and query parameters instantly. Supports encodeURIComponent and encodeURI modes. Free online tool for developers.',
  keywords: 'url encoder, url decoder, url encode online, url decode online, percent encoding, encodeURIComponent',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "URL Encoder & Decoder",
    "url": "https://toolgenie.vercel.app/tools/url-encoder-decoder",
    "description": "Encode and decode URLs and query parameters with multiple encoding modes.",
    "applicationCategory": "DeveloperApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"URL Encoder & Decoder","item":"https://toolgenie.vercel.app/tools/url-encoder-decoder"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"URL Encoder & Decoder","url":"https://toolgenie.vercel.app/tools/url-encoder-decoder","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
