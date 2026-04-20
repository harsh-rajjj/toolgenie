import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free URL Encoder & Decoder Online - Encode/Decode URLs Instantly | ToolGenie',
  description: 'Encode or decode URLs and query parameters instantly. Supports encodeURIComponent and encodeURI modes. Free online tool for developers.',
  keywords: 'url encoder, url decoder, url encode online, url decode online, percent encoding, encodeURIComponent',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="url-encoder-decoder" />
      {children}
    </>
  );
}
