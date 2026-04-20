import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Percentage Calculator Online - X% of Y, Increase/Decrease | ToolGenie',
  description: 'Calculate percentages instantly. Find X% of Y, what percentage X is of Y, and percentage increase/decrease. Free online percentage calculator.',
  keywords: 'percentage calculator, percent calculator, percentage increase calculator, percentage of, how to calculate percentage',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="percentage-calculator" />
      {children}
    </>
  );
}
