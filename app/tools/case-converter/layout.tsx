import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Text Case Converter Online - UPPER, lower, Title, camelCase | ToolGenie',
  description: 'Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case and more. Free online text case converter tool.',
  keywords: 'case converter, text case converter, uppercase to lowercase, title case converter, camelcase converter, snake case converter',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="case-converter" />
      {children}
    </>
  );
}
