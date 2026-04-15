'use client';

import { useState, useMemo } from 'react';
import { usePersistedState } from '@/lib/use-persisted-state';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';
import EmptyState from '@/components/EmptyState';
import { formatCurrency, formatNumber } from '@/lib/tools-data';
import type { Currency } from '@/types';

export default function SIPCalculator() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [monthlyInvestment, setMonthlyInvestment] = usePersistedState('sip-monthly', 5000);
  const [rate, setRate] = usePersistedState('sip-rate', 12);
  const [years, setYears] = usePersistedState('sip-years', 10);

  const result = useMemo(() => {
    if (monthlyInvestment <= 0 || rate <= 0 || years <= 0) return null;
    const months = years * 12;
    const r = rate / 12 / 100;
    const futureValue = monthlyInvestment * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    const totalInvested = monthlyInvestment * months;
    const wealthGained = futureValue - totalInvested;

    const yearData: { year: number; invested: number; value: number; gain: number }[] = [];
    for (let y = 1; y <= years; y++) {
      const m = y * 12;
      const fv = monthlyInvestment * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      const inv = monthlyInvestment * m;
      yearData.push({ year: y, invested: inv, value: fv, gain: fv - inv });
    }

    return { futureValue, totalInvested, wealthGained, yearData };
  }, [monthlyInvestment, rate, years, currency]);

  const maxVal = result?.yearData[result.yearData.length - 1]?.value || 1;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>SIP Calculator</span>
          </div>
          <h1>SIP Calculator</h1>
          <p className="tool-page-desc">Calculate returns on Systematic Investment Plan (SIP) in mutual funds. See how small monthly investments grow into wealth.</p>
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
                <label className="form-label">Monthly Investment ({currency === 'INR' ? '₹' : '$'})</label>
                <input type="number" className="form-input" value={monthlyInvestment} onChange={e => setMonthlyInvestment(Number(e.target.value))} min={100} id="sip-monthly" />
              </div>
              <div className="form-group">
                <label className="form-label">Expected Return Rate: {rate}% p.a.</label>
                <input type="range" className="range-slider" min={1} max={30} step={0.5} value={rate} onChange={e => setRate(Number(e.target.value))} />
                <input type="number" className="form-input" value={rate} onChange={e => setRate(Number(e.target.value))} step={0.5} style={{ marginTop: '8px' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Time Period: {years} years</label>
                <input type="range" className="range-slider" min={1} max={40} value={years} onChange={e => setYears(Number(e.target.value))} />
              </div>
            </div>

            <div>
              {result ? (
                <>
                  <div className="result-grid">
                    <div className="result-card">
                      <div className="result-label">Total Value</div>
                      <div className="result-value finance" style={{ fontSize: '1.4rem' }}>{formatCurrency(result.futureValue, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Total Invested</div>
                      <div className="result-value" style={{ fontSize: '1.2rem', color: 'var(--accent-dev)' }}>{formatCurrency(result.totalInvested, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Wealth Gained</div>
                      <div className="result-value" style={{ fontSize: '1.2rem', color: '#f59e0b' }}>{formatCurrency(result.wealthGained, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Returns</div>
                      <div className="result-value" style={{ fontSize: '1.2rem', color: 'var(--accent-image)' }}>{formatNumber((result.wealthGained / result.totalInvested) * 100, 1)}%</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <ShareResult
                      title="SIP Investment Projection"
                      text={`SIP: ${formatCurrency(monthlyInvestment, currency)}/month for ${years} years at ${rate}%\nTotal Invested: ${formatCurrency(result.totalInvested, currency)}\nFuture Value: ${formatCurrency(result.futureValue, currency)}\nWealth Gained: ${formatCurrency(result.wealthGained, currency)}`}
                    />
                  </div>
                  {/* Stacked Bar Chart */}
                  <div style={{ marginTop: '32px' }}>
                    <div className="result-label">Investment vs Returns Over Time</div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '180px', marginTop: '16px' }}>
                      {result.yearData.map(d => (
                        <div key={d.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                          <div style={{ width: '100%', maxWidth: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: `${(d.value / maxVal) * 100}%` }}>
                            <div style={{ background: '#f59e0b', borderRadius: '3px 3px 0 0', height: `${(d.gain / d.value) * 100}%`, minHeight: '2px' }} title={`Gains: ${formatCurrency(d.gain, currency)}`} />
                            <div style={{ background: 'var(--accent-dev)', height: `${(d.invested / d.value) * 100}%`, minHeight: '2px' }} title={`Invested: ${formatCurrency(d.invested, currency)}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '12px', justifyContent: 'center' }}>
                      <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--accent-dev)' }} /><span className="legend-label">Invested</span></div>
                      <div className="legend-item"><div className="legend-dot" style={{ background: '#f59e0b' }} /><span className="legend-label">Returns</span></div>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState message="Enter monthly investment, rate, and tenure to see your SIP returns" />
              )}
            </div>
          </div>

          {result && (
            <div className="data-table-container">
              <table className="data-table">
                <thead><tr><th>Year</th><th>Invested</th><th>Value</th><th>Wealth Gained</th></tr></thead>
                <tbody>
                  {result.yearData.map(d => (
                    <tr key={d.year}>
                      <td>{d.year}</td>
                      <td>{formatCurrency(d.invested, currency)}</td>
                      <td style={{ color: 'var(--accent-finance)' }}>{formatCurrency(d.value, currency)}</td>
                      <td style={{ color: '#f59e0b' }}>{formatCurrency(d.gain, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is SIP?</h2>
          <p>SIP (Systematic Investment Plan) is a method of investing a fixed amount regularly in mutual funds. It leverages the power of compounding and rupee cost averaging to build wealth over time.</p>
          <h3>Benefits of SIP</h3>
          <ul>
            <li><strong>Disciplined investing:</strong> Automates your investment habit</li>
            <li><strong>Rupee cost averaging:</strong> You buy more units when prices are low, fewer when high</li>
            <li><strong>Power of compounding:</strong> Returns generate their own returns over time</li>
            <li><strong>Start small:</strong> You can start with as little as ₹500/month</li>
          </ul>
          <h3>SIP Formula</h3>
          <p>FV = P × ((1 + r)^n – 1) / r × (1 + r), where P is monthly investment, r is monthly rate, n is total months.</p>
        </div>
        <AdUnit slot="sip-bottom" format="horizontal" />
        <RelatedTools currentSlug="sip-calculator" category="finance" />
      </div>
    </div>
  );
}
