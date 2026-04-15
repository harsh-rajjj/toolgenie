'use client';

import { useState } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

export default function PercentageCalculator() {
  const [v1, setV1] = useState(25);
  const [v2, setV2] = useState(200);
  const [pOf, setPOf] = useState(20);
  const [pOfNum, setPOfNum] = useState(150);
  const [incFrom, setIncFrom] = useState(100);
  const [incTo, setIncTo] = useState(125);

  const safe = (n: number) => isNaN(n) || !isFinite(n) ? 0 : n;
  const r1 = safe((v1 / 100) * v2);
  const r2 = pOfNum > 0 ? safe((pOf / pOfNum) * 100) : 0;
  const r3 = incFrom > 0 ? safe(((incTo - incFrom) / incFrom) * 100) : 0;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Percentage Calculator</span>
          </div>
          <h1>Percentage Calculator</h1>
          <p className="tool-page-desc">Calculate percentages, percentage of numbers, and percentage increase/decrease - all in one tool.</p>
        </div>

        <div className="tool-content">
          {/* Calculator 1: X% of Y */}
          <div className="result-card" style={{ padding: '24px', marginBottom: '16px' }}>
            <div className="result-label" style={{ marginBottom: '12px' }}>What is X% of Y?</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>What is</span>
              <input type="number" className="form-input" value={v1} onChange={e => setV1(Number(e.target.value))}
                style={{ width: '100px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>% of</span>
              <input type="number" className="form-input" value={v2} onChange={e => setV2(Number(e.target.value))}
                style={{ width: '120px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>=</span>
              <span className="result-value finance" style={{ fontSize: '1.5rem' }}>{r1.toLocaleString(undefined, { maximumFractionDigits: 4 })}</span>
            </div>
          </div>

          {/* Calculator 2: X is what % of Y */}
          <div className="result-card" style={{ padding: '24px', marginBottom: '16px' }}>
            <div className="result-label" style={{ marginBottom: '12px' }}>X is what % of Y?</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <input type="number" className="form-input" value={pOf} onChange={e => setPOf(Number(e.target.value))}
                style={{ width: '100px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>is what % of</span>
              <input type="number" className="form-input" value={pOfNum} onChange={e => setPOfNum(Number(e.target.value))}
                style={{ width: '120px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>=</span>
              <span className="result-value finance" style={{ fontSize: '1.5rem' }}>{r2.toLocaleString(undefined, { maximumFractionDigits: 4 })}%</span>
            </div>
          </div>

          {/* Calculator 3: Percentage change */}
          <div className="result-card" style={{ padding: '24px', marginBottom: '16px' }}>
            <div className="result-label" style={{ marginBottom: '12px' }}>Percentage Increase / Decrease</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>From</span>
              <input type="number" className="form-input" value={incFrom} onChange={e => setIncFrom(Number(e.target.value))}
                style={{ width: '120px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>to</span>
              <input type="number" className="form-input" value={incTo} onChange={e => setIncTo(Number(e.target.value))}
                style={{ width: '120px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>=</span>
              <span className="result-value" style={{ fontSize: '1.5rem', color: r3 >= 0 ? 'var(--accent-finance)' : '#ef4444' }}>
                {r3 >= 0 ? '↑' : '↓'} {Math.abs(r3).toLocaleString(undefined, { maximumFractionDigits: 4 })}%
              </span>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>How to Calculate Percentage</h2>
          <p>Percentage means &quot;per hundred.&quot; To find X% of Y, multiply Y by X/100. For example, 25% of 200 = 200 × 0.25 = 50.</p>
          <h3>Common Percentage Formulas</h3>
          <ul>
            <li><strong>X% of Y</strong> = Y × (X/100)</li>
            <li><strong>X is what % of Y</strong> = (X/Y) × 100</li>
            <li><strong>Percentage change</strong> = ((New - Old) / Old) × 100</li>
          </ul>
        </div>

        <RelatedTools currentSlug="percentage-calculator" category="finance" />
      </div>
    </div>
  );
}
