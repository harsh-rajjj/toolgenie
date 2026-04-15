'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

export default function AgeCalculator() {
  const [dob, setDob] = useState('2000-01-01');
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);

  const result = useMemo(() => {
    if (!dob || !toDate) return null;
    const birth = new Date(dob);
    const to = new Date(toDate);
    if (birth >= to) return null;

    let years = to.getFullYear() - birth.getFullYear();
    let months = to.getMonth() - birth.getMonth();
    let days = to.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prev = new Date(to.getFullYear(), to.getMonth(), 0);
      days += prev.getDate();
    }
    if (months < 0) { years--; months += 12; }

    const totalDays = Math.floor((to.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    const nextBirthday = new Date(to.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday <= to) nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    const daysToNext = Math.ceil((nextBirthday.getTime() - to.getTime()) / (1000 * 60 * 60 * 24));

    const dayOfWeek = birth.toLocaleDateString('en-US', { weekday: 'long' });
    const zodiacSigns = [
      { sign: 'Capricorn', emoji: '♑', start: [1,1], end: [1,19] },
      { sign: 'Aquarius', emoji: '♒', start: [1,20], end: [2,18] },
      { sign: 'Pisces', emoji: '♓', start: [2,19], end: [3,20] },
      { sign: 'Aries', emoji: '♈', start: [3,21], end: [4,19] },
      { sign: 'Taurus', emoji: '♉', start: [4,20], end: [5,20] },
      { sign: 'Gemini', emoji: '♊', start: [5,21], end: [6,20] },
      { sign: 'Cancer', emoji: '♋', start: [6,21], end: [7,22] },
      { sign: 'Leo', emoji: '♌', start: [7,23], end: [8,22] },
      { sign: 'Virgo', emoji: '♍', start: [8,23], end: [9,22] },
      { sign: 'Libra', emoji: '♎', start: [9,23], end: [10,22] },
      { sign: 'Scorpio', emoji: '♏', start: [10,23], end: [11,21] },
      { sign: 'Sagittarius', emoji: '♐', start: [11,22], end: [12,21] },
      { sign: 'Capricorn', emoji: '♑', start: [12,22], end: [12,31] },
    ];
    const m = birth.getMonth() + 1;
    const d = birth.getDate();
    const zodiac = zodiacSigns.find(z =>
      (m > z.start[0] || (m === z.start[0] && d >= z.start[1])) &&
      (m < z.end[0] || (m === z.end[0] && d <= z.end[1]))
    );

    return { years, months, days, totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, daysToNext, dayOfWeek, zodiac };
  }, [dob, toDate]);

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Age Calculator</span>
          </div>
          <h1>Age Calculator</h1>
          <p className="tool-page-desc">Calculate your exact age in years, months, days, hours, and minutes. See your zodiac sign and days until next birthday.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" className="form-input" value={dob} onChange={e => setDob(e.target.value)} id="age-dob" />
              </div>
              <div className="form-group">
                <label className="form-label">Calculate Age As Of</label>
                <input type="date" className="form-input" value={toDate} onChange={e => setToDate(e.target.value)} id="age-to" />
              </div>
              <button className="btn btn-secondary" onClick={() => setToDate(new Date().toISOString().split('T')[0])} style={{ width: '100%' }}><i className="fi fi-rr-calendar" style={{ marginRight: '4px' }} /> Set to Today</button>
            </div>

            <div>
              {result && (
                <>
                  <div className="result-card" style={{ textAlign: 'center', padding: '28px', marginBottom: '20px' }}>
                    <div className="result-label">Your Age</div>
                    <div className="result-value finance" style={{ fontSize: '2.2rem' }}>
                      {result.years} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>years</span>{' '}
                      {result.months} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>months</span>{' '}
                      {result.days} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>days</span>
                    </div>
                  </div>

                  <div className="result-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
                    <div className="result-card"><div className="result-value" style={{ color: 'var(--accent-dev)' }}>{result.totalMonths.toLocaleString()}</div><div className="result-label">Months</div></div>
                    <div className="result-card"><div className="result-value" style={{ color: 'var(--accent-text)' }}>{result.totalWeeks.toLocaleString()}</div><div className="result-label">Weeks</div></div>
                    <div className="result-card"><div className="result-value" style={{ color: '#f59e0b' }}>{result.totalDays.toLocaleString()}</div><div className="result-label">Days</div></div>
                    <div className="result-card"><div className="result-value" style={{ color: 'var(--accent-image)' }}>{result.totalHours.toLocaleString()}</div><div className="result-label">Hours</div></div>
                    <div className="result-card"><div className="result-value" style={{ color: 'var(--accent-seo)' }}>{result.totalMinutes.toLocaleString()}</div><div className="result-label">Minutes</div></div>
                    <div className="result-card"><div className="result-value" style={{ color: 'var(--accent-finance)' }}>{result.daysToNext}</div><div className="result-label">Days to Birthday</div></div>
                  </div>

                  <div className="result-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '16px' }}>
                    <div className="result-card"><div className="result-label">Born on</div><div className="result-value" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{result.dayOfWeek}</div></div>
                    <div className="result-card"><div className="result-label">Zodiac Sign</div><div className="result-value" style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{result.zodiac ? `${result.zodiac.emoji} ${result.zodiac.sign}` : 'N/A'}</div></div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>How Is Age Calculated?</h2>
          <p>Our age calculator computes the exact difference between your date of birth and the selected date. It accounts for varying month lengths and leap years to give you a precise result down to the day.</p>
          <h3>Fun Facts About Your Age</h3>
          <ul>
            <li>Your heart has beaten approximately <strong>{result ? (result.totalMinutes * 72).toLocaleString() : '-'}</strong> times since birth</li>
            <li>You&apos;ve taken roughly <strong>{result ? (result.totalDays * 23000).toLocaleString() : '-'}</strong> breaths</li>
            <li>You&apos;ve slept for about <strong>{result ? Math.floor(result.totalDays * 8 / 24).toLocaleString() : '-'}</strong> days of your life</li>
          </ul>
        </div>

        <RelatedTools currentSlug="age-calculator" category="finance" />
      </div>
    </div>
  );
}
