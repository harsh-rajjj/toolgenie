import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free FD Calculator - Fixed Deposit Maturity & Interest Calculator | ToolGenie',
  description: 'Calculate Fixed Deposit maturity amount and interest earned. Compare FD rates across banks. Supports quarterly, monthly & annual compounding. Free FD calculator India.',
  keywords: 'fd calculator, fixed deposit calculator, fd interest calculator, fd maturity calculator, fd calculator india, bank fd rates',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="fd-calculator" />
      {children}
    </>
  );
}
