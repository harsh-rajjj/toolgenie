'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { tools, categories } from '@/lib/tools-data';

export default function AllToolsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return tools;
    return tools.filter(t => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>All Tools</span>
          </div>
          <h1>All Free Online Tools</h1>
          <p className="tool-page-desc">Browse our complete collection of {tools.length} free tools. Every tool runs in your browser - your data never leaves your device.</p>
        </div>

        <div className="category-filter" style={{ marginBottom: '32px' }}>
          <button className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>
            <i className="fi fi-rr-apps" /> All ({tools.length})
          </button>
          {categories.map(cat => {
            const count = tools.filter(t => t.category === cat.id).length;
            return (
              <button key={cat.id} className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`} onClick={() => setActiveCategory(cat.id)}>
                <i className={cat.icon} /> {cat.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="tools-grid">
          {filtered.map((tool, i) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.slug}`}
              className="tool-card"
              data-category={tool.category}
              style={{ animationDelay: `${i * 0.03}s` }}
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

        <div className="info-section" style={{ marginTop: '48px' }}>
          <h2>About ToolGenie Tools</h2>
          <p>ToolGenie offers {tools.length} free online tools designed for students, developers, content creators, freelancers, and professionals. Every tool processes data entirely in your browser using JavaScript - we never upload your data to any server.</p>

          <h3>Tool Categories</h3>
          {categories.map(cat => {
            const catTools = tools.filter(t => t.category === cat.id);
            return (
              <div key={cat.id} style={{ marginBottom: '16px' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}><i className={cat.icon} style={{ marginRight: '6px' }} />{cat.name} Tools ({catTools.length})</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {catTools.map((t, i) => (
                    <span key={t.id}>
                      <Link href={`/tools/${t.slug}`} style={{ color: 'var(--accent-finance)', textDecoration: 'none' }}>{t.shortName}</Link>
                      {i < catTools.length - 1 ? ', ' : ''}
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
