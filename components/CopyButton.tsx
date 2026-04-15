'use client';

import { useToast } from './Toast';

export default function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const { copyToClipboard } = useToast();

  return (
    <button
      className="copy-btn"
      onClick={() => copyToClipboard(text)}
      type="button"
    >
      <i className="fi fi-rr-copy" style={{ fontSize: '0.85em' }} /> {label}
    </button>
  );
}
