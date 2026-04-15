'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import CopyButton from '@/components/CopyButton';
import RelatedTools from '@/components/RelatedTools';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : null;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function rgbToCmyk(r: number, g: number, b: number) {
  if (r === 0 && g === 0 && b === 0) return { c: 0, m: 0, y: 0, k: 100 };
  const c = 1 - r / 255, m = 1 - g / 255, y = 1 - b / 255;
  const k = Math.min(c, m, y);
  return { c: Math.round((c - k) / (1 - k) * 100), m: Math.round((m - k) / (1 - k) * 100), y: Math.round((y - k) / (1 - k) * 100), k: Math.round(k * 100) };
}

export default function ColorPicker() {
  const [hex, setHex] = useState('#667eea');

  const updateFromHex = useCallback((val: string) => {
    if (/^#[0-9a-f]{6}$/i.test(val)) setHex(val);
    else if (/^[0-9a-f]{6}$/i.test(val)) setHex('#' + val);
  }, []);

  const rgb = hexToRgb(hex) || { r: 102, g: 126, b: 234 };
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

  const formats = [
    { label: 'HEX', value: hex.toUpperCase() },
    { label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: 'CMYK', value: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` },
    { label: 'CSS', value: hex.toUpperCase() },
  ];

  const presets = ['#667eea', '#00d4aa', '#f472b6', '#fbbf24', '#ef4444', '#818cf8', '#38bdf8', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#14b8a6', '#f97316', '#6366f1', '#a855f7'];

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Color Picker</span>
          </div>
          <h1>Color Picker & Converter</h1>
          <p className="tool-page-desc">Pick any color and convert between HEX, RGB, HSL, and CMYK formats instantly.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              {/* Color Preview */}
              <div style={{
                width: '100%', height: '180px', borderRadius: 'var(--radius-xl)',
                background: hex, border: '1px solid var(--border-medium)',
                marginBottom: '20px', boxShadow: `0 8px 32px ${hex}33`,
                transition: 'all 0.3s ease',
              }} />

              <div className="form-group">
                <label className="form-label">Pick or enter a color</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="color" value={hex} onChange={e => setHex(e.target.value)}
                    style={{ width: '60px', height: '48px', border: '1px solid var(--border-medium)', borderRadius: '8px', cursor: 'pointer', padding: '2px' }} />
                  <input type="text" className="form-input" value={hex} onChange={e => updateFromHex(e.target.value)}
                    placeholder="#667eea" id="color-hex-input" style={{ textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }} />
                </div>
              </div>

              {/* Preset Colors */}
              <div className="form-group">
                <label className="form-label">Quick Picks</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {presets.map(c => (
                    <button key={c} onClick={() => setHex(c)} style={{
                      width: '32px', height: '32px', borderRadius: '8px', background: c,
                      border: hex === c ? '2px solid #fff' : '1px solid var(--border-subtle)',
                      cursor: 'pointer', transition: 'transform 0.15s',
                    }}
                    onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.15)')}
                    onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                    aria-label={`Select color ${c}`} />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="result-label" style={{ marginBottom: '12px' }}>All Color Formats</div>
              {formats.map(f => (
                <div key={f.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 16px', marginBottom: '8px',
                  background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>{f.label}</div>
                    <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', color: 'var(--text-primary)' }}>{f.value}</code>
                  </div>
                  <CopyButton text={f.value} label="" />
                </div>
              ))}

              {/* Contrast Check */}
              <div style={{ marginTop: '16px' }}>
                <div className="result-label" style={{ marginBottom: '8px' }}>Contrast Preview</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div style={{ background: hex, color: '#fff', padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>White Text</div>
                  <div style={{ background: hex, color: '#000', padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>Black Text</div>
                  <div style={{ background: '#fff', color: hex, padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>On White</div>
                  <div style={{ background: '#000', color: hex, padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 600 }}>On Black</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>Color Format Guide</h2>
          <ul>
            <li><strong>HEX:</strong> 6-digit hexadecimal (#RRGGBB) - most common in web development</li>
            <li><strong>RGB:</strong> Red, Green, Blue values (0-255) - used in CSS and design tools</li>
            <li><strong>HSL:</strong> Hue, Saturation, Lightness - intuitive for picking related colors</li>
            <li><strong>CMYK:</strong> Cyan, Magenta, Yellow, Key (Black) - used in print design</li>
          </ul>
        </div>

        <RelatedTools currentSlug="color-picker" category="image" />
      </div>
    </div>
  );
}
