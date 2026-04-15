'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';

interface TaxResult {
  regime: string;
  taxableIncome: number;
  tax: number;
  cess: number;
  total: number;
}

function calculateOldRegime(income: number, ded80c: number, ded80d: number, hra: number, stdDed: number): TaxResult {
  const taxable = Math.max(0, income - ded80c - ded80d - hra - stdDed);
  let tax = 0;
  if (taxable > 1500000) tax += (taxable - 1500000) * 0.30;
  if (taxable > 1250000) tax += Math.min(taxable - 1250000, 250000) * 0.25;
  if (taxable > 1000000) tax += Math.min(taxable - 1000000, 250000) * 0.20;
  if (taxable > 750000) tax += Math.min(taxable - 750000, 250000) * 0.15;
  if (taxable > 500000) tax += Math.min(taxable - 500000, 250000) * 0.10;
  if (taxable > 300000) tax += Math.min(taxable - 300000, 200000) * 0.05;
  tax = Math.max(0, tax);
  const cess = tax * 0.04;
  return { regime: 'Old Regime', taxableIncome: taxable, tax, cess, total: tax + cess };
}

function calculateNewRegime(income: number, stdDed: number): TaxResult {
  const taxable = Math.max(0, income - stdDed);
  let tax = 0;
  // FY 2025-26 New Regime slabs
  if (taxable > 2400000) tax += (taxable - 2400000) * 0.30;
  if (taxable > 2100000) tax += Math.min(taxable - 2100000, 300000) * 0.25;
  if (taxable > 1800000) tax += Math.min(taxable - 1800000, 300000) * 0.20;
  if (taxable > 1500000) tax += Math.min(taxable - 1500000, 300000) * 0.15;
  if (taxable > 1200000) tax += Math.min(taxable - 1200000, 300000) * 0.10;
  if (taxable > 400000) tax += Math.min(taxable - 400000, 800000) * 0.05;
  tax = Math.max(0, tax);
  // Rebate u/s 87A for income up to 12 lakhs (new regime)
  if (taxable <= 1200000) tax = 0;
  const cess = tax * 0.04;
  return { regime: 'New Regime', taxableIncome: taxable, tax, cess, total: tax + cess };
}

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(1200000);
  const [ded80c, setDed80c] = useState(150000);
  const [ded80d, setDed80d] = useState(25000);
  const [hra, setHra] = useState(0);
  const stdDed = 75000; // Standard deduction FY 2025-26

  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(n);

  const oldResult = useMemo(() => calculateOldRegime(income, ded80c, ded80d, hra, stdDed), [income, ded80c, ded80d, hra]);
  const newResult = useMemo(() => calculateNewRegime(income, stdDed), [income]);

  const better = oldResult.total <= newResult.total ? 'Old' : 'New';
  const savings = Math.abs(oldResult.total - newResult.total);

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Income Tax Calculator</span>
          </div>
          <h1>Income Tax Calculator India (FY 2025-26)</h1>
          <p className="tool-page-desc">Compare Old vs New Tax Regime. See which regime saves you more tax with detailed breakdown.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Annual Income (₹)</label>
                <input type="number" className="form-input" value={income} onChange={e => setIncome(Number(e.target.value))} min={0} id="tax-income" />
              </div>
              <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', marginBottom: '16px' }}>
                <div className="result-label" style={{ marginBottom: '12px' }}>Deductions (Old Regime Only)</div>
                <div className="form-group">
                  <label className="form-label">Section 80C (₹)</label>
                  <input type="number" className="form-input" value={ded80c} onChange={e => setDed80c(Math.min(150000, Number(e.target.value)))} min={0} max={150000} />
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Max: ₹1,50,000 (PPF, ELSS, LIC, etc.)</span>
                </div>
                <div className="form-group">
                  <label className="form-label">Section 80D - Health Insurance (₹)</label>
                  <input type="number" className="form-input" value={ded80d} onChange={e => setDed80d(Math.min(100000, Number(e.target.value)))} min={0} max={100000} />
                </div>
                <div className="form-group">
                  <label className="form-label">HRA Exemption (₹)</label>
                  <input type="number" className="form-input" value={hra} onChange={e => setHra(Number(e.target.value))} min={0} />
                </div>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Standard Deduction: ₹75,000 (applied to both regimes)</div>
            </div>

            <div>
              {/* Recommendation Banner */}
              <div style={{
                padding: '16px 20px', marginBottom: '20px',
                background: 'rgba(48, 209, 88, 0.08)', border: '1px solid rgba(48, 209, 88, 0.2)',
                borderRadius: 'var(--radius-lg)', textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Recommended</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-finance)', marginTop: '4px' }}>
                  {better} Regime saves you {fmt(savings)}
                </div>
              </div>

              {/* Side-by-side comparison */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[oldResult, newResult].map(r => (
                  <div key={r.regime} style={{
                    padding: '20px', background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-lg)',
                    border: `1px solid ${(r.regime === better + ' Regime') ? 'rgba(48,209,88,0.3)' : 'var(--border-subtle)'}`,
                  }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px' }}>{r.regime}</div>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Taxable Income</span>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{fmt(r.taxableIncome)}</div>
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Tax</span>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{fmt(r.tax)}</div>
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Cess (4%)</span>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{fmt(r.cess)}</div>
                    </div>
                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '8px', marginTop: '8px' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Total Tax</span>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-finance)' }}>{fmt(r.total)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '16px', textAlign: 'right' }}>
                <ShareResult
                  title="Income Tax Comparison"
                  text={`Income: ${fmt(income)} (FY 2025-26)\n\nOld Regime Tax: ${fmt(oldResult.total)}\nNew Regime Tax: ${fmt(newResult.total)}\n\n${better} Regime saves ${fmt(savings)}`}
                />
              </div>            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>Income Tax Slabs FY 2025-26</h2>
          <h3>New Tax Regime (Default)</h3>
          <div className="data-table-container">
            <table className="data-table">
              <thead><tr><th>Income Slab</th><th>Tax Rate</th></tr></thead>
              <tbody>
                <tr><td>Up to ₹4,00,000</td><td>Nil</td></tr>
                <tr><td>₹4,00,001 – ₹12,00,000</td><td>5%</td></tr>
                <tr><td>₹12,00,001 – ₹15,00,000</td><td>10%</td></tr>
                <tr><td>₹15,00,001 – ₹18,00,000</td><td>15%</td></tr>
                <tr><td>₹18,00,001 – ₹21,00,000</td><td>20%</td></tr>
                <tr><td>₹21,00,001 – ₹24,00,000</td><td>25%</td></tr>
                <tr><td>Above ₹24,00,000</td><td>30%</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '12px' }}><em>Rebate u/s 87A: No tax if taxable income ≤ ₹12,00,000 under new regime.</em></p>
        </div>

        <AdUnit slot="tax-bottom" format="horizontal" />
        <RelatedTools currentSlug="income-tax-calculator" category="finance" />
      </div>
    </div>
  );
}
