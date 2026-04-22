import { getToolBySlug } from '@/lib/tools-data';
import {
  webApplicationSchema,
  breadcrumbSchema,
} from '@/lib/schema-helpers';

interface ToolSchemaProps {
  slug: string;
}

/**
 * Server component that emits exactly two JSON-LD blocks for a tool page:
 *   1. WebApplication (with category-correct `applicationCategory`)
 *   2. BreadcrumbList (Home → Tools → {tool})
 *
 * Replaces the legacy pattern of three inline JSON-LD scripts per layout,
 * one of which was a duplicate WebApplication with the wrong category —
 * a schema-conflict bug that Google's parsers handled unpredictably.
 *
 * If the slug is missing from `lib/tools-data.ts`, we throw during server
 * render. That surfaces typos loudly at build time instead of silently
 * shipping a page with no structured data.
 */
export default function ToolSchema({ slug }: ToolSchemaProps) {
  const tool = getToolBySlug(slug);
  if (!tool) {
    throw new Error(
      `<ToolSchema slug="${slug}" />: no tool with that slug in lib/tools-data.ts. ` +
        `Check the folder name matches the tool's slug field exactly.`
    );
  }

  const webApp = webApplicationSchema({
    name: tool.name,
    slug: tool.slug,
    description: tool.description,
    category: tool.category,
  });

  const breadcrumb = breadcrumbSchema({
    name: tool.name,
    slug: tool.slug,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
