'use client';

import { useState } from 'react';
import { useToast } from './Toast';

interface ShareResultProps {
  title: string;
  text: string;
  url?: string;
}

/**
 * ShareResult — Uses Web Share API on mobile, clipboard on desktop.
 * Each share = free user acquisition (WhatsApp, Twitter, etc.)
 */
export default function ShareResult({ title, text, url }: ShareResultProps) {
  const { showToast } = useToast();
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);

    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

    // Try native share first (mobile)
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${title} | ToolGenie`,
          text,
          url: shareUrl,
        });
        setSharing(false);
        return;
      } catch {
        // User cancelled or not supported — fall through to copy
      }
    }

    // Desktop fallback: copy formatted text
    try {
      const shareText = `${text}\n\nCalculated with ToolGenie\n${shareUrl}`;
      await navigator.clipboard.writeText(shareText);
      showToast('Result copied! Paste in WhatsApp or anywhere.', 'success');
    } catch {
      showToast('Could not share. Try copying manually.', 'error');
    }
    setSharing(false);
  };

  return (
    <button
      className="share-btn"
      onClick={handleShare}
      disabled={sharing}
      aria-label="Share result"
      type="button"
    >
      <i className="fi fi-rr-share" style={{ fontSize: '0.85rem' }} />
      {sharing ? 'Sharing...' : 'Share Result'}
    </button>
  );
}
