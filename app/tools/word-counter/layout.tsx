import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Word & Character Counter Online - Real-Time Text Analysis | ToolGenie',
  description: 'Count words, characters, sentences & paragraphs in real-time. See reading & speaking time. Free tool for writers, students & creators.',
  keywords: 'word counter, character counter, word count tool, online word counter, text counter, letter count',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Word & Character Counter", "url": "https://toolgenie.vercel.app/tools/word-counter",
        "description": "Count words, characters, sentences and paragraphs in real-time with reading time estimation.",
        "applicationCategory": "UtilitiesApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Word & Character Counter","item":"https://toolgenie.vercel.app/tools/word-counter"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Word & Character Counter","url":"https://toolgenie.vercel.app/tools/word-counter","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
