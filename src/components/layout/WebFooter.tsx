'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { AppLogo } from '@/components/icons/AppLogo';
import { PRIMARY_NAV_TOOLS, CONVERT_TOOLS, ALL_TOOLS } from '@/lib/tools';
import { site } from '@/lib/site';

const FOOTER_CONVERT = CONVERT_TOOLS.slice(0, 4);
const FOOTER_MORE = ALL_TOOLS.filter(tool =>
  ['editPdf', 'protect', 'signPdf', 'pdfToJpg', 'jpgToPdf'].includes(tool.id),
);

export function WebFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <AppLogo size="md" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
            {site.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--primary)]">
            Popular PDF Tools
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--text)]">
            {PRIMARY_NAV_TOOLS.map(tool => (
              <li key={tool.id}>
                <Link href={tool.href} className="transition hover:text-[var(--primary)]">
                  {tool.title}
                </Link>
              </li>
            ))}
            {FOOTER_MORE.map(tool => (
              <li key={tool.id}>
                <Link
                  href={tool.id === 'scanToPdf' ? '/scanner' : tool.href}
                  className="transition hover:text-[var(--primary)]"
                >
                  {tool.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/scanner" className="transition hover:text-[var(--primary)]">
                Scan to PDF
              </Link>
            </li>
            <li>
              <Link href="/tools" className="transition hover:text-[var(--primary)]">
                All PDF Tools
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--primary)]">
            Convert & Legal
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[var(--text)]">
            {FOOTER_CONVERT.map(tool => (
              <li key={tool.id}>
                <Link href={tool.href} className="transition hover:text-[var(--primary)]">
                  {tool.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/terms" className="transition hover:text-[var(--primary)]">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition hover:text-[var(--primary)]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-[var(--primary)]">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/about#contact" className="transition hover:text-[var(--primary)]">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 px-4 py-4 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="text-xs sm:text-sm">
            {site.name} · © {new Date().getFullYear()} All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 transition hover:bg-white/10"
            aria-label="Back to top"
          >
            <ArrowUp size={14} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
