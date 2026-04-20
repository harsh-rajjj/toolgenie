import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free QR Code Generator Online - Custom Colors & Download | ToolGenie',
  description: 'Generate custom QR codes for free. Enter any URL or text, customize colors & size, and download as PNG. No sign-up required.',
  keywords: 'qr code generator, free qr code, qr code maker, custom qr code, qr code creator online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="qr-code-generator" />
      {children}
    </>
  );
}
