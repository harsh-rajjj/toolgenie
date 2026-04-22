import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Compound Interest Calculator - See Your Money Grow | ToolGenie',
  description: 'Calculate compound interest on investments with interactive charts. Supports multiple compounding frequencies. Free online tool with INR & USD.',
  keywords: 'compound interest calculator, investment calculator, savings calculator, compound interest formula, money growth calculator, sip calculator',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="compound-interest-calculator" />
      {children}
    </>
  );
}
