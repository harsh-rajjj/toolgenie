import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Hash Generator - SHA-1, SHA-256, SHA-512 Online | ToolGenie',
  description: 'Generate SHA-1, SHA-256, SHA-384, SHA-512 hash digests from any text. 100% client-side, private, and free. No data uploaded.',
  keywords: 'hash generator, sha256 generator, sha1 hash, sha512 hash, hash calculator online, crypto hash',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="hash-generator" />
      {children}
    </>
  );
}
