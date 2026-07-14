import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description: `Terms and conditions for using ${site.name} — free browser-based PDF tools with local processing and no cloud accounts.`,
  path: '/terms',
  keywords: ['cs pdf editor terms', 'terms of service pdf tools'],
  ogType: 'article',
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ])}
      />
      <h1 className="text-4xl font-bold tracking-tight">Terms & Conditions</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Last updated: June 19, 2026</p>

      <div className="prose-section mt-10 space-y-8 text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Agreement</h2>
          <p className="mt-3">
            By installing or using {site.name}, you agree to these Terms & Conditions. {site.name} is
            a local PDF utility application that helps you merge, split, compress, convert, edit,
            protect, scan, and manage PDF documents on your device.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Local processing</h2>
          <p className="mt-3">
            All PDF operations run on your device. Your files are not uploaded to our servers
            because we do not operate cloud storage or user accounts in this app. You are
            responsible for the documents you import, create, edit, share, or delete using the app.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Acceptable use</h2>
          <p className="mt-3">You agree not to use the app to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Process documents you do not have the legal right to use</li>
            <li>Bypass copyright, DRM, or password protection without authorization</li>
            <li>Reverse engineer, resell, or misrepresent the app as your own product</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Disclaimer</h2>
          <p className="mt-3">
            The app is provided &ldquo;as is&rdquo; without warranties of any kind. We do not
            guarantee that every PDF will open, convert perfectly, or meet a specific file-size
            target. Always keep backups of important documents.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Contact</h2>
          <p className="mt-3">
            Questions:{' '}
            <a href={`mailto:${site.supportEmail}`} className="font-medium text-[var(--primary)]">
              {site.supportEmail}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
