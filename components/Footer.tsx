import Link from 'next/link';
import { tools, categories } from '@/lib/tools-data';

export default function Footer() {
  const financeTools = tools.filter(t => t.category === 'finance');
  const devTools = tools.filter(t => t.category === 'developer');
  const otherTools = tools.filter(t => t.category !== 'finance' && t.category !== 'developer');

  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <span className="logo-icon"><i className="fi fi-rr-magic-wand" /></span>
              ToolGenie
            </Link>
            <p>
              Free, fast, and privacy-first online tools for everyone.
              From financial calculators to developer utilities - every tool you need, instantly.
            </p>
          </div>
          <div>
            <h4 className="footer-title">Finance Tools</h4>
            <ul className="footer-links">
              {financeTools.map(tool => (
                <li key={tool.id}>
                  <Link href={`/tools/${tool.slug}`}>{tool.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="footer-title">Dev Tools</h4>
            <ul className="footer-links">
              {devTools.map(tool => (
                <li key={tool.id}>
                  <Link href={`/tools/${tool.slug}`}>{tool.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="footer-title">More Tools</h4>
            <ul className="footer-links">
              {otherTools.map(tool => (
                <li key={tool.id}>
                  <Link href={`/tools/${tool.slug}`}>{tool.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ToolGenie. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <Link href="/about">About</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
