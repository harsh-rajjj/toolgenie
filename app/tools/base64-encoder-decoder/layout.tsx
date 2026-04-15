import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Base64 Encoder & Decoder Online - Encode & Decode Instantly | ToolGenie',
  description: 'Encode text to Base64 or decode Base64 to text instantly. Free online tool for developers. All processing in your browser.',
  keywords: 'base64 encoder, base64 decoder, base64 encode online, base64 decode online, base64 converter',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Base64 Encoder & Decoder", "url": "https://toolgenie.vercel.app/tools/base64-encoder-decoder",
        "description": "Encode and decode Base64 strings instantly in your browser.",
        "applicationCategory": "DeveloperApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Base64 Encoder & Decoder","item":"https://toolgenie.vercel.app/tools/base64-encoder-decoder"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Base64 Encoder & Decoder","url":"https://toolgenie.vercel.app/tools/base64-encoder-decoder","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
