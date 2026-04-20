import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Age Calculator - Calculate Exact Age in Years, Months, Days | ToolGenie',
  description: 'Calculate your exact age in years, months, days, hours and minutes. See zodiac sign, birth day, and countdown to next birthday. Free online age calculator.',
  keywords: 'age calculator, how old am i, age calculator online, calculate age, date of birth calculator, age in days',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="age-calculator" />
      {children}
    </>
  );
}
