import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Color Picker & Converter - HEX RGB HSL CMYK | ToolGenie',
  description: 'Pick any color and convert between HEX, RGB, HSL, and CMYK formats. Preview contrast on white and black. Free online color picker for designers and developers.',
  keywords: 'color picker, hex to rgb, rgb to hex, color converter, hex color picker, hsl to rgb, cmyk converter',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Color Picker & Converter",
    "url": "https://toolgenie.vercel.app/tools/color-picker",
    "description": "Pick colors and convert between HEX, RGB, HSL, CMYK with contrast preview.",
    "applicationCategory": "DesignApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Color Picker & Converter","item":"https://toolgenie.vercel.app/tools/color-picker"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Color Picker & Converter","url":"https://toolgenie.vercel.app/tools/color-picker","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
