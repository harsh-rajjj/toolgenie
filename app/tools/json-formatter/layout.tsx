import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free JSON Formatter & Validator Online - Beautify & Minify | ToolGenie',
  description: 'Format, beautify, minify, and validate JSON data online for free. Syntax highlighting, error detection, and one-click copy. No sign-up required.',
  keywords: 'json formatter, json beautifier, json validator, json formatter online, json pretty print, json minifier',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "JSON Formatter & Validator",
        "url": "https://toolgenie.vercel.app/tools/json-formatter",
        "description": "Beautify, minify, and validate JSON data with syntax highlighting.",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"JSON Formatter & Validator","item":"https://toolgenie.vercel.app/tools/json-formatter"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"JSON Formatter & Validator","url":"https://toolgenie.vercel.app/tools/json-formatter","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
