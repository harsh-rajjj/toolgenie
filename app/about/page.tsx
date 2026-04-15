import Link from 'next/link';
import type { Metadata } from 'next';
import { tools, categories } from '@/lib/tools-data';

export const metadata: Metadata = {
  title: 'About ToolGenie - Free Online Tools for Everyone',
  description: 'ToolGenie offers 25+ free online tools including financial calculators, developer utilities, text tools, and image compressors. Privacy-first, fast, no sign-up.',
};

export default function AboutPage() {
  return (
    <div className="tool-page">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>About</span>
          </div>
          <h1>About ToolGenie</h1>
          <p className="tool-page-desc">Every tool you need. Like magic.</p>
        </div>

        <div className="info-section">
          <h2>Our Mission</h2>
          <p>ToolGenie was built with a simple mission: provide free, fast, and privacy-first online tools that anyone can use without sign-ups, subscriptions, or hidden fees.</p>
          <p>Whether you&apos;re a student calculating <Link href="/tools/loan-emi-calculator" style={{ color: 'var(--accent-finance)' }}>loan EMI payments</Link>, a developer <Link href="/tools/json-formatter" style={{ color: 'var(--accent-finance)' }}>formatting JSON</Link>, a freelancer <Link href="/tools/invoice-generator" style={{ color: 'var(--accent-finance)' }}>creating invoices</Link>, or a content creator <Link href="/tools/word-counter" style={{ color: 'var(--accent-finance)' }}>counting words</Link> - we&apos;ve got you covered with {tools.length} professional tools.</p>

          <h2>Why ToolGenie?</h2>

          <h3><i className="fi fi-rr-lock" style={{ marginRight: '6px' }} /> Privacy First</h3>
          <p>All our tools process data directly in your browser. Your files, text, and data never leave your device. We don&apos;t collect, store, or share your personal data. Try our <Link href="/tools/password-generator" style={{ color: 'var(--accent-finance)' }}>Password Generator</Link> or <Link href="/tools/hash-generator" style={{ color: 'var(--accent-finance)' }}>Hash Generator</Link> with complete peace of mind.</p>

          <h3><i className="fi fi-rr-bolt" style={{ marginRight: '6px' }} /> Lightning Fast</h3>
          <p>No server roundtrips, no loading spinners. Every tool works instantly because all processing happens client-side using modern browser APIs. Our <Link href="/tools/image-compressor" style={{ color: 'var(--accent-finance)' }}>Image Compressor</Link> and <Link href="/tools/qr-code-generator" style={{ color: 'var(--accent-finance)' }}>QR Code Generator</Link> deliver results in milliseconds.</p>

          <h3><i className="fi fi-rr-heart" style={{ marginRight: '6px' }} /> 100% Free, Forever</h3>
          <p>Every tool on ToolGenie is completely free with no usage limits. We sustain through non-intrusive advertisements so you never have to pay a dime.</p>

          <h3><i className="fi fi-rr-globe" style={{ marginRight: '6px' }} /> Built for Everyone</h3>
          <p>Our tools support multiple currencies (INR, USD, EUR, GBP) for financial calculators like <Link href="/tools/gst-calculator" style={{ color: 'var(--accent-finance)' }}>GST Calculator</Link>, <Link href="/tools/salary-calculator" style={{ color: 'var(--accent-finance)' }}>Salary Calculator</Link>, and <Link href="/tools/income-tax-calculator" style={{ color: 'var(--accent-finance)' }}>Income Tax Calculator</Link>. We serve users globally with tools that work on any device.</p>

          <h2>Our Tools ({tools.length})</h2>
          {categories.map(cat => {
            const catTools = tools.filter(t => t.category === cat.id);
            return (
              <div key={cat.id} style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1rem' }}><i className={cat.icon} style={{ marginRight: '6px' }} />{cat.name} ({catTools.length})</h3>
                <p style={{ lineHeight: 1.8 }}>
                  {catTools.map((t, i) => (
                    <span key={t.id}>
                      <Link href={`/tools/${t.slug}`} style={{ color: 'var(--accent-finance)', textDecoration: 'none' }}>{t.shortName}</Link>
                      {i < catTools.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
