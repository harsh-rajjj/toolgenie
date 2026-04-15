import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Strong Password Generator - Create Secure Passwords | ToolGenie',
  description: 'Generate strong, random, secure passwords for free. Customize length & characters. Real-time strength indicator. 100% private.',
  keywords: 'password generator, strong password generator, random password, secure password creator, password generator online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Password Generator", "url": "https://toolgenie.vercel.app/tools/password-generator",
        "description": "Generate cryptographically secure passwords with customizable length and character types.",
        "applicationCategory": "SecurityApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Strong Password Generator","item":"https://toolgenie.vercel.app/tools/password-generator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Strong Password Generator","url":"https://toolgenie.vercel.app/tools/password-generator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
