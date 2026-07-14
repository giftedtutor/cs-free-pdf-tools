import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Page Not Found',
  description: `The page you requested was not found on ${site.name}. Browse free online PDF tools to merge, split, compress, and convert PDFs.`,
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-[var(--primary)]">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-[var(--text-secondary)]">
        That URL doesn&apos;t exist. Try one of our free PDF tools instead.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go home
        </Link>
        <Link
          href="/tools"
          className="inline-flex rounded-lg border border-[var(--border)] bg-white px-5 py-2.5 text-sm font-semibold"
        >
          All PDF tools
        </Link>
      </div>
    </main>
  );
}
