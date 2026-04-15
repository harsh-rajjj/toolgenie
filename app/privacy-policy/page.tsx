import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - ToolGenie',
  description: 'ToolGenie privacy policy. Learn how we handle your data. All processing happens in your browser - we never collect or store your personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="tool-page">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Privacy Policy</span>
          </div>
          <h1>Privacy Policy</h1>
          <p className="tool-page-desc">Last updated: April 2026</p>
        </div>

        <div className="info-section">
          <h2>Introduction</h2>
          <p>ToolGenie (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.</p>

          <h2>Data We Process</h2>
          <h3>Data You Provide to Our Tools</h3>
          <p>When you use our tools (calculators, formatters, compressors, etc.), all data processing happens <strong>entirely in your browser</strong>. Your data - including text, numbers, images, and files - is never sent to our servers. We do not collect, store, or have access to any data you input into our tools.</p>

          <h3>Analytics Data</h3>
          <p>We may collect anonymous, aggregated usage data to understand which tools are popular and improve our service. This includes:</p>
          <ul>
            <li>Pages visited (anonymous page view counts)</li>
            <li>General geographic region (country-level, not precise location)</li>
            <li>Browser type and device category</li>
          </ul>
          <p>This data is fully anonymous and cannot be used to identify individual users.</p>

          <h2>Cookies</h2>
          <p>We may use cookies for:</p>
          <ul>
            <li><strong>Essential cookies:</strong> Required for the website to function properly</li>
            <li><strong>Analytics cookies:</strong> Help us understand how visitors interact with our website</li>
            <li><strong>Advertising cookies:</strong> Used by our advertising partners (e.g., Google AdSense) to serve relevant ads</li>
          </ul>

          <h2>Third-Party Services</h2>
          <p>We may use the following third-party services:</p>
          <ul>
            <li><strong>Google AdSense:</strong> For displaying advertisements. Google may use cookies to serve ads based on your browsing history. You can opt out at <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</li>
            <li><strong>Google Analytics:</strong> For anonymous website traffic analysis.</li>
          </ul>

          <h2>Your Rights</h2>
          <p>Since we don&apos;t collect personal data through our tools, there&apos;s typically no user data to request, modify, or delete. For any privacy concerns, please contact us.</p>

          <h2>Children&apos;s Privacy</h2>
          <p>Our website is suitable for users of all ages. We do not knowingly collect personal information from children under 13.</p>

          <h2>Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

        </div>
      </div>
    </div>
  );
}
