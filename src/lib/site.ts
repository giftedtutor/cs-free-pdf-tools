export const site = {
  name: 'CS PDF Editor',
  shortName: 'CS PDF Editor',
  tagline: 'Free online PDF tools — private, fast, no sign-up',
  description:
    'Free online PDF tools to merge, split, compress, convert, edit, protect, and scan PDFs. Everything runs locally in your browser — your files never leave your device. No signup required.',
  supportEmail: 'thecodesplitters@gmail.com',
  locale: 'en_US',
  twitterHandle: '@cspdfeditor',
} as const;

/** Core keyword set for the homepage and brand pages. */
export const defaultKeywords = [
  'pdf tools',
  'online pdf tools',
  'free pdf tools',
  'free online pdf tools',
  'pdf editor online free',
  'merge pdf',
  'merge pdf online free',
  'split pdf',
  'split pdf online free',
  'compress pdf',
  'compress pdf online free',
  'pdf converter',
  'pdf to word',
  'pdf to jpg',
  'jpg to pdf',
  'edit pdf online',
  'protect pdf',
  'sign pdf online',
  'scan to pdf',
  'pdf merger',
  'pdf splitter',
  'pdf compressor',
  'private pdf tools',
  'browser pdf tools',
  'cs pdf editor',
] as const;

/** Smaller shared set merged into tool pages (avoids stuffing every meta tag). */
export const coreToolKeywords = [
  'free pdf tools',
  'online pdf tools',
  'pdf editor free',
  'browser pdf tools',
  'private pdf tools',
  'cs pdf editor',
] as const;

/** Public site URL — set NEXT_PUBLIC_SITE_URL in production (e.g. https://cspdfeditor.app). */
export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url) return url.replace(/\/$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'https://cspdfeditor.app';
}

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
