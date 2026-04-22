import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free JSON Formatter & Validator Online - Beautify & Minify | ToolGenie',
  description: 'Format, beautify, minify, and validate JSON data online for free. Syntax highlighting, error detection, and one-click copy. No sign-up required.',
  keywords: 'json formatter, json beautifier, json validator, json formatter online, json pretty print, json minifier',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="json-formatter" />
      {children}
    </>
  );
}
