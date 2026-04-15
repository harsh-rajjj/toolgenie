import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Image Compressor Online - Reduce Size Without Quality Loss | ToolGenie',
  description: 'Compress images up to 90% smaller for free. Browser-based - your images never leave your device. Supports JPEG, PNG & WebP.',
  keywords: 'image compressor, compress image online, reduce image size, image optimizer, compress jpg png, image compression tool',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Image Compressor", "url": "https://toolgenie.vercel.app/tools/image-compressor",
        "description": "Compress images up to 90% smaller without quality loss. All processing in browser.",
        "applicationCategory": "MultimediaApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Image Compressor","item":"https://toolgenie.vercel.app/tools/image-compressor"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Image Compressor","url":"https://toolgenie.vercel.app/tools/image-compressor","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
