import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Lorem Ipsum Generator - Placeholder Text for Designs | ToolGenie',
  description: 'Generate Lorem Ipsum placeholder text for your designs. Customize paragraphs, sentences, or word count. Free online tool for designers and developers.',
  keywords: 'lorem ipsum generator, placeholder text generator, dummy text generator, lorem ipsum, filler text',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="lorem-ipsum-generator" />
      {children}
    </>
  );
}
