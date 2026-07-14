import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { Button } from '@/components/ui/Button';
import { buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sign Up',
  description: `Get started with ${site.name} for free — no registration required.`,
  path: '/signup',
  noIndex: true,
});

export default function SignUpPage() {
  return (
    <>
      <PageHero
        title="Sign Up"
        subtitle={`Start using ${site.name} instantly — free, private, and local.`}
        compact
      />
      <section className="mx-auto max-w-md px-4 py-10 text-center">
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          No email or password needed. {site.name} stores your files locally in this browser. Tap
          below to explore all 21 PDF tools.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Button href="/tools" size="lg" fullWidth>
            Get Started Free
          </Button>
          <Button href="/" variant="secondary" fullWidth>
            Go to Home
          </Button>
        </div>
        <p className="mt-6 text-sm text-[var(--text-secondary)]">
          Already using {site.name}?{' '}
          <Link href="/login" className="font-semibold text-[var(--primary)] hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </>
  );
}
