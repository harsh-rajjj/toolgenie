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

          <h2>Data Collected Only After You Accept Consent</h2>
          <p>When you visit ToolGenie you will see a cookie consent banner. Until you press <strong>Accept</strong>, we do not load analytics or advertising scripts, and we do not write calculator inputs to your browser&apos;s local storage. In line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act), the following is collected <em>only</em> after you grant consent:</p>
          <ul>
            <li><strong>Calculator inputs saved locally:</strong> Numbers you type into tools (e.g. loan amount, interest rate, tenure) are written to your browser&apos;s <code>localStorage</code> under the <code>tg_values_*</code> namespace so the tool remembers them on your next visit. This data never leaves your device.</li>
            <li><strong>Google Analytics 4 cookies:</strong> The <code>_ga</code> and <code>_ga_*</code> cookies record anonymous, aggregated usage such as pages visited, country-level region, and device category. Used to understand which tools are popular.</li>
            <li><strong>Google AdSense cookies:</strong> Google&apos;s advertising cookies are used by our ad partner to serve relevant ads and measure ad performance. You can review and opt out at <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</li>
          </ul>
          <p>If you press <strong>Reject</strong>, none of the above is loaded or stored; the site continues to work but calculators will not remember your inputs between visits.</p>

          <h2>How to Withdraw Consent</h2>
          <p>You can withdraw consent at any time by clearing ToolGenie&apos;s site data in your browser:</p>
          <ul>
            <li><strong>Chrome / Edge:</strong> Settings &rarr; Privacy and security &rarr; Cookies and other site data &rarr; See all site data &rarr; search &quot;toolgenie&quot; &rarr; Remove.</li>
            <li><strong>Firefox:</strong> Settings &rarr; Privacy &amp; Security &rarr; Cookies and Site Data &rarr; Manage Data &rarr; search &quot;toolgenie&quot; &rarr; Remove Selected.</li>
            <li><strong>Safari:</strong> Settings &rarr; Privacy &rarr; Manage Website Data &rarr; search &quot;toolgenie&quot; &rarr; Remove.</li>
          </ul>
          <p>Once site data is cleared, the consent banner will appear again on your next visit so you can make a fresh choice.</p>

          <h2>Your Rights Under the DPDP Act</h2>
          <p>As a Data Principal under the DPDP Act 2023 you have the right to access, correct, update, or erase personal data we hold about you, and to withdraw consent. Because we only process data in your browser after explicit consent, most of this data is under your direct control via the steps above. For anything else, please contact us.</p>

          <h2>Children&apos;s Privacy</h2>
          <p>Our website is suitable for users of all ages. We do not knowingly collect personal information from children under 13.</p>

          <h2>Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

        </div>
      </div>
    </div>
  );
}
