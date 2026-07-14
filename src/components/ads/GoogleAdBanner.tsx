'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? 'ca-pub-3940256099942544';
const ADSENSE_SLOT = process.env.NEXT_PUBLIC_ADSENSE_BANNER_SLOT ?? '6300978111';
const IS_TEST = process.env.NODE_ENV !== 'production';

type Props = {
  className?: string;
};

export function GoogleAdBanner({ className }: Props) {
  const pushed = useRef(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [showFallback, setShowFallback] = useState(IS_TEST);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || pushed.current || typeof window === 'undefined') return;

    const timer = window.setTimeout(() => {
      const ins = rootRef.current?.querySelector('.adsbygoogle') as HTMLElement | null;
      const filled = ins && ins.getAttribute('data-ad-status') === 'filled';
      if (!filled) setShowFallback(true);
    }, 3500);

    try {
      ((window as Window & { adsbygoogle?: unknown[] }).adsbygoogle =
        (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      setShowFallback(true);
    }

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <section
      ref={rootRef}
      className={['w-full overflow-hidden rounded-lg', className ?? ''].filter(Boolean).join(' ')}
      aria-label="Advertisement"
    >
      {visible ? (
        <Script
          id="adsense-script"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      ) : null}

      <div className="relative flex min-h-[72px] items-center justify-center bg-[var(--surface-alt)]">
        {showFallback ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center border border-dashed border-[var(--border)] bg-white px-4 py-3 text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              Advertisement
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--primary)]">Sponsored</span>
          </div>
        ) : null}

        {visible ? (
          <ins
            className="adsbygoogle relative z-10 block w-full"
            style={{ display: 'block', minHeight: 72 }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={ADSENSE_SLOT}
            data-ad-format="horizontal"
            data-full-width-responsive="true"
            {...(IS_TEST ? { 'data-adtest': 'on' as const } : {})}
          />
        ) : null}
      </div>
    </section>
  );
}
