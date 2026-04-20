import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Invoice Generator - Create Professional Invoices Online | ToolGenie',
  description: 'Generate professional invoices instantly. Multi-currency (INR, USD, EUR, GBP), customizable tax rates, clean PDF output. 100% free, no sign-up, private.',
  keywords: 'invoice generator, free invoice maker, create invoice online, invoice template, gst invoice generator, invoice pdf',
  openGraph: {
    title: 'Free Invoice Generator - Create & Print Invoices | ToolGenie',
    description: 'Generate professional invoices in seconds. Print or save as PDF. Multi-currency, tax support, 100% private.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="invoice-generator" />
      {children}
    </>
  );
}
