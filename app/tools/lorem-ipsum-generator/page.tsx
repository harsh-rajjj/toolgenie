'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';

const LOREM_WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem'.split(' ');

function generateWords(count: number): string {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
  }
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(' ') + '.';
}

function generateSentences(count: number): string {
  const sentences: string[] = [];
  for (let i = 0; i < count; i++) {
    const len = 8 + Math.floor(Math.random() * 12);
    sentences.push(generateWords(len));
  }
  return sentences.join(' ');
}

function generateParagraphs(count: number): string {
  const paragraphs: string[] = [];
  for (let i = 0; i < count; i++) {
    const sentCount = 3 + Math.floor(Math.random() * 4);
    paragraphs.push(generateSentences(sentCount));
  }
  return paragraphs.join('\n\n');
}

export default function LoremIpsumGenerator() {
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState('');
  const [startWithLorem, setStartWithLorem] = useState(true);

  const generate = () => {
    let text = '';
    if (type === 'paragraphs') text = generateParagraphs(count);
    else if (type === 'sentences') text = generateSentences(count);
    else text = generateWords(count);

    if (startWithLorem && !text.toLowerCase().startsWith('lorem')) {
      text = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + text;
    }
    setOutput(text);
  };

  const wordCount = output ? output.split(/\s+/).filter(Boolean).length : 0;
  const charCount = output.length;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Lorem Ipsum Generator</span>
          </div>
          <h1>Lorem Ipsum Generator</h1>
          <p className="tool-page-desc">Generate placeholder text for designs, mockups, and layouts. Customizable paragraphs, sentences, or words.</p>
        </div>

        <div className="tool-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end', marginBottom: '20px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Type</label>
              <div className="toggle-group">
                <button className={`toggle-option ${type === 'paragraphs' ? 'active' : ''}`} onClick={() => setType('paragraphs')}>Paragraphs</button>
                <button className={`toggle-option ${type === 'sentences' ? 'active' : ''}`} onClick={() => setType('sentences')}>Sentences</button>
                <button className={`toggle-option ${type === 'words' ? 'active' : ''}`} onClick={() => setType('words')}>Words</button>
              </div>
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Count</label>
              <input type="number" className="form-input" value={count} onChange={e => setCount(Math.max(1, Number(e.target.value)))} min={1} max={100} style={{ width: '80px' }} />
            </div>
            <label className="checkbox-label"><input type="checkbox" checked={startWithLorem} onChange={e => setStartWithLorem(e.target.checked)} /> Start with &quot;Lorem ipsum...&quot;</label>
            <button className="btn btn-primary" onClick={generate} id="lorem-generate-btn">Generate</button>
          </div>

          {output && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{wordCount} words · {charCount} characters</span>
                <CopyButton text={output} />
              </div>
              <div className="result-area" style={{ whiteSpace: 'pre-wrap', fontSize: '0.95rem', lineHeight: '1.8', fontFamily: 'var(--font-sans)' }}>
                {output}
              </div>
            </>
          )}

          {!output && (
            <div className="result-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
              <p style={{ color: 'var(--text-muted)' }}>Click &quot;Generate&quot; to create placeholder text</p>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is Lorem Ipsum?</h2>
          <p>Lorem Ipsum is dummy text used in the printing and typesetting industry since the 1500s. It is used as placeholder text to demonstrate the visual form of a document without relying on meaningful content.</p>
          <h3>Why Use Lorem Ipsum?</h3>
          <ul>
            <li>Focus on layout and design without getting distracted by content</li>
            <li>Test how text flows in different containers and fonts</li>
            <li>Fill mockups before real copy is written</li>
            <li>Standard practice in web design, print design, and app development</li>
          </ul>
        </div>

        <RelatedTools currentSlug="lorem-ipsum-generator" category="text" />
      </div>
    </div>
  );
}
