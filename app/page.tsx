'use client';

import { useState, useMemo, useEffect, useDeferredValue } from 'react';
import Link from 'next/link';
import { tools, categories } from '@/lib/tools-data';
import { getRecentTools } from '@/lib/recent-tools';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    setRecentSlugs(getRecentTools());
  }, []);

  const deferredSearch = useDeferredValue(search);

  const filtered = useMemo(() => {
    let result = tools;
    if (activeCategory !== 'all') {
      result = result.filter(t => t.category === activeCategory);
    }
    if (deferredSearch.trim()) {
      const q = deferredSearch.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search, activeCategory]);

  return (
    <>
      {/* Hero */}
      <section className="hero" id="hero-section">
        <div className="container">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            100% Free · No Sign-up · Privacy First
          </div>
          <h1>
            Every Tool You Need.<br />
            <span className="gradient-text">Like Magic.</span>
          </h1>
          <p className="hero-subtitle">
            Free online calculators, developer utilities, text tools, and image compressors.
            All processing happens in your browser. Your data never leaves your device.
          </p>

          {/* Search */}
          <div className="search-container">
            <span className="search-icon"><i className="fi fi-rr-search" /></span>
            <input
              type="text"
              className="search-bar"
              placeholder="Search tools... (e.g. EMI, JSON, QR Code)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              id="tool-search"
            />
          </div>

          {/* Stats */}
          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-value">25+</div>
              <div className="stat-label">Free Tools</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Data Uploaded</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">&#8734;</div>
              <div className="stat-label">Uses Allowed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="section" id="tools-section">
        <div className="container">
          {/* Recently Used */}
          {recentSlugs.length > 0 && !search && activeCategory === 'all' && (
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <i className="fi fi-rr-time-past" style={{ marginRight: '6px' }} /> Recently Used
              </h2>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {recentSlugs.map(slug => {
                  const tool = tools.find(t => t.slug === slug);
                  if (!tool) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/tools/${slug}`}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '8px 16px', background: 'var(--glass-thin)',
                        border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-full)',
                        color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.85rem',
                        fontWeight: 500, transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'var(--accent-primary)'; (e.target as HTMLElement).style.background = 'var(--glass-thick)'; }}
                      onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'var(--border-subtle)'; (e.target as HTMLElement).style.background = 'var(--glass-thin)'; }}
                    >
                      <i className={tool.icon} style={{ fontSize: '0.9rem' }} />
                      {tool.shortName}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category Filter */}
          <div className="category-filter">
            <button
              className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <i className="fi fi-rr-apps" /> All Tools
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <i className={cat.icon} /> {cat.name}
              </button>
            ))}
          </div>

          {/* Tools Grid */}
          <div className="tools-grid">
            {filtered.map((tool, i) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="tool-card"
                data-category={tool.category}
                style={{ animationDelay: `${i * 0.05}s` }}
                id={`tool-card-${tool.id}`}
              >
                <div className="tool-card-icon"><i className={tool.icon} /></div>
                <div className="tool-card-title">{tool.name}</div>
                <div className="tool-card-desc">{tool.description}</div>
                <div className="tool-card-tags">
                  {tool.tags.map(tag => (
                    <span key={tag} className="tool-card-tag">{tag}</span>
                  ))}
                </div>
                <span className="tool-card-arrow">&rarr;</span>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '8px' }}><i className="fi fi-rr-search" /></p>
              <p>No tools found matching &quot;{search}&quot;</p>
            </div>
          )}
        </div>
      </section>

      {/* SEO Content */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="info-section">
            <h2>Why Choose ToolGenie?</h2>
            <p>
              ToolGenie provides a comprehensive suite of free online tools designed for students, developers,
              content creators, and professionals. Every tool runs entirely in your browser. We never upload
              your data to any server. Whether you need to calculate loan EMIs, format JSON, compress images,
              or generate secure passwords, ToolGenie has you covered.
            </p>
            <h3><i className="fi fi-rr-lock" style={{ marginRight: '6px' }} /> Privacy First</h3>
            <p>All processing happens client-side in your browser. Your data never leaves your device.</p>
            <h3><i className="fi fi-rr-bolt" style={{ marginRight: '6px' }} /> Lightning Fast</h3>
            <p>No server roundtrips. Every tool works instantly, even on slow connections.</p>
            <h3><i className="fi fi-rr-heart" style={{ marginRight: '6px' }} /> 100% Free</h3>
            <p>No hidden fees, no sign-up required, no usage limits. Use any tool as much as you want.</p>
          </div>
        </div>
      </section>
    </>
  );
}
