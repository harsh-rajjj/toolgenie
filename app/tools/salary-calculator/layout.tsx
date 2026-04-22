import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Salary Calculator India - CTC to Take-Home Pay | ToolGenie',
  description: 'Calculate your in-hand salary from CTC. See monthly take-home pay after PF, professional tax, and income tax. New & Old regime FY 2025-26.',
  keywords: 'salary calculator, ctc to in hand, take home salary calculator, ctc calculator india, salary breakup calculator',
  openGraph: {
    title: 'Free Salary Calculator - CTC to In-Hand | ToolGenie',
    description: 'Calculate your monthly take-home salary from CTC with PF, tax deductions for FY 2025-26.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="salary-calculator" />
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
                name: 'How to calculate in-hand salary from CTC?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'In-hand salary = CTC minus employer PF contribution, employee PF, professional tax, and income tax. Typically, take-home is 65-75% of CTC for most salary ranges.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the difference between CTC and take-home salary?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'CTC (Cost to Company) includes all employer costs like PF contribution, insurance, bonuses. Take-home is what you actually receive in your bank account after all deductions.',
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
