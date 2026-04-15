'use client';

import { useState } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import CopyButton from '@/components/CopyButton';

export default function CaseConverter() {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');
  const [activeCase, setActiveCase] = useState('');

  const convert = (type: string) => {
    setActiveCase(type);
    switch (type) {
      case 'upper': setOutput(text.toUpperCase()); break;
      case 'lower': setOutput(text.toLowerCase()); break;
      case 'title': setOutput(text.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase())); break;
      case 'sentence': setOutput(text.charAt(0).toUpperCase() + text.slice(1).toLowerCase().replace(/([.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase())); break;
      case 'camel': setOutput(text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())); break;
      case 'snake': setOutput(text.toLowerCase().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')); break;
      case 'kebab': setOutput(text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')); break;
      case 'pascal': setOutput(text.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()).replace(/\s+/g, '')); break;
      case 'dot': setOutput(text.toLowerCase().replace(/\s+/g, '.').replace(/[^a-zA-Z0-9.]/g, '')); break;
      case 'reverse': setOutput(text.split('').reverse().join('')); break;
      case 'alternating': setOutput(text.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join('')); break;
      default: setOutput(text);
    }
  };

  const cases = [
    { id: 'upper', label: 'UPPERCASE', example: 'HELLO WORLD' },
    { id: 'lower', label: 'lowercase', example: 'hello world' },
    { id: 'title', label: 'Title Case', example: 'Hello World' },
    { id: 'sentence', label: 'Sentence case', example: 'Hello world' },
    { id: 'camel', label: 'camelCase', example: 'helloWorld' },
    { id: 'pascal', label: 'PascalCase', example: 'HelloWorld' },
    { id: 'snake', label: 'snake_case', example: 'hello_world' },
    { id: 'kebab', label: 'kebab-case', example: 'hello-world' },
    { id: 'dot', label: 'dot.case', example: 'hello.world' },
    { id: 'reverse', label: 'esreveR', example: 'dlrow olleh' },
    { id: 'alternating', label: 'aLtErNaTiNg', example: 'hElLo WoRlD' },
  ];

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Case Converter</span>
          </div>
          <h1>Text Case Converter</h1>
          <p className="tool-page-desc">Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, and more.</p>
        </div>

        <div className="tool-content">
          <div className="form-group">
            <label className="form-label">Enter Your Text</label>
            <textarea className="form-textarea" value={text} onChange={e => setText(e.target.value)}
              placeholder="Type or paste your text here..." style={{ minHeight: '150px', fontFamily: 'var(--font-sans)' }} id="case-input" />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '20px 0' }}>
            {cases.map(c => (
              <button key={c.id} className={`btn ${activeCase === c.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => convert(c.id)} style={{ fontSize: '0.82rem' }}>
                {c.label}
              </button>
            ))}
          </div>

          {output && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="result-label">Result</span>
                <CopyButton text={output} />
              </div>
              <div className="result-area" style={{ minHeight: '150px', whiteSpace: 'pre-wrap', fontSize: '1rem', lineHeight: '1.7' }}>
                {output}
              </div>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>About Case Converter</h2>
          <p>Our free Text Case Converter lets you quickly change the case of any text. Whether you need UPPERCASE for headings, camelCase for code variables, or Title Case for professional documents - simply paste your text and click the button.</p>
          <h3>Supported Cases</h3>
          <ul>
            <li><strong>UPPERCASE:</strong> Converts all letters to capital letters</li>
            <li><strong>lowercase:</strong> Converts all letters to small letters</li>
            <li><strong>Title Case:</strong> Capitalizes the first letter of each word</li>
            <li><strong>camelCase/PascalCase:</strong> Common in programming for variable names</li>
            <li><strong>snake_case/kebab-case:</strong> Used in URLs, file names, and code</li>
          </ul>
        </div>
        <RelatedTools currentSlug="case-converter" category="text" />
      </div>
    </div>
  );
}
