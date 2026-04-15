'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';

export default function URLEncoderDecoder() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [encodeType, setEncodeType] = useState<'component' | 'full'>('component');

  const process = () => {
    if (!input.trim()) { setError('Please enter text.'); setOutput(''); return; }
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(encodeType === 'component' ? encodeURIComponent(input) : encodeURI(input));
      } else {
        setOutput(encodeType === 'component' ? decodeURIComponent(input) : decodeURI(input));
      }
    } catch {
      setError('Invalid input for ' + (mode === 'encode' ? 'encoding' : 'decoding'));
      setOutput('');
    }
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>URL Encoder / Decoder</span>
          </div>
          <h1>URL Encoder & Decoder</h1>
          <p className="tool-page-desc">Encode or decode URLs and query parameters. Supports both encodeURIComponent and encodeURI modes.</p>
        </div>

        <div className="tool-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
            <div className="toggle-group">
              <button className={`toggle-option ${mode === 'encode' ? 'active' : ''}`} onClick={() => { setMode('encode'); setOutput(''); setError(''); }}>Encode</button>
              <button className={`toggle-option ${mode === 'decode' ? 'active' : ''}`} onClick={() => { setMode('decode'); setOutput(''); setError(''); }}>Decode</button>
            </div>
            <div className="toggle-group">
              <button className={`toggle-option ${encodeType === 'component' ? 'active' : ''}`} onClick={() => setEncodeType('component')}>Component</button>
              <button className={`toggle-option ${encodeType === 'full' ? 'active' : ''}`} onClick={() => setEncodeType('full')}>Full URI</button>
            </div>
            <button className="btn btn-primary" onClick={process} id="url-process-btn">
              {mode === 'encode' ? 'Encode' : 'Decode'}
            </button>
            <button className="btn btn-secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }}>Clear</button>
          </div>

          {error && (
            <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#ef4444', fontSize: '0.88rem', marginBottom: '16px' }}>{error}</div>
          )}

          <div className="tool-content-split">
            <div>
              <div className="result-label">Input</div>
              <textarea className="form-textarea" value={input} onChange={e => setInput(e.target.value)}
                placeholder={mode === 'encode' ? 'Enter URL or text to encode...\n\ne.g. https://example.com/path?name=John Doe&city=New York' : 'Enter encoded URL to decode...\n\ne.g. https%3A%2F%2Fexample.com'}
                style={{ minHeight: '250px' }} id="url-input" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">Output</span>
                {output && <CopyButton text={output} />}
              </div>
              <div className="result-area" style={{ minHeight: '250px', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
                {output || <span style={{ color: 'var(--text-muted)' }}>Result will appear here...</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>What is URL Encoding?</h2>
          <p>URL encoding converts characters into a format that can be safely transmitted over the internet. Special characters like spaces, &amp;, =, and non-ASCII characters are replaced with percent-encoded values (e.g., space → %20).</p>
          <h3>encodeURIComponent vs encodeURI</h3>
          <ul>
            <li><strong>encodeURIComponent:</strong> Encodes everything except A-Z, a-z, 0-9, -, _, ., ~. Use for query parameter values.</li>
            <li><strong>encodeURI:</strong> Preserves protocol, slashes, and other URI delimiters. Use for full URLs.</li>
          </ul>
        </div>

        <RelatedTools currentSlug="url-encoder-decoder" category="developer" />
      </div>
    </div>
  );
}
