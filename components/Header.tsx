'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const openPalette = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
  };

  return (
    <header className="header" id="site-header">
      <div className="header-inner">
        <Link href="/" className="logo" id="logo-link">
          <span className="logo-icon"><i className="fi fi-rr-magic-wand" /></span>
          ToolGenie
        </Link>

        {/* Ctrl+K Search Trigger */}
        <button onClick={openPalette} className="search-trigger" id="search-trigger-btn" aria-label="Search tools">
          <span className="search-trigger-icon"><i className="fi fi-rr-search" /></span>
          <span className="search-trigger-text">Search tools...</span>
          <kbd className="search-trigger-kbd">Ctrl K</kbd>
        </button>

        <nav>
          <ul className="nav-links">
            <li><Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link></li>
            <li><Link href="/tools" className={pathname === '/tools' ? 'active' : ''}>Tools</Link></li>
            <li><Link href="/about" className={pathname === '/about' ? 'active' : ''}>About</Link></li>
            <li><Link href="/privacy-policy" className={pathname === '/privacy-policy' ? 'active' : ''}>Privacy</Link></li>
          </ul>
        </nav>
        <button className="mobile-menu-btn" aria-label="Toggle menu" id="mobile-menu-toggle">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
