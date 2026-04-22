import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Word & Character Counter Online - Real-Time Text Analysis | ToolGenie',
  description: 'Count words, characters, sentences & paragraphs in real-time. See reading & speaking time. Free tool for writers, students & creators.',
  keywords: 'word counter, character counter, word count tool, online word counter, text counter, letter count',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="word-counter" />
      {children}
    </>
  );
}
