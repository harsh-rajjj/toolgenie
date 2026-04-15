'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';
import ShareResult from '@/components/ShareResult';
import AdUnit from '@/components/AdUnit';

export default function GSTCalculator() {
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [amount, setAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);

  const result = useMemo(() => {
    if (amount <= 0 || gstRate <= 0) return null;
    if (mode === 'add') {
      const gstAmount = amount * (gstRate / 100);
      const total = amount + gstAmount;
      const cgst = gstAmount / 2;
      const sgst = gstAmount / 2;
      return { original: amount, gstAmount, total, cgst, sgst, igst: gstAmount };
    } else {
      const original = amount / (1 + gstRate / 100);
      const gstAmount = amount - original;
      const cgst = gstAmount / 2;
      const sgst = gstAmount / 2;
      return { original, gstAmount, total: amount, cgst, sgst, igst: gstAmount };
    }
  }, [amount, gstRate, mode]);

  const fmt = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(n);
  const gstRates = [3, 5, 12, 18, 28];

  const summary = result ? `Base: ${fmt(result.original)} | GST (${gstRate}%): ${fmt(result.gstAmount)} | Total: ${fmt(result.total)}` : '';

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>GST Calculator</span>
          </div>
          <h1>GST Calculator India</h1>
          <p className="tool-page-desc">Add or remove GST from any amount. See CGST, SGST, and IGST breakdowns instantly.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Calculation Type</label>
                <div className="toggle-group">
                  <button className={`toggle-option ${mode === 'add' ? 'active' : ''}`} onClick={() => setMode('add')}>➕ Add GST</button>
                  <button className={`toggle-option ${mode === 'remove' ? 'active' : ''}`} onClick={() => setMode('remove')}>➖ Remove GST</button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">{mode === 'add' ? 'Amount (Before GST)' : 'Amount (Including GST)'} - ₹</label>
                <input type="number" className="form-input" value={amount} onChange={e => setAmount(Number(e.target.value))} min={0} id="gst-amount" />
              </div>
              <div className="form-group">
                <label className="form-label">GST Rate: {gstRate}%</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  {gstRates.map(r => (
                    <button key={r} className={`btn ${gstRate === r ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setGstRate(r)} style={{ padding: '6px 16px', fontSize: '0.85rem' }}>{r}%</button>
                  ))}
                </div>
                <input type="number" className="form-input" value={gstRate} onChange={e => setGstRate(Number(e.target.value))} min={0.1} max={50} step={0.1} placeholder="Custom rate" />
              </div>
            </div>

            <div>
              {result && (
                <>
                  <div className="result-grid">
                    <div className="result-card">
                      <div className="result-label">Base Amount</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: 'var(--accent-dev)' }}>{fmt(result.original)}</div>
                    </div>
                    <div className="result-card">
                      <div className="result-label">GST Amount ({gstRate}%)</div>
                      <div className="result-value" style={{ fontSize: '1.3rem', color: '#f59e0b' }}>{fmt(result.gstAmount)}</div>
                    </div>
                    <div className="result-card" style={{ gridColumn: '1 / -1' }}>
                      <div className="result-label">Total Amount</div>
                      <div className="result-value finance" style={{ fontSize: '1.8rem' }}>{fmt(result.total)}</div>
                    </div>
                  </div>

                  {/* CGST/SGST/IGST Table */}
                  <div className="data-table-container" style={{ marginTop: '20px' }}>
                    <table className="data-table">
                      <thead><tr><th>Component</th><th>Rate</th><th>Amount</th></tr></thead>
                      <tbody>
                        <tr><td>CGST</td><td>{gstRate / 2}%</td><td>{fmt(result.cgst)}</td></tr>
                        <tr><td>SGST</td><td>{gstRate / 2}%</td><td>{fmt(result.sgst)}</td></tr>
                        <tr style={{ borderTop: '2px solid var(--border-medium)' }}><td><strong>IGST</strong> (Interstate)</td><td><strong>{gstRate}%</strong></td><td><strong>{fmt(result.igst)}</strong></td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <CopyButton text={summary} label="Copy Summary" />
                    <ShareResult
                      title="GST Calculation"
                      text={`GST Calculation (${mode === 'add' ? 'Add' : 'Remove'} GST)\nBase Amount: ${fmt(result.original)}\nGST (${gstRate}%): ${fmt(result.gstAmount)}\nCGST: ${fmt(result.cgst)} | SGST: ${fmt(result.sgst)}\nTotal: ${fmt(result.total)}`}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>What is GST?</h2>
          <p>GST (Goods and Services Tax) is an indirect tax applied in India on the supply of goods and services. It replaced multiple taxes like VAT, Service Tax, and Excise Duty, creating a unified tax structure.</p>
          <h3>GST Rates in India</h3>
          <ul>
            <li><strong>0%:</strong> Essential items like milk, vegetables, grains</li>
            <li><strong>3%:</strong> Gold, silver, and precious metals</li>
            <li><strong>5%:</strong> Basic necessities, economy flights, branded food</li>
            <li><strong>12%:</strong> Smartphones under ₹2000, processed foods, business class flights</li>
            <li><strong>18%:</strong> Most goods and services, electronics, dining</li>
            <li><strong>28%:</strong> Luxury items, cars, aerated drinks, tobacco</li>
          </ul>
          <h3>CGST vs SGST vs IGST</h3>
          <p><strong>CGST (Central GST)</strong> and <strong>SGST (State GST)</strong> are charged equally on intra-state transactions. <strong>IGST (Integrated GST)</strong> is charged on inter-state transactions. The total GST rate remains the same - only the split differs.</p>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-item">
            <div className="faq-question">How to calculate GST from total amount?</div>
            <div className="faq-answer">To reverse-calculate GST, divide the total amount by (1 + GST rate/100). For 18% GST: Base = Total ÷ 1.18. Our &quot;Remove GST&quot; mode does this automatically.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">Is this calculator accurate for GST filing?</div>
            <div className="faq-answer">Yes, this calculator uses the standard GST formula. However, always verify with your CA/accountant for official GST returns and filing.</div>
          </div>
        </div>

        <AdUnit slot="gst-bottom" format="horizontal" />
        <RelatedTools currentSlug="gst-calculator" category="finance" />
      </div>
    </div>
  );
}
