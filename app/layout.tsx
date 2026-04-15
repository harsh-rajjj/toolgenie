import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import FloatingOrbs from '@/components/FloatingOrbs';
import { ToastProvider } from '@/components/Toast';

export const metadata: Metadata = {
  title: 'ToolGenie - Free Online Tools That Just Work',
  description: 'Free, fast, and privacy-first online tools. Financial calculators, developer utilities, text tools, image compressors & more. No sign-up required.',
  keywords: 'online tools, free calculator, json formatter, image compressor, qr code generator, word counter, password generator, base64 encoder, sip calculator, case converter, loan emi calculator, gst calculator, income tax calculator, fd calculator, age calculator, percentage calculator',
  openGraph: {
    title: 'ToolGenie - Free Online Tools That Just Work',
    description: 'Every tool you need. Like magic. Free financial calculators, developer utilities, and more.',
    type: 'website',
    siteName: 'ToolGenie',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ToolGenie - Free Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolGenie - Free Online Tools That Just Work',
    description: 'Every tool you need. Like magic. Free financial calculators, developer utilities, and more.',
    images: ['/og-image.png'],
  },
  verification: {
    // Add your Google Search Console verification code here:
    // google: 'your-verification-code',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#5e5ce6" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon-192.png" />
        {/* Flaticon Uicons - Professional vector icons */}
        <link rel="preconnect" href="https://cdn-uicons.flaticon.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />

        {/* Google AdSense */}
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`} crossOrigin="anonymous" />
        )}

        {/* Google Analytics 4 */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');` }} />
          </>
        )}

        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "ToolGenie",
              "url": "https://toolgenie.vercel.app",
              "description": "Free online tools: calculators, developer utilities, text tools, image compressors and more.",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://toolgenie.vercel.app/?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }),
          }}
        />
      </head>
      <body>
        <ToastProvider>
          <FloatingOrbs />
          <Header />
          <CommandPalette />
          <main>{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
