'use client';

import { useState } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState('');
  const [regime, setRegime] = useState<'new' | 'old'>('new');
  const [result, setResult] = useState<{
    monthly: number; yearly: number; basic: number; hra: number; special: number;
    pf: number; pfYearly: number; pt: number; incomeTax: number;
    totalDeductions: number; netMonthly: number; netYearly: number;
  } | null>(null);
  const [error, setError] = useState('');

  const calculate = () => {
    const annual = parseFloat(ctc);
    if (!annual || annual <= 0) {
      setError('Please enter a valid CTC amount greater than 0');
      setResult(null);
      return;
    }
    if (annual > 100000000) {
      setError('CTC amount seems too high. Please check your input.');
      setResult(null);
      return;
    }
    setError('');

    const basic = annual * 0.4;
    const hra = basic * 0.5;
    const special = annual - basic - hra;
    const monthly = annual / 12;

    // PF (12% of basic, capped at 15000 basic for PF = 1800/month)
    const pfMonthly = Math.min(basic / 12 * 0.12, 1800);
    const pfYearly = pfMonthly * 12;

    // Professional Tax (approximate, varies by state)
    const pt = monthly > 15000 ? 200 : 0;
    const ptYearly = pt * 12;

    // Taxable income
    let taxableIncome = annual - pfYearly;
    let tax = 0;

    if (regime === 'new') {
      // New Tax Regime FY 2025-26 (with standard deduction 75000)
      taxableIncome -= 75000;
      if (taxableIncome <= 0) tax = 0;
      else if (taxableIncome <= 400000) tax = 0;
      else if (taxableIncome <= 800000) tax = (taxableIncome - 400000) * 0.05;
      else if (taxableIncome <= 1200000) tax = 20000 + (taxableIncome - 800000) * 0.10;
      else if (taxableIncome <= 1600000) tax = 60000 + (taxableIncome - 1200000) * 0.15;
      else if (taxableIncome <= 2000000) tax = 120000 + (taxableIncome - 1600000) * 0.20;
      else if (taxableIncome <= 2400000) tax = 200000 + (taxableIncome - 2000000) * 0.25;
      else tax = 300000 + (taxableIncome - 2400000) * 0.30;

      // Rebate under 87A (income up to 12 lakh)
      if (taxableIncome <= 1200000) tax = 0;
    } else {
      // Old Tax Regime
      taxableIncome -= 50000; // Standard deduction
      if (taxableIncome <= 0) tax = 0;
      else if (taxableIncome <= 250000) tax = 0;
      else if (taxableIncome <= 500000) tax = (taxableIncome - 250000) * 0.05;
      else if (taxableIncome <= 1000000) tax = 12500 + (taxableIncome - 500000) * 0.20;
      else tax = 112500 + (taxableIncome - 1000000) * 0.30;

      // Rebate under 87A (income up to 5 lakh)
      if (taxableIncome <= 500000) tax = 0;
    }

    // Cess 4%
    const cess = tax * 0.04;
    const totalTax = Math.round(tax + cess);

    const totalDeductions = pfYearly + ptYearly + totalTax;
    const netYearly = annual - totalDeductions;
    const netMonthly = netYearly / 12;

    setResult({
      monthly, yearly: annual, basic, hra, special,
      pf: pfMonthly, pfYearly, pt, incomeTax: totalTax,
      totalDeductions, netMonthly, netYearly,
    });
  };

  const fmt = (n: number) => '\u20B9' + Math.round(n).toLocaleString('en-IN');

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Salary Calculator</span>
          </div>
          <h1>Salary Calculator (CTC to Take-Home)</h1>
          <p className="tool-page-desc">Calculate your in-hand salary from CTC. See monthly take-home pay after PF, professional tax, and income tax deductions (FY 2025-26).</p>
        </div>

        <div className="tool-content">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Annual CTC (Cost to Company)</label>
              <input type="number" className="form-input" value={ctc} onChange={e => setCtc(e.target.value)} placeholder="e.g. 1200000" id="salary-ctc" />
            </div>
            <div className="form-group">
              <label className="form-label">Tax Regime</label>
              <div className="toggle-group">
                <button className={`toggle-option ${regime === 'new' ? 'active' : ''}`} onClick={() => setRegime('new')}>New Regime</button>
                <button className={`toggle-option ${regime === 'old' ? 'active' : ''}`} onClick={() => setRegime('old')}>Old Regime</button>
              </div>
            </div>
          </div>

          <button className="btn btn-primary" onClick={calculate} style={{ marginTop: '16px' }} id="salary-calc-btn">Calculate Take-Home Pay</button>

          {error && (
            <div style={{ marginTop: '16px', padding: '12px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#ef4444', fontSize: '0.88rem' }}>
              {error}
            </div>
          )}
          {result && (
            <div style={{ marginTop: '32px' }}>
              {/* Key Results */}
              <div className="result-grid">
                <div className="result-card">
                  <div className="result-value finance" style={{ fontSize: '2rem' }}>{fmt(result.netMonthly)}</div>
                  <div className="result-label">Monthly Take-Home</div>
                </div>
                <div className="result-card">
                  <div className="result-value" style={{ color: 'var(--accent-dev)', fontSize: '1.5rem' }}>{fmt(result.netYearly)}</div>
                  <div className="result-label">Annual Take-Home</div>
                </div>
                <div className="result-card">
                  <div className="result-value" style={{ color: '#ff375f', fontSize: '1.5rem' }}>{fmt(result.totalDeductions)}</div>
                  <div className="result-label">Total Deductions</div>
                </div>
              </div>

              <div style={{ marginTop: '16px', textAlign: 'right' }}>
                <ShareResult
                  title="Salary Breakdown"
                  text={`CTC: ${fmt(result.yearly)}\nMonthly Take-Home: ${fmt(result.netMonthly)}\nAnnual Take-Home: ${fmt(result.netYearly)}\nTotal Deductions: ${fmt(result.totalDeductions)} (PF + Tax + PT)`}
                />
              </div>
              {/* Breakdown Table */}
              <div style={{ marginTop: '24px', overflowX: 'auto' }}>
                <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase' }}>Component</th>
                      <th style={{ textAlign: 'right', padding: '10px 12px', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase' }}>Monthly</th>
                      <th style={{ textAlign: 'right', padding: '10px 12px', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase' }}>Yearly</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>Basic Salary (40%)</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.basic / 12)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.basic)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>HRA (50% of Basic)</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.hra / 12)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.hra)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}>Special Allowance</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.special / 12)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: 'var(--accent-finance)' }}>{fmt(result.special)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', fontWeight: 700, color: 'var(--text-primary)' }}>Gross Salary</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(result.monthly)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(result.yearly)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: '#ff375f' }}>(-) Employee PF</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.pf)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.pfYearly)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: '#ff375f' }}>(-) Professional Tax</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.pt)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.pt * 12)}</td></tr>
                    <tr><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: '#ff375f' }}>(-) Income Tax + Cess</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.incomeTax / 12)}</td><td style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', color: '#ff375f' }}>{fmt(result.incomeTax)}</td></tr>
                    <tr><td style={{ padding: '12px 12px', fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-finance)', borderTop: '2px solid var(--border-medium)' }}>Net Take-Home Pay</td><td style={{ padding: '12px 12px', textAlign: 'right', fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-finance)', borderTop: '2px solid var(--border-medium)' }}>{fmt(result.netMonthly)}</td><td style={{ padding: '12px 12px', textAlign: 'right', fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-finance)', borderTop: '2px solid var(--border-medium)' }}>{fmt(result.netYearly)}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>How is Take-Home Salary Calculated?</h2>
          <p>Your take-home pay (in-hand salary) is the amount you receive after deducting PF (Provident Fund), professional tax, and income tax from your CTC (Cost to Company). The calculator assumes a standard salary structure: Basic (40% of CTC), HRA (50% of Basic), and the rest as Special Allowance.</p>
          <h3>What is CTC?</h3>
          <p>CTC (Cost to Company) is the total expense a company incurs on an employee per year. It includes salary, PF contributions, bonuses, health insurance, and other benefits. Your actual in-hand salary is always lower than CTC.</p>
          <h3>Tax Regime Comparison</h3>
          <ul>
            <li><strong>New Regime (Recommended):</strong> Lower tax rates, standard deduction of 75,000, but no 80C/80D deductions</li>
            <li><strong>Old Regime:</strong> Higher rates but allows deductions like 80C (1.5L), 80D (health insurance), HRA exemption</li>
          </ul>
        </div>

        <AdUnit slot="salary-bottom" format="horizontal" />
        <RelatedTools currentSlug="salary-calculator" category="finance" />
      </div>
    </div>
  );
}
