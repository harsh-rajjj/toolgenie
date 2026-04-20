import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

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
      <ToolSchema slug="bmi-calculator" />
      {/* Preserved inline FAQPage JSON-LD — SEO rich-snippet content. Move
          into a faqPageSchema() call + content-sourced FAQ in Week 2-3. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How is BMI calculated?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'BMI is calculated by dividing your weight in kilograms by your height in meters squared. The formula is: BMI = weight (kg) / [height (m)]².',
                },
              },
              {
                '@type': 'Question',
                name: 'What is a healthy BMI range?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A healthy BMI is between 18.5 and 24.9 according to the World Health Organization (WHO) classification.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is BMI accurate for athletes?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'BMI may overestimate body fat in athletes and people with muscular builds because it does not distinguish between muscle and fat mass.',
                },
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
