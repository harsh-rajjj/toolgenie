import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free UUID Generator Online - Generate Random UUIDs (v4) | ToolGenie',
  description: 'Generate random UUID v4 identifiers instantly. Cryptographically secure, RFC 4122 compliant. Batch generate up to 50 UUIDs. Free online tool for developers.',
  keywords: 'uuid generator, guid generator, random uuid, uuid v4, unique id generator, uuid online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="uuid-generator" />
      {children}
    </>
  );
}
