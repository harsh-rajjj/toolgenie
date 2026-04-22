import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Loan EMI Calculator Online - Calculate Monthly Payments | ToolGenie',
  description: 'Calculate your loan EMI, total interest, and view amortization schedule. Free online EMI calculator for home loans, car loans & personal loans. Supports INR & USD.',
  keywords: 'loan emi calculator, mortgage calculator, home loan calculator, emi calculator india, loan payment calculator, car loan emi',
  openGraph: {
    title: 'Free Loan EMI Calculator - Instant Results | ToolGenie',
    description: 'Calculate monthly EMI, total interest, and view amortization schedule for any loan. Free, private, and accurate.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="loan-emi-calculator" />
      {children}
    </>
  );
}
