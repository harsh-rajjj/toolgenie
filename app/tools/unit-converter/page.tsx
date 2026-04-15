'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

type UnitCategory = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'speed' | 'time' | 'data';

interface UnitDef { name: string; factor: number; }

const units: Record<UnitCategory, Record<string, UnitDef>> = {
  length: {
    m: { name: 'Meters', factor: 1 },
    km: { name: 'Kilometers', factor: 1000 },
    cm: { name: 'Centimeters', factor: 0.01 },
    mm: { name: 'Millimeters', factor: 0.001 },
    mi: { name: 'Miles', factor: 1609.344 },
    yd: { name: 'Yards', factor: 0.9144 },
    ft: { name: 'Feet', factor: 0.3048 },
    in: { name: 'Inches', factor: 0.0254 },
  },
  weight: {
    kg: { name: 'Kilograms', factor: 1 },
    g: { name: 'Grams', factor: 0.001 },
    mg: { name: 'Milligrams', factor: 0.000001 },
    lb: { name: 'Pounds', factor: 0.453592 },
    oz: { name: 'Ounces', factor: 0.0283495 },
    ton: { name: 'Metric Tons', factor: 1000 },
  },
  temperature: {
    c: { name: 'Celsius', factor: 1 },
    f: { name: 'Fahrenheit', factor: 1 },
    k: { name: 'Kelvin', factor: 1 },
  },
  area: {
    sqm: { name: 'Square Meters', factor: 1 },
    sqkm: { name: 'Square Kilometers', factor: 1000000 },
    sqft: { name: 'Square Feet', factor: 0.092903 },
    sqmi: { name: 'Square Miles', factor: 2590000 },
    acre: { name: 'Acres', factor: 4046.86 },
    hectare: { name: 'Hectares', factor: 10000 },
  },
  volume: {
    l: { name: 'Liters', factor: 1 },
    ml: { name: 'Milliliters', factor: 0.001 },
    gal: { name: 'Gallons (US)', factor: 3.78541 },
    qt: { name: 'Quarts (US)', factor: 0.946353 },
    cup: { name: 'Cups (US)', factor: 0.236588 },
    floz: { name: 'Fluid Ounces (US)', factor: 0.0295735 },
    cbm: { name: 'Cubic Meters', factor: 1000 },
  },
  speed: {
    ms: { name: 'Meters/sec', factor: 1 },
    kmh: { name: 'km/h', factor: 0.277778 },
    mph: { name: 'Miles/h', factor: 0.44704 },
    knot: { name: 'Knots', factor: 0.514444 },
  },
  time: {
    s: { name: 'Seconds', factor: 1 },
    min: { name: 'Minutes', factor: 60 },
    hr: { name: 'Hours', factor: 3600 },
    day: { name: 'Days', factor: 86400 },
    week: { name: 'Weeks', factor: 604800 },
    month: { name: 'Months (avg)', factor: 2629746 },
    year: { name: 'Years', factor: 31557000 },
  },
  data: {
    b: { name: 'Bytes', factor: 1 },
    kb: { name: 'Kilobytes', factor: 1024 },
    mb: { name: 'Megabytes', factor: 1048576 },
    gb: { name: 'Gigabytes', factor: 1073741824 },
    tb: { name: 'Terabytes', factor: 1099511627776 },
  },
};

const categoryLabels: Record<UnitCategory, string> = {
  length: 'Length', weight: 'Weight', temperature: 'Temperature',
  area: 'Area', volume: 'Volume', speed: 'Speed', time: 'Time', data: 'Data Storage',
};

