'use client';

import { useState } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

export default function BMICalculator() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [result, setResult] = useState<{ bmi: number; category: string; color: string; healthyRange: string; advice: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    let h: number;

    if (unit === 'metric') {
      h = parseFloat(heightCm) / 100;
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      const totalInches = ft * 12 + inches;
      h = totalInches * 0.0254;
    }

    if (!w || !h || w <= 0 || h <= 0) return;

    const bmi = w / (h * h);
    let category = '';
    let color = '';
    let advice = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#64d2ff';
      advice = 'Consider consulting a healthcare professional about a balanced diet to reach a healthy weight.';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = '#30d158';
      advice = 'You are within the healthy weight range. Maintain your current lifestyle with regular exercise and balanced nutrition.';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = '#ff9f0a';
      advice = 'Consider increasing physical activity and making dietary adjustments. Consult a healthcare provider for personalized advice.';
    } else {
      category = 'Obese';
      color = '#ff375f';
      advice = 'We recommend consulting a healthcare professional for a comprehensive health assessment and personalized plan.';
    }

    const healthyMin = (18.5 * h * h).toFixed(1);
    const healthyMax = (24.9 * h * h).toFixed(1);
    const healthyRange = unit === 'metric' ? `${healthyMin} - ${healthyMax} kg` : `${(parseFloat(healthyMin) * 2.205).toFixed(1)} - ${(parseFloat(healthyMax) * 2.205).toFixed(1)} lbs`;

    setResult({ bmi, category, color, healthyRange, advice });
  };

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>BMI Calculator</span>
          </div>
          <h1>BMI Calculator</h1>
          <p className="tool-page-desc">Calculate your Body Mass Index (BMI) and find out if you are in a healthy weight range. Supports metric and imperial units.</p>
        </div>

        <div className="tool-content">
          {/* Unit Toggle */}
          <div className="toggle-group" style={{ marginBottom: '24px' }}>
            <button className={`toggle-option ${unit === 'metric' ? 'active' : ''}`} onClick={() => setUnit('metric')}>Metric (kg/cm)</button>
            <button className={`toggle-option ${unit === 'imperial' ? 'active' : ''}`} onClick={() => setUnit('imperial')}>Imperial (lbs/ft)</button>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Weight ({unit === 'metric' ? 'kg' : 'lbs'})</label>
              <input type="number" className="form-input" value={weight} onChange={e => setWeight(e.target.value)} placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 154'} id="bmi-weight" />
            </div>

            {unit === 'metric' ? (
              <div className="form-group">
                <label className="form-label">Height (cm)</label>
                <input type="number" className="form-input" value={heightCm} onChange={e => setHeightCm(e.target.value)} placeholder="e.g. 175" id="bmi-height" />
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '12px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Height (ft)</label>
                  <input type="number" className="form-input" value={heightFt} onChange={e => setHeightFt(e.target.value)} placeholder="5" id="bmi-height-ft" />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Height (in)</label>
                  <input type="number" className="form-input" value={heightIn} onChange={e => setHeightIn(e.target.value)} placeholder="9" id="bmi-height-in" />
                </div>
              </div>
            )}
          </div>

          <button className="btn btn-primary" onClick={calculate} id="bmi-calculate-btn" style={{ marginTop: '16px' }}>Calculate BMI</button>

          {result && (
            <div style={{ marginTop: '32px' }}>
              <div className="result-grid">
                <div className="result-card">
                  <div className="result-value" style={{ color: result.color, fontSize: '2.5rem' }}>{result.bmi.toFixed(1)}</div>
                  <div className="result-label">Your BMI</div>
                </div>
                <div className="result-card">
                  <div className="result-value" style={{ color: result.color, fontSize: '1.5rem' }}>{result.category}</div>
                  <div className="result-label">Category</div>
                </div>
                <div className="result-card">
                  <div className="result-value" style={{ fontSize: '1.2rem', color: '#30d158' }}>{result.healthyRange}</div>
                  <div className="result-label">Healthy Weight Range</div>
                </div>
              </div>

              {/* BMI Scale Visual */}
              <div style={{ margin: '24px 0', padding: '20px', background: 'var(--glass-thin)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden', marginBottom: '8px' }}>
                  <div style={{ flex: 18.5, background: '#64d2ff' }} />
                  <div style={{ flex: 6.5, background: '#30d158' }} />
                  <div style={{ flex: 5, background: '#ff9f0a' }} />
                  <div style={{ flex: 10, background: '#ff375f' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>Underweight</span>
                  <span>18.5</span>
                  <span>Normal</span>
                  <span>25</span>
                  <span>Overweight</span>
                  <span>30</span>
                  <span>Obese</span>
                </div>
              </div>

              <div style={{ padding: '16px', background: 'var(--glass-thin)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                <strong>Health Insight:</strong> {result.advice}
              </div>
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>What is BMI?</h2>
          <p>Body Mass Index (BMI) is a simple calculation using a person&apos;s height and weight. The formula is BMI = weight (kg) / height (m)&sup2;. It is used as a screening tool to identify whether an adult is in a healthy weight range.</p>

          <h3>BMI Categories (WHO Standard)</h3>
          <ul>
            <li><strong>Below 18.5:</strong> Underweight</li>
            <li><strong>18.5 to 24.9:</strong> Normal weight</li>
            <li><strong>25.0 to 29.9:</strong> Overweight</li>
            <li><strong>30.0 and above:</strong> Obese</li>
          </ul>

          <h3>Limitations of BMI</h3>
          <p>BMI does not directly measure body fat and does not account for age, sex, ethnicity, or muscle mass. Athletes, for example, may have a high BMI due to increased muscle rather than body fat. Always consult a healthcare professional for a comprehensive assessment.</p>

          <h3>Frequently Asked Questions</h3>
          <details>
            <summary>How is BMI calculated?</summary>
            <p>BMI is calculated by dividing your weight in kilograms by your height in meters squared. The formula is: BMI = weight (kg) / [height (m)]&sup2;.</p>
          </details>
          <details>
            <summary>What is a healthy BMI range?</summary>
            <p>A healthy BMI is between 18.5 and 24.9 according to the World Health Organization (WHO) classification.</p>
          </details>
          <details>
            <summary>Is BMI accurate for athletes?</summary>
            <p>BMI may overestimate body fat in athletes and people with muscular builds because it does not distinguish between muscle and fat mass.</p>
          </details>
        </div>

        <RelatedTools currentSlug="bmi-calculator" category="finance" />
      </div>
    </div>
  );
}
