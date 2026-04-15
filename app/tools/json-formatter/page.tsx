'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import CopyButton from '@/components/CopyButton';

function highlightJson(json: string): string {
  return json
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g, (match) => {
      let cls = 'json-string';
      if (match.endsWith(':')) {
        cls = 'json-key';
        return `<span class="${cls}">${match.slice(0, -1)}</span>:`;
      }
      return `<span class="${cls}">${match}</span>`;
    })
    .replace(/\b(true|false)\b/g, '<span class="json-boolean">$1</span>')
    .replace(/\bnull\b/g, '<span class="json-null">null</span>')
    .replace(/\b(-?\d+\.?\d*([eE][+-]?\d+)?)\b/g, '<span class="json-number">$1</span>')
    .replace(/([{}[\]])/g, '<span class="json-bracket">$1</span>');
}

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [indentSize, setIndentSize] = useState(2);

  const format = useCallback(() => {
    if (!input.trim()) { setError('Please enter JSON data.'); setOutput(''); return; }
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indentSize);
      setOutput(formatted);
      setError('');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Invalid JSON';
      setError(`Error: ${msg}`);
      setOutput('');
    }
  }, [input, indentSize]);

  const minify = useCallback(() => {
    if (!input.trim()) { setError('Please enter JSON data.'); setOutput(''); return; }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError('');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Invalid JSON';
      setError(`Error: ${msg}`);
      setOutput('');
    }
  }, [input]);

  const validate = useCallback(() => {
    if (!input.trim()) { setError('Please enter JSON data.'); return; }
    try {
      JSON.parse(input);
      setError('');
      setOutput('Valid JSON!');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Invalid JSON';
      setError(`Invalid JSON: ${msg}`);
      setOutput('');
    }
  }, [input]);

  const loadSample = () => {
    const sample = JSON.stringify({
      name: "ToolGenie",
      version: "1.0.0",
      tools: ["EMI Calculator", "JSON Formatter", "QR Generator"],
      config: { theme: "dark", language: "en", premium: false },
      stats: { users: 15000, rating: 4.9 }
    }, null, 2);
    setInput(sample);
    setOutput('');
    setError('');
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>JSON Formatter</span>
          </div>
          <h1>JSON Formatter & Validator</h1>
          <p className="tool-page-desc">Beautify, minify, and validate your JSON data instantly with syntax highlighting.</p>
        </div>

        <div className="tool-content">
          {/* Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
            <button className="btn btn-primary" onClick={format} id="json-format-btn">Format</button>
            <button className="btn btn-secondary" onClick={minify}>Minify</button>
            <button className="btn btn-secondary" onClick={validate}>Validate</button>
            <button className="btn btn-secondary" onClick={loadSample}>Sample</button>
            <button className="btn btn-secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }}>Clear</button>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Indent:</span>
              <select className="form-select" value={indentSize} onChange={e => setIndentSize(Number(e.target.value))} style={{ width: '70px', padding: '6px 8px' }}>
                <option value={2}>2</option>
                <option value={4}>4</option>
                <option value={8}>8</option>
              </select>
            </div>
          </div>

          {error && (
            <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#ef4444', fontSize: '0.88rem', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <div className="tool-content-split">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">Input</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{input.length} chars</span>
              </div>
              <textarea
                className="form-textarea"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder='Paste your JSON here...\n\nExample:\n{"name": "John", "age": 30}'
                style={{ minHeight: '400px' }}
                id="json-input"
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">Output</span>
                {output && <CopyButton text={output} />}
              </div>
              <div className="result-area" style={{ minHeight: '400px', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', lineHeight: '1.7', whiteSpace: 'pre-wrap', wordBreak: 'break-all', overflow: 'auto' }}>
                {output ? (
                  <div className="json-output" dangerouslySetInnerHTML={{ __html: highlightJson(output) }} />
                ) : (
                  <span style={{ color: 'var(--text-muted)' }}>Formatted JSON will appear here...</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>About JSON Formatter</h2>
          <p>JSON (JavaScript Object Notation) is a lightweight data interchange format. Our free JSON Formatter helps you beautify messy JSON into a readable format, minify it for production use, or validate it to catch syntax errors before they cause bugs.</p>
          <h3>Features</h3>
          <ul>
            <li>Beautify JSON with customizable indentation (2, 4, or 8 spaces)</li>
            <li>Minify JSON to reduce file size for production</li>
            <li>Validate JSON with detailed error messages</li>
            <li>Syntax highlighting for easy reading</li>
            <li>100% client-side - your data never leaves your browser</li>
          </ul>
        </div>
        <RelatedTools currentSlug="json-formatter" category="developer" />
      </div>
    </div>
  );
}