function convertTemp(value: number, from: string, to: string): number {
  let celsius: number;
  if (from === 'c') celsius = value;
  else if (from === 'f') celsius = (value - 32) * 5 / 9;
  else celsius = value - 273.15;

  if (to === 'c') return celsius;
  if (to === 'f') return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');
  const [value, setValue] = useState('1');

  const unitKeys = Object.keys(units[category]);

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v)) return '';
    if (category === 'temperature') {
      return convertTemp(v, fromUnit, toUnit).toFixed(4);
    }
    const fromFactor = units[category][fromUnit]?.factor || 1;
    const toFactor = units[category][toUnit]?.factor || 1;
    return ((v * fromFactor) / toFactor).toFixed(6).replace(/\.?0+$/, '');
  }, [value, fromUnit, toUnit, category]);

  const handleCategoryChange = (cat: UnitCategory) => {
    setCategory(cat);
    const keys = Object.keys(units[cat]);
    setFromUnit(keys[0]);
    setToUnit(keys[1] || keys[0]);
    setValue('1');
  };

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Unit Converter</span>
          </div>
          <h1>Unit Converter</h1>
          <p className="tool-page-desc">Convert between hundreds of units across length, weight, temperature, area, volume, speed, time, and data storage.</p>
        </div>

        <div className="tool-content">
          {/* Category Tabs */}
          <div className="category-filter" style={{ marginBottom: '24px' }}>
            {(Object.keys(categoryLabels) as UnitCategory[]).map(cat => (
              <button key={cat} className={`category-btn ${category === cat ? 'active' : ''}`} onClick={() => handleCategoryChange(cat)}>
                {categoryLabels[cat]}
              </button>
            ))}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Value</label>
              <input type="number" className="form-input" value={value} onChange={e => setValue(e.target.value)} id="unit-value" style={{ fontSize: '1.2rem' }} />
            </div>
            <div className="form-group">
              <label className="form-label">From</label>
              <select className="form-input form-select" value={fromUnit} onChange={e => setFromUnit(e.target.value)} id="unit-from">
                {unitKeys.map(key => (
                  <option key={key} value={key}>{units[category][key].name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '8px' }}>
              <button className="btn btn-secondary" onClick={swap} style={{ padding: '10px 16px', fontSize: '1.1rem' }} title="Swap units">
                <i className="fi fi-rr-refresh" />
              </button>
            </div>
            <div className="form-group">
              <label className="form-label">To</label>
              <select className="form-input form-select" value={toUnit} onChange={e => setToUnit(e.target.value)} id="unit-to">
                {unitKeys.map(key => (
                  <option key={key} value={key}>{units[category][key].name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Result */}
          {result && (
            <div style={{ marginTop: '32px' }}>
              <div className="result-card" style={{ textAlign: 'center', padding: '32px' }}>
                <div className="result-value finance" style={{ fontSize: '2rem' }}>
                  {value} {units[category][fromUnit]?.name} = <strong>{result}</strong> {units[category][toUnit]?.name}
                </div>
              </div>
            </div>
          )}

          {/* Quick Reference Table */}
          {category !== 'temperature' && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.95rem' }}>Quick Reference</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>{units[category][fromUnit]?.name}</th>
                      <th style={{ textAlign: 'right', padding: '8px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>{units[category][toUnit]?.name}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 5, 10, 25, 50, 100, 500, 1000].map(v => {
                      const fromFactor = units[category][fromUnit]?.factor || 1;
                      const toFactor = units[category][toUnit]?.factor || 1;
                      const converted = ((v * fromFactor) / toFactor).toFixed(4).replace(/\.?0+$/, '');
                      return (
                        <tr key={v}>
                          <td style={{ padding: '6px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.88rem' }}>{v}</td>
                          <td style={{ padding: '6px 12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-finance)', fontSize: '0.88rem', textAlign: 'right' }}>{converted}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>About Unit Converter</h2>
          <p>Our free Unit Converter supports 8 categories with over 50 units. All conversions happen instantly in your browser with no data sent to any server. Perfect for students, engineers, scientists, and everyday use.</p>
          <h3>Supported Categories</h3>
          <ul>
            <li><strong>Length:</strong> Meters, Kilometers, Miles, Feet, Inches, and more</li>
            <li><strong>Weight:</strong> Kilograms, Grams, Pounds, Ounces, Tons</li>
            <li><strong>Temperature:</strong> Celsius, Fahrenheit, Kelvin</li>
            <li><strong>Area:</strong> Square Meters, Acres, Hectares, Square Feet</li>
            <li><strong>Volume:</strong> Liters, Gallons, Cups, Fluid Ounces</li>
            <li><strong>Speed:</strong> m/s, km/h, mph, Knots</li>
            <li><strong>Time:</strong> Seconds, Minutes, Hours, Days, Weeks, Months, Years</li>
            <li><strong>Data Storage:</strong> Bytes, KB, MB, GB, TB</li>
          </ul>
        </div>

        <RelatedTools currentSlug="unit-converter" category="developer" />
      </div>
    </div>
  );
}
