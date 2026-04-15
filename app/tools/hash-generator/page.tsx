'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';

async function computeHash(text: string, algorithm: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function HashGenerator() {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState<{ algo: string; hash: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [uppercase, setUppercase] = useState(false);

  const algorithms = [
    { name: 'SHA-1', id: 'SHA-1' },
    { name: 'SHA-256', id: 'SHA-256' },
    { name: 'SHA-384', id: 'SHA-384' },
    { name: 'SHA-512', id: 'SHA-512' },
  ];

  const generateAll = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const results: { algo: string; hash: string }[] = [];
    for (const algo of algorithms) {
      const hash = await computeHash(input, algo.id);
      results.push({ algo: algo.name, hash });
    }

    // MD5 - simple implementation for common use case
    // Note: MD5 is not available via Web Crypto API, so we'll note that
    setHashes(results);
    setLoading(false);
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Hash Generator</span>
          </div>
          <h1>Hash Generator (SHA-1, SHA-256, SHA-512)</h1>
          <p className="tool-page-desc">Generate cryptographic hash digests from any text. All processing happens in your browser - nothing is sent to any server.</p>
        </div>

        <div className="tool-content">
          <div className="form-group">
            <label className="form-label">Enter Text to Hash</label>
            <textarea className="form-textarea" value={input} onChange={e => setInput(e.target.value)}
              placeholder="Enter any text here to generate its hash..."
              style={{ minHeight: '120px', fontFamily: 'var(--font-sans)' }} id="hash-input" />
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
            <button className="btn btn-primary" onClick={generateAll} disabled={loading || !input.trim()} id="hash-generate-btn">
              {loading ? 'Hashing...' : 'Generate All Hashes'}
            </button>
            <label className="checkbox-label">
              <input type="checkbox" checked={uppercase} onChange={e => setUppercase(e.target.checked)} /> UPPERCASE
            </label>
          </div>

          {hashes.length > 0 && (
            <div>
              {hashes.map(h => (
                <div key={h.algo} style={{
                  padding: '16px', marginBottom: '12px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--accent-seo)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h.algo}</span>
                    <CopyButton text={uppercase ? h.hash.toUpperCase() : h.hash} label="" />
                  </div>
                  <code style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-primary)',
                    wordBreak: 'break-all', lineHeight: '1.6',
                  }}>
                    {uppercase ? h.hash.toUpperCase() : h.hash}
                  </code>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    {h.hash.length * 4} bits · {h.hash.length} hex characters
                  </div>
                </div>
              ))}
            </div>
          )}

          {hashes.length === 0 && (
            <div className="result-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '150px' }}>
              <p style={{ color: 'var(--text-muted)' }}>Enter text and click &quot;Generate&quot; to see all hash digests</p>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is a Hash Function?</h2>
          <p>A cryptographic hash function takes an input (message) and returns a fixed-size string of bytes. The output (digest) is deterministic - the same input always produces the same hash, but even a tiny change in input produces a completely different output.</p>
          <h3>Hash Algorithms Compared</h3>
          <div className="data-table-container">
            <table className="data-table">
              <thead><tr><th>Algorithm</th><th>Output Size</th><th>Security</th><th>Use Case</th></tr></thead>
              <tbody>
                <tr><td>SHA-1</td><td>160 bits (40 hex)</td><td style={{ color: '#ef4444' }}>Deprecated</td><td>Legacy checksums</td></tr>
                <tr><td>SHA-256</td><td>256 bits (64 hex)</td><td style={{ color: 'var(--accent-finance)' }}>✅ Secure</td><td>Bitcoin, SSL, general use</td></tr>
                <tr><td>SHA-384</td><td>384 bits (96 hex)</td><td style={{ color: 'var(--accent-finance)' }}>✅ Secure</td><td>TLS, certificates</td></tr>
                <tr><td>SHA-512</td><td>512 bits (128 hex)</td><td style={{ color: 'var(--accent-finance)' }}>✅ Secure</td><td>High-security apps</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <RelatedTools currentSlug="hash-generator" category="developer" />
      </div>
    </div>
  );
}
