import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free QR Code Generator Online - Custom Colors & Download | ToolGenie',
  description: 'Generate custom QR codes for free. Enter any URL or text, customize colors & size, and download as PNG. No sign-up required.',
  keywords: 'qr code generator, free qr code, qr code maker, custom qr code, qr code creator online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "QR Code Generator", "url": "https://toolgenie.vercel.app/tools/qr-code-generator",
        "description": "Generate customizable QR codes for URLs, text, and more. Download as PNG.",
        "applicationCategory": "UtilitiesApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"QR Code Generator","item":"https://toolgenie.vercel.app/tools/qr-code-generator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"QR Code Generator","url":"https://toolgenie.vercel.app/tools/qr-code-generator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
