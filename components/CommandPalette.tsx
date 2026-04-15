'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { tools } from '@/lib/tools-data';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return tools;
    const q = query.toLowerCase();
    return tools.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.shortName.toLowerCase().includes(q) ||
      t.tags.some(tag => tag.toLowerCase().includes(q)) ||
      t.category.includes(q) ||
      t.keywords.some(k => k.includes(q))
    );
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(prev => !prev);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const navigate = (slug: string) => {
    setOpen(false);
    router.push(`/tools/${slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && results[selected]) { navigate(results[selected].slug); }
  };

  if (!open) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '15vh' }}
      onClick={() => setOpen(false)}>
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
      <div onClick={e => e.stopPropagation()} style={{
        position: 'relative', width: '100%', maxWidth: '560px', margin: '0 16px',
        background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)',
        borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', overflow: 'hidden',
        animation: 'fadeInUp 0.15s ease-out',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '4px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <span style={{ color: 'var(--text-muted)', marginRight: '12px', fontSize: '1.1rem' }}><i className="fi fi-rr-search" /></span>
          <input ref={inputRef} type="text" value={query} onChange={e => { setQuery(e.target.value); setSelected(0); }}
            onKeyDown={handleKeyDown}
            placeholder="Search tools... (e.g. EMI, JSON, QR, GST)"
            style={{ flex: 1, padding: '14px 0', background: 'none', border: 'none', color: 'var(--text-primary)',
              fontSize: '1rem', fontFamily: 'var(--font-sans)', outline: 'none' }} />
          <kbd style={{ padding: '2px 8px', background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)',
            borderRadius: '6px', fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>ESC</kbd>
        </div>
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '8px' }}>
          {results.length === 0 ? (
            <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No tools found</div>
          ) : (
            results.map((tool, i) => (
              <button key={tool.id} onClick={() => navigate(tool.slug)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
                  padding: '10px 14px', border: 'none', borderRadius: '10px', cursor: 'pointer',
                  background: i === selected ? 'rgba(102,126,234,0.1)' : 'transparent',
                  color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', textAlign: 'left',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={() => setSelected(i)}
              >
                <span style={{ fontSize: '1.1rem', width: '32px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className={tool.icon} /></span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{tool.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '1px' }}>{tool.category}</div>
                </div>
                {i === selected && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>↵ Open</span>}
              </button>
            ))
          )}
        </div>
        <div style={{ padding: '8px 16px', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '16px',
          fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          <span>↑↓ Navigate</span><span>↵ Open</span><span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
