'use client';

import dynamic from 'next/dynamic';

const PromoBanner = dynamic(
  () => import('@/components/layout/PromoBanner').then(mod => mod.PromoBanner),
  {
    ssr: false,
    loading: () => (
      <div
        className="min-h-[72px] w-full rounded-lg bg-[var(--surface-alt)]"
        aria-hidden
      />
    ),
  },
);

/** Loads AdSense off the critical rendering path. */
export function DeferredPromoBanner() {
  return <PromoBanner />;
}
