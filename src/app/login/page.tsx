import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { Button } from '@/components/ui/Button';
import { buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sign In',
  description: `${site.name} runs locally in your browser — no account required to use PDF tools.`,
  path: '/login',
  noIndex: true,
});

export default function LoginPage() {
  return (
    <>
      <PageHero title="Sign In" subtitle={`${site.name} works without an account.`} compact />
      <section className="mx-auto max-w-md px-4 py-10 text-center">
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          All PDF tools run locally in your browser. Your files are never uploaded, so there is no
          cloud login. Open any tool and start working immediately.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Button href="/tools" size="lg" fullWidth>
            Browse PDF Tools
          </Button>
          <Button href="/profile" variant="secondary" fullWidth>
            Open Profile
          </Button>
        </div>
        <p className="mt-6 text-sm text-[var(--text-secondary)]">
          New here?{' '}
          <Link href="/signup" className="font-semibold text-[var(--primary)] hover:underline">
            Sign up
          </Link>
        </p>
      </section>
    </>
  );
}
