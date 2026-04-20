import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Income Tax Calculator India FY 2025-26 - Old vs New Regime | ToolGenie',
  description: 'Calculate income tax for FY 2025-26. Compare Old vs New Tax Regime side by side. See 80C, 80D deductions, HRA exemption, and which regime saves you more.',
  keywords: 'income tax calculator, income tax calculator india, tax calculator 2025-26, old vs new regime, income tax slab, 80c deduction, tax calculator online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="income-tax-calculator" />
      {children}
    </>
  );
}
