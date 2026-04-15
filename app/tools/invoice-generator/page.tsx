'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

interface InvoiceItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
}

export default function InvoiceGenerator() {
  const [businessName, setBusinessName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Date.now().toString().slice(-6)}`);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [taxRate, setTaxRate] = useState(18);
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: 1, description: '', quantity: 1, rate: 0 },
  ]);
  const printRef = useRef<HTMLDivElement>(null);

  const currencySymbols: Record<string, string> = { INR: '\u20B9', USD: '$', EUR: '\u20AC', GBP: '\u00A3' };
  const sym = currencySymbols[currency] || '\u20B9';

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', quantity: 1, rate: 0 }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) setItems(items.filter(i => i.id !== id));
  };

  const updateItem = (id: number, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const taxAmount = subtotal * taxRate / 100;
  const total = subtotal + taxAmount;

  const formatNum = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const handlePrint = () => {
    const printContent = printRef.current;
    if (!printContent) return;
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html><head><title>Invoice ${invoiceNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1a1a2e; padding: 40px; line-height: 1.5; }
        .invoice-header { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .invoice-header h1 { font-size: 2rem; color: #5e5ce6; text-transform: uppercase; letter-spacing: 2px; }
        .invoice-meta { text-align: right; }
        .invoice-meta p { font-size: 0.9rem; color: #555; margin-bottom: 4px; }
        .invoice-meta strong { color: #1a1a2e; }
        .parties { display: flex; justify-content: space-between; margin-bottom: 32px; gap: 40px; }
        .party { flex: 1; }
        .party h3 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 8px; }
        .party p { font-size: 0.9rem; margin-bottom: 2px; }
        .party .name { font-weight: 700; font-size: 1rem; color: #1a1a2e; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
        th { background: #5e5ce6; color: white; text-align: left; padding: 10px 12px; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; }
        th:last-child { text-align: right; }
        td { padding: 10px 12px; border-bottom: 1px solid #eee; font-size: 0.9rem; }
        td:last-child { text-align: right; font-weight: 500; }
        .totals { display: flex; justify-content: flex-end; }
        .totals-table { width: 280px; }
        .totals-table .row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 0.9rem; }
        .totals-table .row.total { border-top: 2px solid #1a1a2e; font-weight: 700; font-size: 1.1rem; padding-top: 10px; margin-top: 4px; }
        .notes { margin-top: 40px; padding-top: 16px; border-top: 1px solid #ddd; font-size: 0.85rem; color: #666; }
        .notes h4 { color: #888; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
        .footer { margin-top: 60px; text-align: center; font-size: 0.75rem; color: #aaa; }
      </style></head><body>
      <div class="invoice-header">
        <h1>Invoice</h1>
        <div class="invoice-meta">
          <p><strong>${invoiceNumber}</strong></p>
          <p>Date: ${invoiceDate}</p>
          ${dueDate ? `<p>Due: ${dueDate}</p>` : ''}
        </div>
      </div>
      <div class="parties">
        <div class="party">
          <h3>From</h3>
          <p class="name">${businessName || 'Your Business'}</p>
          ${businessEmail ? `<p>${businessEmail}</p>` : ''}
          ${businessAddress ? `<p>${businessAddress}</p>` : ''}
        </div>
        <div class="party">
          <h3>Bill To</h3>
          <p class="name">${clientName || 'Client Name'}</p>
          ${clientEmail ? `<p>${clientEmail}</p>` : ''}
          ${clientAddress ? `<p>${clientAddress}</p>` : ''}
        </div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          ${items.map((item, i) => `<tr><td>${i + 1}</td><td>${item.description || '-'}</td><td>${item.quantity}</td><td>${sym}${formatNum(item.rate)}</td><td>${sym}${formatNum(item.quantity * item.rate)}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="totals">
        <div class="totals-table">
          <div class="row"><span>Subtotal</span><span>${sym}${formatNum(subtotal)}</span></div>
          <div class="row"><span>Tax (${taxRate}%)</span><span>${sym}${formatNum(taxAmount)}</span></div>
          <div class="row total"><span>Total</span><span>${sym}${formatNum(total)}</span></div>
        </div>
      </div>
      ${notes ? `<div class="notes"><h4>Notes</h4><p>${notes}</p></div>` : ''}
      <div class="footer">Generated with ToolGenie - toolgenie.vercel.app</div>
      </body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Invoice Generator</span>
          </div>
          <h1>Invoice Generator</h1>
          <p className="tool-page-desc">Create professional invoices in seconds. Print or save as PDF. 100% free, no sign-up, all data stays in your browser.</p>
        </div>

        <div className="tool-content" ref={printRef}>
          {/* Invoice Details */}
          <div className="form-grid" style={{ gap: '24px' }}>
            <div>
              <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Your Business</h3>
              <div className="form-group"><label className="form-label">Business Name</label><input className="form-input" value={businessName} onChange={e => setBusinessName(e.target.value)} placeholder="Your Company Name" /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" value={businessEmail} onChange={e => setBusinessEmail(e.target.value)} placeholder="you@company.com" /></div>
              <div className="form-group"><label className="form-label">Address</label><textarea className="form-textarea" value={businessAddress} onChange={e => setBusinessAddress(e.target.value)} placeholder="123 Business St, City" style={{ minHeight: '60px' }} /></div>
            </div>
            <div>
              <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Bill To</h3>
              <div className="form-group"><label className="form-label">Client Name</label><input className="form-input" value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Client or Company" /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" value={clientEmail} onChange={e => setClientEmail(e.target.value)} placeholder="client@email.com" /></div>
              <div className="form-group"><label className="form-label">Address</label><textarea className="form-textarea" value={clientAddress} onChange={e => setClientAddress(e.target.value)} placeholder="456 Client Ave, City" style={{ minHeight: '60px' }} /></div>
            </div>
          </div>

          {/* Invoice Meta */}
          <div className="form-grid" style={{ marginTop: '24px' }}>
            <div className="form-group"><label className="form-label">Invoice Number</label><input className="form-input" value={invoiceNumber} onChange={e => setInvoiceNumber(e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Invoice Date</label><input type="date" className="form-input" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Due Date</label><input type="date" className="form-input" value={dueDate} onChange={e => setDueDate(e.target.value)} /></div>
            <div className="form-group">
              <label className="form-label">Currency</label>
              <select className="form-input form-select" value={currency} onChange={e => setCurrency(e.target.value)}>
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          {/* Line Items */}
          <div style={{ marginTop: '32px' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Line Items</h3>
            {items.map((item, idx) => (
              <div key={item.id} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'flex-end' }}>
                <div style={{ flex: 3 }}>
                  {idx === 0 && <label className="form-label" style={{ fontSize: '0.75rem' }}>Description</label>}
                  <input className="form-input" value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} placeholder="Service or product" />
                </div>
                <div style={{ flex: 1 }}>
                  {idx === 0 && <label className="form-label" style={{ fontSize: '0.75rem' }}>Qty</label>}
                  <input type="number" className="form-input" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))} min={1} />
                </div>
                <div style={{ flex: 1.5 }}>
                  {idx === 0 && <label className="form-label" style={{ fontSize: '0.75rem' }}>Rate ({sym})</label>}
                  <input type="number" className="form-input" value={item.rate || ''} onChange={e => updateItem(item.id, 'rate', Number(e.target.value))} placeholder="0" />
                </div>
                <div style={{ flex: 1.5, textAlign: 'right', padding: '10px 0', fontWeight: 600, color: 'var(--accent-finance)' }}>
                  {sym}{formatNum(item.quantity * item.rate)}
                </div>
                <button className="btn btn-secondary" onClick={() => removeItem(item.id)} style={{ padding: '8px 12px', fontSize: '0.8rem' }} disabled={items.length <= 1}>
                  <i className="fi fi-rr-trash" />
                </button>
              </div>
            ))}
            <button className="btn btn-secondary" onClick={addItem} style={{ marginTop: '8px' }}>+ Add Item</button>
          </div>

          {/* Tax & Totals */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
            <div style={{ width: '300px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span><span>{sym}{formatNum(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                  <span>Tax</span>
                  <input type="number" className="form-input" value={taxRate} onChange={e => setTaxRate(Number(e.target.value))} style={{ width: '60px', padding: '4px 8px', fontSize: '0.85rem' }} />
                  <span>%</span>
                </div>
                <span style={{ color: 'var(--text-secondary)' }}>{sym}{formatNum(taxAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '2px solid var(--text-primary)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--accent-finance)' }}>
                <span>Total</span><span>{sym}{formatNum(total)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="form-group" style={{ marginTop: '24px' }}>
            <label className="form-label">Notes / Payment Terms</label>
            <textarea className="form-textarea" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Payment due within 30 days. Bank details: ..." style={{ minHeight: '80px' }} />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button className="btn btn-primary" onClick={handlePrint} style={{ flex: 1 }}>Print / Save as PDF</button>
          </div>
        </div>

        <div className="info-section">
          <h2>Free Invoice Generator</h2>
          <p>Create professional, print-ready invoices instantly. No account needed, no data uploaded. Everything runs in your browser. Use the Print / Save as PDF button to generate a clean, professional PDF invoice using your browser&apos;s built-in print-to-PDF feature.</p>
          <h3>Features</h3>
          <ul>
            <li><strong>Multi-currency:</strong> INR, USD, EUR, GBP supported</li>
            <li><strong>Customizable tax rate:</strong> GST, VAT, or any tax percentage</li>
            <li><strong>Unlimited line items:</strong> Add as many products or services as you need</li>
            <li><strong>Clean PDF output:</strong> Professional print layout with your branding</li>
            <li><strong>100% private:</strong> No data is ever sent to any server</li>
          </ul>
        </div>

        <RelatedTools currentSlug="invoice-generator" category="finance" />
      </div>
    </div>
  );
}
