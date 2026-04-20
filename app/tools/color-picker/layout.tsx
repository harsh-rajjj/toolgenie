import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Color Picker & Converter - HEX RGB HSL CMYK | ToolGenie',
  description: 'Pick any color and convert between HEX, RGB, HSL, and CMYK formats. Preview contrast on white and black. Free online color picker for designers and developers.',
  keywords: 'color picker, hex to rgb, rgb to hex, color converter, hex color picker, hsl to rgb, cmyk converter',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="color-picker" />
      {children}
    </>
  );
}
