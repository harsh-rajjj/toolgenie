'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';
import CopyButton from '@/components/CopyButton';

function generatePassword(length: number, upper: boolean, lower: boolean, numbers: boolean, symbols: boolean): string {
  let chars = '';
  if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (numbers) chars += '0123456789';
  if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  for (let i = 0; i < length; i++) {
    result += chars[array[i] % chars.length];
  }
  return result;
}

function getStrength(password: string): { level: number; label: string; key: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 2) return { level: 1, label: 'Weak', key: 'weak' };
  if (score <= 4) return { level: 2, label: 'Fair', key: 'fair' };
  if (score <= 5) return { level: 3, label: 'Good', key: 'good' };
  return { level: 4, label: 'Strong', key: 'strong' };
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [count, setCount] = useState(5);

  const generate = useCallback(() => {
    const pws: string[] = [];
    for (let i = 0; i < count; i++) {
      pws.push(generatePassword(length, upper, lower, numbers, symbols));
    }
    setPasswords(pws);
  }, [length, upper, lower, numbers, symbols, count]);

  const mainPassword = passwords[0] || '';
  const strength = mainPassword ? getStrength(mainPassword) : null;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Password Generator</span>
          </div>
          <h1>Password Generator</h1>
          <p className="tool-page-desc">Generate strong, random, and secure passwords instantly. Fully customizable with strength indicator.</p>
        </div>

        <div className="tool-content">
          <div className="tool-content-split">
            <div>
              <div className="form-group">
                <label className="form-label">Password Length: {length}</label>
                <input type="range" className="range-slider" min={4} max={128} value={length} onChange={e => setLength(Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Character Types</label>
                <div className="checkbox-group">
                  <label className="checkbox-label"><input type="checkbox" checked={upper} onChange={e => setUpper(e.target.checked)} /> Uppercase (A-Z)</label>
                  <label className="checkbox-label"><input type="checkbox" checked={lower} onChange={e => setLower(e.target.checked)} /> Lowercase (a-z)</label>
                  <label className="checkbox-label"><input type="checkbox" checked={numbers} onChange={e => setNumbers(e.target.checked)} /> Numbers (0-9)</label>
                  <label className="checkbox-label"><input type="checkbox" checked={symbols} onChange={e => setSymbols(e.target.checked)} /> Symbols (!@#...)</label>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Generate Count</label>
                <select className="form-select" value={count} onChange={e => setCount(Number(e.target.value))}>
                  <option value={1}>1 password</option>
                  <option value={3}>3 passwords</option>
                  <option value={5}>5 passwords</option>
                  <option value={10}>10 passwords</option>
                </select>
              </div>
              <button className="btn btn-primary" onClick={generate} style={{ width: '100%' }} id="generate-password-btn">
                Generate {count > 1 ? 'Passwords' : 'Password'}
              </button>
            </div>

            <div>
              {passwords.length > 0 ? (
                <>
                  {/* Main Password */}
                  <div className="result-area" style={{ marginBottom: '16px', padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="result-label">Primary Password</span>
                      <CopyButton text={mainPassword} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', wordBreak: 'break-all', color: 'var(--accent-finance)', letterSpacing: '0.05em' }}>
                      {mainPassword}
                    </div>
                    {strength && (
                      <>
                        <div className="strength-meter">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`strength-bar ${i <= strength.level ? `active ${strength.key}` : ''}`} />
                          ))}
                        </div>
                        <div className={`strength-text ${strength.key}`}>{strength.label}</div>
                      </>
                    )}
                  </div>

                  {/* Additional passwords */}
                  {passwords.length > 1 && (
                    <div>
                      <div className="result-label" style={{ marginBottom: '8px' }}>More Passwords</div>
                      {passwords.slice(1).map((pw, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', padding: '10px 14px', background: 'var(--bg-glass)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', flex: 1, wordBreak: 'break-all', color: 'var(--text-secondary)' }}>{pw}</span>
                          <CopyButton text={pw} label="" />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="result-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
                  <p style={{ color: 'var(--text-muted)' }}>Click &quot;Generate&quot; to create secure passwords</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>Why Use a Password Generator?</h2>
          <p>Using a random password generator is one of the most effective ways to protect your online accounts. Our generator uses the <code>crypto.getRandomValues()</code> API, which provides cryptographically strong random values - the same level of randomness used by security professionals.</p>
          <h3>Password Security Tips</h3>
          <ul>
            <li>Use a unique password for every account</li>
            <li>Aim for at least 12-16 characters</li>
            <li>Include a mix of uppercase, lowercase, numbers, and symbols</li>
            <li>Never reuse passwords across sites</li>
            <li>Consider using a password manager to store your passwords securely</li>
          </ul>
        </div>
        <RelatedTools currentSlug="password-generator" category="developer" />
      </div>
    </div>
  );
}
