import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { ALL_TOOLS } from '@/lib/tools';

const LAST_MODIFIED = new Date();

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {
    url: absoluteUrl('/'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 1,
  },
  {
    url: absoluteUrl('/tools'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.95,
  },
  {
    url: absoluteUrl('/scanner'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    url: absoluteUrl('/about'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.5,
  },
  {
    url: absoluteUrl('/privacy'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    url: absoluteUrl('/terms'),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

const TOOL_PRIORITY: Partial<Record<string, number>> = {
  merge: 0.98,
  split: 0.98,
  compress: 0.98,
  pdfToWord: 0.92,
  pdfToJpg: 0.9,
  jpgToPdf: 0.9,
  wordToPdf: 0.9,
  protect: 0.85,
  signPdf: 0.85,
  editPdf: 0.88,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.filter(tool => tool.id !== 'scanToPdf').map(
    tool => ({
      url: absoluteUrl(tool.href),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: TOOL_PRIORITY[tool.id] ?? 0.8,
    }),
  );

  return [...STATIC_ROUTES, ...toolRoutes];
}
