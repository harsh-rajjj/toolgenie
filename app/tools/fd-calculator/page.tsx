'use client';

import { useState, useMemo } from 'react';
import { usePersistedState } from '@/lib/use-persisted-state';
import Link from 'next/link';
import { formatCurrency, formatNumber } from '@/lib/tools-data';
import type { Currency } from '@/types';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';

export default function FDCalculator() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [principal, setPrincipal] = usePersistedState('fd-principal', 100000);
  const [rate, setRate] = usePersistedState('fd-rate', 7.1);
  const [tenure, setTenure] = usePersistedState('fd-tenure', 5);
  const [compounding, setCompounding] = useState(4); // quarterly

  const result = useMemo(() => {
    if (principal <= 0 || rate <= 0 || tenure <= 0) return null;
    const r = rate / 100;
    const maturity = principal * Math.pow(1 + r / compounding, compounding * tenure);
    const interest = maturity - principal;
    const effectiveRate = (Math.pow(1 + r / compounding, compounding) - 1) * 100;

    const yearData: { year: number; amount: number; interest: number }[] = [];
    for (let y = 1; y <= tenure; y++) {
      const amt = principal * Math.pow(1 + r / compounding, compounding * y);
      yearData.push({ year: y, amount: amt, interest: amt - principal });
    }

    return { maturity, interest, effectiveRate, yearData };
  }, [principal, rate, tenure, compounding]);

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>FD Calculator</span>
          </div>
          <h1>Fixed Deposit (FD) Calculator</h1>
          <p className="tool-page-desc">Calculate maturity amount and interest earned on Fixed Deposits. Compare FD returns across different banks.</p>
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
                <label className="form-label">Deposit Amount ({currency === 'INR' ? '₹' : '$'})</label>
                <input type="number" className="form-input" value={principal} onChange={e => setPrincipal(Number(e.target.value))} min={0} id="fd-principal" />
              </div>
              <div className="form-group">
                <label className="form-label">Interest Rate: {rate}% p.a.</label>
                <input type="range" className="range-slider" min={1} max={15} step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))} />
                <input type="number" className="form-input" value={rate} onChange={e => setRate(Number(e.target.value))} step={0.1} style={{ marginTop: '8px' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Tenure: {tenure} year{tenure > 1 ? 's' : ''}</label>
                <input type="range" className="range-slider" min={1} max={10} value={tenure} onChange={e => setTenure(Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Compounding</label>
                <select className="form-select" value={compounding} onChange={e => setCompounding(Number(e.target.value))}>
                  <option value={1}>Annually</option>
                  <option value={2}>Semi-Annually</option>
                  <option value={4}>Quarterly</option>
                  <option value={12}>Monthly</option>
                </select>
              </div>
            </div>

            <div>
              {result && (
                <>
                  <div className="result-grid">
                    <div className="result-card">
                      <div className="result-label">Maturity Amount</div>
                      <div className="result-value finance" style={{ fontSize: '1.5rem' }}>{formatCurrency(result.maturity, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Total Interest</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: '#f59e0b' }}>{formatCurrency(result.interest, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Deposited</div>
                      <div className="result-value" style={{ fontSize: '1.2rem', color: 'var(--accent-dev)' }}>{formatCurrency(principal, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Effective Rate</div>
                      <div className="result-value" style={{ fontSize: '1.2rem', color: 'var(--accent-image)' }}>{formatNumber(result.effectiveRate, 2)}%</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <ShareResult
                      title="FD Maturity Calculation"
                      text={`FD: ${formatCurrency(principal, currency)} at ${rate}% for ${tenure} years\nMaturity Amount: ${formatCurrency(result.maturity, currency)}\nInterest Earned: ${formatCurrency(result.interest, currency)}\nEffective Rate: ${formatNumber(result.effectiveRate, 2)}%`}
                    />
                  </div>
                  <div className="data-table-container" style={{ marginTop: '20px' }}>
                    <table className="data-table">
                      <thead><tr><th>Year</th><th>Value</th><th>Interest Earned</th></tr></thead>
                      <tbody>
                        {result.yearData.map(d => (
                          <tr key={d.year}>
                            <td>{d.year}</td>
                            <td style={{ color: 'var(--accent-finance)' }}>{formatCurrency(d.amount, currency)}</td>
                            <td>{formatCurrency(d.interest, currency)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>What is a Fixed Deposit?</h2>
          <p>A Fixed Deposit (FD) is a financial instrument provided by banks that offers a higher rate of interest than a regular savings account, until the given maturity date. The interest rate is fixed at the time of deposit and does not change.</p>
          <h3>Popular FD Rates in India (2026)</h3>
          <ul>
            <li><strong>SBI:</strong> 6.50% - 7.10% (1-10 years)</li>
            <li><strong>HDFC:</strong> 6.60% - 7.40% (1-10 years)</li>
            <li><strong>ICICI:</strong> 6.70% - 7.25% (1-10 years)</li>
            <li><strong>Post Office:</strong> 6.90% - 7.50% (1-5 years)</li>
          </ul>
          <p><em>Rates are indicative. Please check with your bank for the latest rates.</em></p>
        </div>

        <AdUnit slot="fd-bottom" format="horizontal" />
        <RelatedTools currentSlug="fd-calculator" category="finance" />
      </div>
    </div>
  );
}
