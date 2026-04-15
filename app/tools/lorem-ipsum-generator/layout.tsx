import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Lorem Ipsum Generator - Placeholder Text for Designs | ToolGenie',
  description: 'Generate Lorem Ipsum placeholder text for your designs. Customize paragraphs, sentences, or word count. Free online tool for designers and developers.',
  keywords: 'lorem ipsum generator, placeholder text generator, dummy text generator, lorem ipsum, filler text',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Lorem Ipsum Generator",
    "url": "https://toolgenie.vercel.app/tools/lorem-ipsum-generator",
    "description": "Generate customizable Lorem Ipsum placeholder text for designs and mockups.",
    "applicationCategory": "DesignApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Lorem Ipsum Generator","item":"https://toolgenie.vercel.app/tools/lorem-ipsum-generator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Lorem Ipsum Generator","url":"https://toolgenie.vercel.app/tools/lorem-ipsum-generator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
