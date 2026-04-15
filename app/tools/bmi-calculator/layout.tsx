import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free BMI Calculator - Check Your Body Mass Index | ToolGenie',
  description: 'Calculate your BMI instantly and check if you are underweight, normal, overweight, or obese. Supports metric and imperial units. Free, private, no sign-up.',
  keywords: 'bmi calculator, body mass index, bmi check, healthy weight calculator, bmi calculator india, weight calculator',
  openGraph: {
    title: 'Free BMI Calculator - Check Body Mass Index | ToolGenie',
    description: 'Calculate your BMI and find your healthy weight range instantly. 100% free and private.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "BMI Calculator",
            "url": "https://toolgenie.vercel.app/tools/bmi-calculator",
            "applicationCategory": "HealthApplication",
            "operatingSystem": "Any",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
            "description": "Calculate your Body Mass Index (BMI) and check if you are in a healthy weight range.",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How is BMI calculated?",
                "acceptedAnswer": { "@type": "Answer", "text": "BMI is calculated by dividing your weight in kilograms by your height in meters squared. The formula is: BMI = weight (kg) / [height (m)]²." }
              },
              {
                "@type": "Question",
                "name": "What is a healthy BMI range?",
                "acceptedAnswer": { "@type": "Answer", "text": "A healthy BMI is between 18.5 and 24.9 according to the World Health Organization (WHO) classification." }
              },
              {
                "@type": "Question",
                "name": "Is BMI accurate for athletes?",
                "acceptedAnswer": { "@type": "Answer", "text": "BMI may overestimate body fat in athletes and people with muscular builds because it does not distinguish between muscle and fat mass." }
              }
            ]
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolgenie.vercel.app" },
              { "@type": "ListItem", "position": 2, "name": "BMI Calculator", "item": "https://toolgenie.vercel.app/tools/bmi-calculator" }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
