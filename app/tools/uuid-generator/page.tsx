'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';

function generateUUID(): string {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  arr[6] = (arr[6] & 0x0f) | 0x40;
  arr[8] = (arr[8] & 0x3f) | 0x80;
  const hex = Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}

export default function UUIDGenerator() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  const generate = () => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      let uuid = generateUUID();
      if (uppercase) uuid = uuid.toUpperCase();
      if (noDashes) uuid = uuid.replace(/-/g, '');
      list.push(uuid);
    }
    setUuids(list);
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>UUID Generator</span>
          </div>
          <h1>UUID / GUID Generator</h1>
          <p className="tool-page-desc">Generate random UUIDs (v4) instantly. Cryptographically secure and RFC 4122 compliant.</p>
        </div>

        <div className="tool-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Count</label>
              <select className="form-select" value={count} onChange={e => setCount(Number(e.target.value))} style={{ width: '100px' }}>
                <option value={1}>1</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
            <div className="checkbox-group" style={{ display: 'flex', gap: '16px' }}>
              <label className="checkbox-label"><input type="checkbox" checked={uppercase} onChange={e => setUppercase(e.target.checked)} /> UPPERCASE</label>
              <label className="checkbox-label"><input type="checkbox" checked={noDashes} onChange={e => setNoDashes(e.target.checked)} /> No dashes</label>
            </div>
            <button className="btn btn-primary" onClick={generate} id="uuid-generate-btn">Generate</button>
          </div>

          {uuids.length > 0 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">{uuids.length} UUID(s) Generated</span>
                <CopyButton text={uuids.join('\n')} label="Copy All" />
              </div>
              <div className="result-area" style={{ maxHeight: '400px', overflow: 'auto' }}>
                {uuids.map((uuid, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0',
                    borderBottom: i < uuids.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                    <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-dev)', letterSpacing: '0.03em' }}>{uuid}</code>
                    <CopyButton text={uuid} label="" />
                  </div>
                ))}
              </div>
            </>
          )}

          {uuids.length === 0 && (
            <div className="result-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
              <p style={{ color: 'var(--text-muted)' }}>Click &quot;Generate&quot; to create UUIDs</p>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is a UUID?</h2>
          <p>UUID (Universally Unique Identifier) is a 128-bit identifier that is unique across all devices and time. Version 4 UUIDs are randomly generated using cryptographically secure random numbers, making collisions virtually impossible (1 in 5.3 × 10^36).</p>
          <h3>Common Uses</h3>
          <ul>
            <li>Database primary keys</li>
            <li>Session tokens and API keys</li>
            <li>Distributed system identifiers</li>
            <li>File and resource naming</li>
            <li>Tracking IDs in analytics</li>
          </ul>
        </div>

        <RelatedTools currentSlug="uuid-generator" category="developer" />
      </div>
    </div>
  );
}
