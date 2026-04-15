'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Tracks which tools users visit in localStorage.
 * Used by the homepage to show "Recently Used" tools.
 *
 * Senior insight: This is the single most effective retention mechanism.
 * Users who see their recent tools on the homepage will bookmark the site
 * instead of Googling "json formatter" every time.
 */
const MAX_RECENT = 6;
const STORAGE_KEY = 'tg_recent_tools';

export function useTrackTool(slug: string) {
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const recent: string[] = stored ? JSON.parse(stored) : [];

      // Remove this slug if it already exists, then add to front
      const filtered = recent.filter(s => s !== slug);
      filtered.unshift(slug);

      // Keep only the most recent N
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, MAX_RECENT)));
    } catch {
      // localStorage unavailable (SSR, private browsing)
    }
  }, [slug]);
}

export function getRecentTools(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

/**
 * Auto-tracker component - drop into any tool page to track visits.
 * Usage: <ToolTracker slug="json-formatter" />
 */
export function ToolTracker({ slug }: { slug: string }) {
  const pathname = usePathname();

  useEffect(() => {
    // Only track if we're actually on the tool page
    if (pathname?.includes(slug)) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const recent: string[] = stored ? JSON.parse(stored) : [];
        const filtered = recent.filter(s => s !== slug);
        filtered.unshift(slug);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, MAX_RECENT)));
      } catch {
        // ignore
      }
    }
  }, [pathname, slug]);

  return null;
}
