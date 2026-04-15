'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import QRCode from 'qrcode';

export default function QRCodeGenerator() {
  const [text, setText] = useState('https://toolgenie.vercel.app');
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [errorLevel, setErrorLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    if (!text.trim() || !canvasRef.current) return;
    try {
      await QRCode.toCanvas(canvasRef.current, text, {
        width: size,
        margin: 2,
        color: { dark: fgColor, light: bgColor },
        errorCorrectionLevel: errorLevel,
      });
      setGenerated(true);
    } catch {
      setGenerated(false);
    }
  };

  useEffect(() => {
    generate();
  }, [text, size, fgColor, bgColor, errorLevel]);

  const download = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `qrcode-toolgenie.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>QR Code Generator</span>
          </div>
          <h1>QR Code Generator</h1>
          <p className="tool-page-desc">Generate customizable QR codes for any URL, text, or data. Download as PNG instantly.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Content (URL or Text)</label>
                <textarea className="form-textarea" value={text} onChange={e => setText(e.target.value)}
                  placeholder="Enter URL, text, or any data..." style={{ minHeight: '100px' }} id="qr-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Size: {size}px</label>
                <input type="range" className="range-slider" min={128} max={512} step={32} value={size} onChange={e => setSize(Number(e.target.value))} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Foreground Color</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input type="color" value={fgColor} onChange={e => setFgColor(e.target.value)} style={{ width: '44px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }} />
                    <input type="text" className="form-input" value={fgColor} onChange={e => setFgColor(e.target.value)} style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Background Color</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} style={{ width: '44px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }} />
                    <input type="text" className="form-input" value={bgColor} onChange={e => setBgColor(e.target.value)} style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }} />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Error Correction</label>
                <select className="form-select" value={errorLevel} onChange={e => setErrorLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')} id="qr-error-level">
                  <option value="L">Low (7%)</option>
                  <option value="M">Medium (15%)</option>
                  <option value="Q">Quartile (25%)</option>
                  <option value="H">High (30%)</option>
                </select>
              </div>
              <button className="btn btn-success" onClick={download} disabled={!generated} style={{ width: '100%', marginTop: '8px' }} id="qr-download-btn">
                Download QR Code (PNG)
              </button>
            </div>

            <div>
              <div className="qr-output">
                <div className="result-label">Preview</div>
                <div className="qr-canvas-wrapper">
                  <canvas ref={canvasRef} id="qr-canvas" />
                </div>
                {generated && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    {size}×{size}px · Error correction: {errorLevel}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>About QR Code Generator</h2>
          <p>QR (Quick Response) codes are two-dimensional barcodes that can store URLs, text, Wi-Fi credentials, contact information, and more. They can be scanned by any smartphone camera.</p>
          <h3>Error Correction Levels</h3>
          <ul>
            <li><strong>Low (L):</strong> 7% of data can be restored - smallest QR code</li>
            <li><strong>Medium (M):</strong> 15% - good balance of size and reliability</li>
            <li><strong>Quartile (Q):</strong> 25% - more reliable scanning</li>
            <li><strong>High (H):</strong> 30% - best for printed QR codes or when partially obscured</li>
          </ul>
        </div>
        <RelatedTools currentSlug="qr-code-generator" category="developer" />
      </div>
    </div>
  );
}
