import type { Metadata } from 'next';
import ToolSchema from '@/components/ToolSchema';

export const metadata: Metadata = {
  title: 'Free Strong Password Generator - Create Secure Passwords | ToolGenie',
  description: 'Generate strong, random, secure passwords for free. Customize length & characters. Real-time strength indicator. 100% private.',
  keywords: 'password generator, strong password generator, random password, secure password creator, password generator online',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolSchema slug="password-generator" />
      {children}
    </>
  );
}
