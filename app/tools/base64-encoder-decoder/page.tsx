'use client';

import { useState } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import CopyButton from '@/components/CopyButton';

export default function Base64EncoderDecoder() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const process = () => {
    if (!input.trim()) { setError('Please enter some text.'); setOutput(''); return; }
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch {
      setError(mode === 'encode' ? 'Failed to encode. Please check your input.' : 'Failed to decode. Please ensure the input is valid Base64.');
      setOutput('');
    }
  };

  const swap = () => {
    if (output) {
      setInput(output);
      setOutput('');
      setMode(mode === 'encode' ? 'decode' : 'encode');
    }
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Base64 Encoder & Decoder</span>
          </div>
          <h1>Base64 Encoder & Decoder</h1>
          <p className="tool-page-desc">Encode text to Base64 or decode Base64 strings back to readable text instantly.</p>
        </div>

        <div className="tool-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
            <div className="toggle-group">
              <button className={`toggle-option ${mode === 'encode' ? 'active' : ''}`} onClick={() => { setMode('encode'); setOutput(''); setError(''); }}>Encode</button>
              <button className={`toggle-option ${mode === 'decode' ? 'active' : ''}`} onClick={() => { setMode('decode'); setOutput(''); setError(''); }}>Decode</button>
            </div>
            <button className="btn btn-primary" onClick={process} id="base64-process-btn">
              {mode === 'encode' ? 'Encode' : 'Decode'}
            </button>
            <button className="btn btn-secondary" onClick={swap} disabled={!output}>Swap</button>
            <button className="btn btn-secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }}>Clear</button>
          </div>

          {error && (
            <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#ef4444', fontSize: '0.88rem', marginBottom: '16px' }}>{error}</div>
          )}

          <div className="tool-content-split">
            <div>
              <div className="result-label">{mode === 'encode' ? 'Plain Text' : 'Base64 String'}</div>
              <textarea className="form-textarea" value={input} onChange={e => setInput(e.target.value)}
                placeholder={mode === 'encode' ? 'Enter text to encode to Base64...' : 'Enter Base64 string to decode...'}
                style={{ minHeight: '300px' }} id="base64-input" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">{mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}</span>
                {output && <CopyButton text={output} />}
              </div>
              <div className="result-area" style={{ minHeight: '300px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
                {output || <span style={{ color: 'var(--text-muted)' }}>Result will appear here...</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>What is Base64 Encoding?</h2>
          <p>Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It&apos;s commonly used in email attachments, data URIs in web development, storing complex data in XML/JSON, and API authentication tokens.</p>
          <h3>Common Uses</h3>
          <ul>
            <li>Embedding images directly in HTML/CSS using data URIs</li>
            <li>Encoding email attachments (MIME)</li>
            <li>Transmitting binary data over text-based protocols</li>
            <li>Basic HTTP authentication headers</li>
            <li>Storing binary data in JSON or XML</li>
          </ul>
        </div>
        <RelatedTools currentSlug="base64-encoder-decoder" category="developer" />
      </div>
    </div>
  );
}
