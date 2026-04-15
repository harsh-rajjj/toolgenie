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

export default function LoanEMICalculator() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [principal, setPrincipal] = usePersistedState('emi-principal', 1000000);
  const [rate, setRate] = usePersistedState('emi-rate', 8.5);
  const [tenure, setTenure] = usePersistedState('emi-tenure', 5);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');

  const result = useMemo(() => {
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    if (months <= 0 || rate <= 0 || principal <= 0) return null;
    const r = rate / 12 / 100;
    const emi = principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    const interestPercent = (totalInterest / totalPayment) * 100;
    const principalPercent = (principal / totalPayment) * 100;

    // Amortization schedule (yearly summary)
    const schedule: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let balance = principal;
    let yearPrincipal = 0;
    let yearInterest = 0;
    for (let m = 1; m <= months; m++) {
      const interestForMonth = balance * r;
      const principalForMonth = emi - interestForMonth;
      balance -= principalForMonth;
      yearPrincipal += principalForMonth;
      yearInterest += interestForMonth;
      if (m % 12 === 0 || m === months) {
        schedule.push({
          year: Math.ceil(m / 12),
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          balance: Math.max(0, balance),
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }

    return { emi, totalPayment, totalInterest, interestPercent, principalPercent, months, schedule };
  }, [principal, rate, tenure, tenureType, currency]);

  const circumference = 2 * Math.PI * 70;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Loan EMI Calculator</span>
          </div>
          <h1>Loan EMI Calculator</h1>
          <p className="tool-page-desc">Calculate monthly EMI, total interest, and view amortization schedule for any loan.</p>
          <div style={{ marginTop: '16px' }}>
            <div className="currency-toggle">
              <button className={`currency-option ${currency === 'INR' ? 'active' : ''}`} onClick={() => setCurrency('INR')}>INR</button>
              <button className={`currency-option ${currency === 'USD' ? 'active' : ''}`} onClick={() => setCurrency('USD')}>USD</button>
            </div>
          </div>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            {/* Inputs */}
            <div>
              <div className="form-group">
                <label className="form-label">Loan Amount ({currency === 'INR' ? '₹' : '$'})</label>
                <input type="number" className="form-input" value={principal} onChange={e => setPrincipal(Number(e.target.value))} min={0} id="loan-amount" />
              </div>
              <div className="form-group">
                <label className="form-label">Interest Rate (% per annum): {rate}%</label>
                <input type="range" className="range-slider" min={0.5} max={30} step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))} id="interest-rate" />
                <input type="number" className="form-input" value={rate} onChange={e => setRate(Number(e.target.value))} min={0.1} max={50} step={0.1} style={{ marginTop: '8px' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Loan Tenure</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="number" className="form-input" value={tenure} onChange={e => setTenure(Number(e.target.value))} min={1} id="loan-tenure" style={{ flex: 1 }} />
                  <div className="toggle-group">
                    <button className={`toggle-option ${tenureType === 'years' ? 'active' : ''}`} onClick={() => setTenureType('years')}>Years</button>
                    <button className={`toggle-option ${tenureType === 'months' ? 'active' : ''}`} onClick={() => setTenureType('months')}>Months</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div>
              {result ? (
                <>
                  <div className="result-grid">
                    <div className="result-card">
                      <div className="result-label">Monthly EMI</div>
                      <div className="result-value finance" style={{ fontSize: '1.5rem' }}>{formatCurrency(result.emi, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Total Interest</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: '#f59e0b' }}>{formatCurrency(result.totalInterest, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Total Payment</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{formatCurrency(result.totalPayment, currency)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">Tenure</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: 'var(--accent-dev)' }}>{result.months} mo</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <ShareResult
                      title="Loan EMI Calculation"
                      text={`Loan EMI: ${formatCurrency(result.emi, currency)}/month\nLoan: ${formatCurrency(principal, currency)} at ${rate}% for ${result.months} months\nTotal Interest: ${formatCurrency(result.totalInterest, currency)}\nTotal Payment: ${formatCurrency(result.totalPayment, currency)}`}
                    />
                  </div>
                  {/* Donut Chart */}
                  <div className="chart-container">
                    <div className="donut-chart">
                      <svg viewBox="0 0 160 160">
                        <circle cx="80" cy="80" r="70" fill="none" stroke="var(--bg-elevated)" strokeWidth="16" />
                        <circle cx="80" cy="80" r="70" fill="none" stroke="var(--accent-finance)" strokeWidth="16"
                          strokeDasharray={`${(result.principalPercent / 100) * circumference} ${circumference}`}
                          strokeLinecap="round" />
                        <circle cx="80" cy="80" r="70" fill="none" stroke="#f59e0b" strokeWidth="16"
                          strokeDasharray={`${(result.interestPercent / 100) * circumference} ${circumference}`}
                          strokeDashoffset={`-${(result.principalPercent / 100) * circumference}`}
                          strokeLinecap="round" />
                      </svg>
                      <div className="donut-center">
                        <div className="donut-center-value">{formatNumber(result.principalPercent, 0)}%</div>
                        <div className="donut-center-label">Principal</div>
                      </div>
                    </div>
                    <div className="chart-legend">
                      <div className="legend-item">
                        <div className="legend-dot" style={{ background: 'var(--accent-finance)' }} />
                        <span className="legend-label">Principal</span>
                        <span className="legend-value">{formatCurrency(principal, currency)}</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-dot" style={{ background: '#f59e0b' }} />
                        <span className="legend-label">Interest</span>
                        <span className="legend-value">{formatCurrency(result.totalInterest, currency)}</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState message="Enter loan amount, rate, and tenure to see your EMI breakdown" />
              )}
            </div>
          </div>

          {/* Amortization Table */}
          {result && result.schedule.length > 0 && (
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Principal Paid</th>
                    <th>Interest Paid</th>
                    <th>Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map(row => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{formatCurrency(row.principalPaid, currency)}</td>
                      <td>{formatCurrency(row.interestPaid, currency)}</td>
                      <td>{formatCurrency(row.balance, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* SEO Content */}
        <div className="info-section">
          <h2>How is EMI Calculated?</h2>
          <p>EMI (Equated Monthly Installment) is calculated using the formula: <strong>EMI = P × r × (1 + r)^n / ((1 + r)^n – 1)</strong>, where P is the principal loan amount, r is the monthly interest rate, and n is the total number of monthly installments.</p>
          <h3>What Affects Your EMI?</h3>
          <ul>
            <li><strong>Loan Amount:</strong> Higher loan amount means higher EMI</li>
            <li><strong>Interest Rate:</strong> Higher rate increases total interest and EMI</li>
            <li><strong>Tenure:</strong> Longer tenure reduces EMI but increases total interest paid</li>
          </ul>
        </div>

        <AdUnit slot="emi-mid" format="horizontal" />

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-item">
            <div className="faq-question">What is EMI?</div>
            <div className="faq-answer">EMI stands for Equated Monthly Installment. It is the fixed payment amount made by a borrower to a lender at a specified date each calendar month.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">Is this calculator accurate?</div>
            <div className="faq-answer">Yes, this calculator uses the standard EMI formula used by banks worldwide. The results match what banks and financial institutions calculate.</div>
          </div>
        </div>
        <AdUnit slot="emi-bottom" format="rectangle" />
        <RelatedTools currentSlug="loan-emi-calculator" category="finance" />
      </div>
    </div>
  );
}
