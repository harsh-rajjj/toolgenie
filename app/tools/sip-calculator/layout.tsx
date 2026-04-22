import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free SIP Calculator - Mutual Fund Returns Calculator | ToolGenie',
  description: 'Calculate SIP returns on mutual fund investments. See how monthly investments grow over time with compound interest. Free SIP calculator for India & USA.',
  keywords: 'sip calculator, mutual fund calculator, sip return calculator, sip calculator india, systematic investment plan calculator',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="sip-calculator" />
      {children}
    </>
  );
}
