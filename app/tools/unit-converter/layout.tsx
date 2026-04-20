import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Unit Converter - Length, Weight, Temperature & More | ToolGenie',
  description: 'Convert between 50+ units across length, weight, temperature, area, volume, speed, time, and data storage. Free, instant, and private.',
  keywords: 'unit converter, convert units, length converter, weight converter, temperature converter, km to miles, kg to lbs, celsius to fahrenheit',
  openGraph: {
    title: 'Free Unit Converter - 50+ Units | ToolGenie',
    description: 'Convert length, weight, temperature, area, volume, speed, time, and data units instantly.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="unit-converter" />
      {children}
    </>
  );
}
