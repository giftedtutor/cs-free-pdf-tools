import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: `Privacy policy for ${site.name}. Learn how we handle your data with local-only storage, no accounts, and full user control.`,
  path: '/privacy',
  keywords: ['cs pdf editor privacy policy', 'privacy first pdf tools'],
  ogType: 'article',
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Last updated: June 19, 2026</p>

      <div className="prose-section mt-10 space-y-8 text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Overview</h2>
          <p className="mt-3">
            {site.name} is designed for privacy-first, on-device PDF work. We do not require an
            account, and we do not sell your personal data. Because there is no login, there is no
            remote profile or cloud backup tied to you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Where your data is stored</h2>
          <p className="mt-3">All data created or saved by the app is stored locally on your device:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Generated PDFs in the app&apos;s private document storage</li>
            <li>Recent, favorite, and opened file lists in local metadata</li>
            <li>PDF thumbnail previews cached on your device</li>
            <li>Temporary imported files in the system cache while a tool runs</li>
            <li>Customer Care drafts saved locally when email is unavailable</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">What we do not collect</h2>
          <p className="mt-3">
            We do not operate a login system, do not upload your PDF content to our servers for
            processing, and do not sync your files across devices unless you choose to share them
            through another app.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Data deletion</h2>
          <p className="mt-3">
            You stay in control of your data. Open Profile and tap{' '}
            <strong className="text-[var(--text)]">Delete All Data</strong> to remove every PDF,
            history entry, thumbnail, cached import, and local support message from your device.
            Uninstalling the app also removes the app&apos;s private storage and caches.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--text)]">Contact</h2>
          <p className="mt-3">
            Privacy questions:{' '}
            <a href={`mailto:${site.supportEmail}`} className="font-medium text-[var(--primary)]">
              {site.supportEmail}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
