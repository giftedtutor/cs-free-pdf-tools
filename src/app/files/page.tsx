import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { FilesView } from '@/components/files/FilesView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Your PDF Files — Local Browser Storage',
  description:
    'Browse, open, and manage PDF files saved locally in your browser. Your documents stay on your device — private and secure.',
  path: '/files',
  keywords: ['pdf files', 'local pdf storage', 'browser pdf manager'],
  noIndex: true,
});

export default function FilesPage() {
  return (
    <>
      <PageHero
        title="Your Files"
        subtitle="Browse, open, and manage PDFs saved in this browser."
        badge="Stored locally"
        compact
      />
      <FilesView />
    </>
  );
}
