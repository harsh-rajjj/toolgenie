import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free GST Calculator India - Add & Remove GST Online | ToolGenie',
  description: 'Calculate GST instantly. Add or remove GST from any amount. See CGST, SGST & IGST breakdown. Supports all GST rates: 3%, 5%, 12%, 18%, 28%.',
  keywords: 'gst calculator, gst calculator india, gst calculator online, add gst, remove gst, cgst sgst calculator',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="gst-calculator" />
      {children}
    </>
  );
}
