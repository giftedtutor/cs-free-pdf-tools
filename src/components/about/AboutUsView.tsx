import Link from 'next/link';
import { AppLogo } from '@/components/icons/AppLogo';
import { ALL_TOOLS } from '@/lib/tools';
import { site } from '@/lib/site';

export function AboutUsView() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="flex flex-col items-center text-center">
        <AppLogo size="lg" />
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
          {site.description}
        </p>
      </div>

      <section className="mt-12 space-y-8">
        <ContentBlock title="Our mission">
          <p>
            {site.name} is an all-in-one PDF workspace built for people who want powerful document
            tools without sacrificing privacy. Merge, convert, secure, and organize PDFs directly
            in your browser — fast, free, and available without an account.
          </p>
        </ContentBlock>

        <ContentBlock title="What you can do">
          <p>We offer 21 PDF tools covering everything from everyday tasks to advanced workflows:</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {ALL_TOOLS.map(tool => (
              <li key={tool.id}>
                <Link
                  href={tool.id === 'scanToPdf' ? '/scanner' : tool.href}
                  className="text-sm font-medium text-[var(--primary)] hover:underline"
                >
                  {tool.title}
                </Link>
              </li>
            ))}
          </ul>
        </ContentBlock>

        <ContentBlock title="How it works">
          <p>
            Pick a tool, upload your file or images, and run the operation. A progress screen shows
            while your document is prepared, then you can download or open the result. Recent files
            and favorites appear on Home and Files so you can pick up where you left off.
          </p>
        </ContentBlock>

        <ContentBlock title="Privacy first">
          <p>
            {site.name} does not use accounts. Your PDFs, file history, thumbnails, and preferences
            are stored locally in your browser — never uploaded to our servers. You can erase
            everything at any time from{' '}
            <Link href="/profile" className="font-semibold text-[var(--primary)] hover:underline">
              Profile → Delete All Data
            </Link>
            .
          </p>
        </ContentBlock>
      </section>

      <section id="contact" className="mt-12 rounded-xl border border-[var(--border)] bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold">Contact Us</h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Questions, feedback, or support — we&apos;d love to hear from you.
        </p>

        <div className="mt-6 space-y-4">
          <ContactRow
            label="General & support"
            value={site.supportEmail}
            href={`mailto:${site.supportEmail}`}
          />
          <ContactRow label="Privacy inquiries" value={site.supportEmail} href={`mailto:${site.supportEmail}`} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/terms"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Privacy Policy
          </Link>
          <Link
            href="/profile"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Your Profile
          </Link>
        </div>
      </section>

      <p className="mt-10 text-center text-xs text-[var(--text-secondary)]">
        {site.name} · Version 1.0 · © {new Date().getFullYear()} All rights reserved.
      </p>
    </article>
  );
}

function ContentBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-[var(--text)]">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </div>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3">
      <p className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">{label}</p>
      <a href={href} className="mt-1 block text-sm font-semibold text-[var(--primary)] hover:underline">
        {value}
      </a>
    </div>
  );
}
