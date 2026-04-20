import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Image Compressor Online - Reduce Size Without Quality Loss | ToolGenie',
  description: 'Compress images up to 90% smaller for free. Browser-based - your images never leave your device. Supports JPEG, PNG & WebP.',
  keywords: 'image compressor, compress image online, reduce image size, image optimizer, compress jpg png, image compression tool',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="image-compressor" />
      {children}
    </>
  );
}
