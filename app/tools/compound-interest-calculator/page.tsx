'use client';

import { useState, useMemo } from 'react';
import { usePersistedState } from '@/lib/use-persisted-state';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';
import { formatCurrency, formatNumber } from '@/lib/tools-data';
import type { Currency } from '@/types';

export default function CompoundInterestCalculator() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [principal, setPrincipal] = usePersistedState('ci-principal', 100000);
  const [rate, setRate] = usePersistedState('ci-rate', 12);
  const [time, setTime] = usePersistedState('ci-time', 10);
  const [frequency, setFrequency] = useState(12); // monthly

  const result = useMemo(() => {
    if (principal <= 0 || rate <= 0 || time <= 0) return null;
    const r = rate / 100;
    const amount = principal * Math.pow(1 + r / frequency, frequency * time);
    const interest = amount - principal;

    // Year-by-year breakdown
    const yearData: { year: number; amount: number; interest: number }[] = [];
    for (let y = 1; y <= time; y++) {
      const amt = principal * Math.pow(1 + r / frequency, frequency * y);
      yearData.push({ year: y, amount: amt, interest: amt - principal });
    }

    return { amount, interest, yearData };
  }, [principal, rate, time, frequency, currency]);

  const maxAmount = result?.yearData[result.yearData.length - 1]?.amount || 1;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Compound Interest Calculator</span>
          </div>
          <h1>Compound Interest Calculator</h1>
          <p className="tool-page-desc">See how your money grows exponentially with the power of compound interest.</p>
          <div style={{ marginTop: '16px' }}>
            <div className="currency-toggle">
              <button className={`currency-option ${currency === 'INR' ? 'active' : ''}`} onClick={() => setCurrency('INR')}>INR</button>
              <button className={`currency-option ${currency === 'USD' ? 'active' : ''}`} onClick={() => setCurrency('USD')}>USD</button>
            </div>
          </div>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Principal Amount ({currency === 'INR' ? '₹' : '$'})</label>
                <input type="number" className="form-input" value={principal} onChange={e => setPrincipal(Number(e.target.value))} min={0} id="ci-principal" />
              </div>
              <div className="form-group">
                <label className="form-label">Annual Interest Rate: {rate}%</label>
                <input type="range" className="range-slider" min={0.5} max={50} step={0.5} value={rate} onChange={e => setRate(Number(e.target.value))} />
                <input type="number" className="form-input" value={rate} onChange={e => setRate(Number(e.target.value))} step={0.1} style={{ marginTop: '8px' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Time Period (Years)</label>
                <input type="number" className="form-input" value={time} onChange={e => setTime(Number(e.target.value))} min={1} max={50} id="ci-time" />
              </div>
              <div className="form-group">
                <label className="form-label">Compounding Frequency</label>
                <select className="form-select" value={frequency} onChange={e => setFrequency(Number(e.target.value))} id="ci-frequency">
                  <option value={1}>Annually</option>
                  <option value={2}>Semi-Annually</option>
                  <option value={4}>Quarterly</option>
                  <option value={12}>Monthly</option>
                  <option value={365}>Daily</option>
                </select>
              </div>
            </div>

            <div>
              {result && (
                <>
                  <div className="result-grid">
                    <div className="result-card">
                      <div className="result-label">Total Amount</div>
                      <div className="result-value finance" style={{ fontSize: '1.4rem' }}>{formatCurrency(result.amount, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Total Interest Earned</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: '#f59e0b' }}>{formatCurrency(result.interest, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Principal</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: 'var(--accent-dev)' }}>{formatCurrency(principal, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Growth Multiple</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: 'var(--accent-image)' }}>{formatNumber(result.amount / principal, 1)}x</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <ShareResult
                      title="Compound Interest Calculation"
                      text={`Principal: ${formatCurrency(principal, currency)}\nRate: ${rate}% p.a. for ${time} years\nTotal Amount: ${formatCurrency(result.amount, currency)}\nInterest Earned: ${formatCurrency(result.interest, currency)}\nGrowth: ${formatNumber(result.amount / principal, 1)}x`}
                    />
                  </div>
                  {/* Bar Chart */}
                  <div style={{ marginTop: '32px' }}>
                    <div className="result-label">Growth Over Time</div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '200px', marginTop: '16px', padding: '0 4px' }}>
                      {result.yearData.map(d => (
                        <div key={d.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                          <div style={{
                            width: '100%',
                            maxWidth: '40px',
                            background: 'var(--gradient-finance)',
                            borderRadius: '4px 4px 0 0',
                            height: `${(d.amount / maxAmount) * 100}%`,
                            minHeight: '4px',
                            transition: 'height 0.5s ease',
                            position: 'relative',
                          }}
                            title={`Year ${d.year}: ${formatCurrency(d.amount, currency)}`}
                          />
                          {(d.year === 1 || d.year === result.yearData.length || d.year % Math.ceil(result.yearData.length / 5) === 0) && (
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>Y{d.year}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Year Table */}
          {result && (
            <div className="data-table-container">
              <table className="data-table">
                <thead><tr><th>Year</th><th>Amount</th><th>Interest Earned</th><th>Growth</th></tr></thead>
                <tbody>
                  {result.yearData.map(d => (
                    <tr key={d.year}>
                      <td>{d.year}</td>
                      <td>{formatCurrency(d.amount, currency)}</td>
                      <td>{formatCurrency(d.interest, currency)}</td>
                      <td style={{ color: 'var(--accent-finance)' }}>{formatNumber(d.amount / principal, 2)}x</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is Compound Interest?</h2>
          <p>Compound interest is interest calculated on the initial principal and also on the accumulated interest from previous periods. It&apos;s often called &quot;interest on interest&quot; and makes your money grow exponentially over time.</p>
          <p>The formula is: <strong>A = P(1 + r/n)^(nt)</strong>, where A is the final amount, P is the principal, r is the annual rate, n is compounding frequency, and t is time in years.</p>
          <h3>The Power of Compounding</h3>
          <p>Albert Einstein reportedly called compound interest the &quot;eighth wonder of the world.&quot; The longer you let your money compound, the more dramatic the growth becomes. Starting early is the single most important factor in building wealth.</p>
        </div>
        <AdUnit slot="ci-bottom" format="horizontal" />
        <RelatedTools currentSlug="compound-interest-calculator" category="finance" />
      </div>
    </div>
  );
}
