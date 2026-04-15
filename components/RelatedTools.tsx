'use client';

import Link from 'next/link';
import { tools } from '@/lib/tools-data';
import { useTrackTool } from '@/lib/recent-tools';

interface RelatedToolsProps {
  currentSlug: string;
  category: string;
}

export default function RelatedTools({ currentSlug, category }: RelatedToolsProps) {
  useTrackTool(currentSlug);

  const sameCat = tools.filter(t => t.category === category && t.slug !== currentSlug);
  const otherTools = tools.filter(t => t.category !== category && t.slug !== currentSlug);
  const related = [...sameCat, ...otherTools.slice(0, Math.max(0, 4 - sameCat.length))].slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="related-tools">
      <h2>Related Tools You&apos;ll Love</h2>
      <div className="related-tools-grid">
        {related.map(tool => (
          <Link
            key={tool.id}
            href={`/tools/${tool.slug}`}
            className="tool-card"
            data-category={tool.category}
          >
            <div className="tool-card-icon"><i className={tool.icon} /></div>
            <div className="tool-card-title">{tool.shortName}</div>
            <div className="tool-card-desc" style={{ fontSize: '0.82rem' }}>{tool.description.slice(0, 80)}...</div>
            <span className="tool-card-arrow">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
