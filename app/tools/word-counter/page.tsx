'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

export default function WordCounter() {
  const [text, setText] = useState('');

  const stats = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) return { words: 0, characters: text.length, charsNoSpace: 0, sentences: 0, paragraphs: 0, readingTime: '0 sec', speakingTime: '0 sec' };
    const words = trimmed.split(/\s+/).filter(Boolean).length;
    const charsNoSpace = trimmed.replace(/\s/g, '').length;
    const sentences = trimmed.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphs = trimmed.split(/\n\n+/).filter(p => p.trim()).length;
    const readMin = Math.ceil(words / 200);
    const speakMin = Math.ceil(words / 130);
    const readingTime = readMin < 1 ? `${Math.ceil(words / 200 * 60)} sec` : `${readMin} min`;
    const speakingTime = speakMin < 1 ? `${Math.ceil(words / 130 * 60)} sec` : `${speakMin} min`;
    return { words, characters: text.length, charsNoSpace, sentences, paragraphs, readingTime, speakingTime };
  }, [text]);

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Word Counter</span>
          </div>
          <h1>Word & Character Counter</h1>
          <p className="tool-page-desc">Count words, characters, sentences, and paragraphs in real-time. See reading and speaking time.</p>
        </div>

        <div className="tool-content">
          {/* Stats Bar */}
          <div className="result-grid" style={{ marginBottom: '24px' }}>
            <div className="result-card">
              <div className="result-value finance" style={{ fontSize: '2rem' }}>{stats.words}</div>
              <div className="result-label">Words</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '2rem', color: 'var(--accent-dev)' }}>{stats.characters}</div>
              <div className="result-label">Characters</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '2rem', color: 'var(--accent-text)' }}>{stats.charsNoSpace}</div>
              <div className="result-label">No Spaces</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '2rem', color: 'var(--accent-image)' }}>{stats.sentences}</div>
              <div className="result-label">Sentences</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '2rem', color: 'var(--accent-seo)' }}>{stats.paragraphs}</div>
              <div className="result-label">Paragraphs</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '1.4rem', color: 'var(--accent-finance)' }}>{stats.readingTime}</div>
              <div className="result-label">Reading Time</div>
            </div>
            <div className="result-card">
              <div className="result-value" style={{ fontSize: '1.4rem', color: 'var(--accent-image)' }}>{stats.speakingTime}</div>
              <div className="result-label">Speaking Time</div>
            </div>
          </div>

          <textarea
            className="form-textarea"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Start typing or paste your text here to see real-time word count, character count, sentences, paragraphs, reading time, and speaking time..."
            style={{ minHeight: '350px', fontSize: '1rem', lineHeight: '1.8', fontFamily: 'var(--font-sans)' }}
            id="word-counter-input"
          />

          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
            <button className="btn btn-secondary" onClick={() => setText('')}>Clear</button>
            <button className="btn btn-secondary" onClick={() => setText(text.toUpperCase())}>UPPER</button>
            <button className="btn btn-secondary" onClick={() => setText(text.toLowerCase())}>lower</button>
            <button className="btn btn-secondary" onClick={() => setText(text.split('. ').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('. '))}>Sentence</button>
          </div>
        </div>

        <div className="info-section">
          <h2>About Word Counter</h2>
          <p>Our free Word & Character Counter provides real-time analysis of your text. It counts words, characters (with and without spaces), sentences, and paragraphs as you type. It also estimates reading time (at 200 words/minute) and speaking time (at 130 words/minute).</p>
          <h3>Perfect For</h3>
          <ul>
            <li>Students checking essay word count requirements</li>
            <li>Content writers meeting article length targets</li>
            <li>Social media managers fitting character limits</li>
            <li>Public speakers estimating speech duration</li>
            <li>SEO professionals optimizing meta descriptions</li>
          </ul>
        </div>
        <RelatedTools currentSlug="word-counter" category="text" />
      </div>
    </div>
  );
}
