import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { ToolsGrid } from '@/components/tools/ToolsGrid';
import { breadcrumbJsonLd, buildPageMetadata, faqJsonLd, itemListJsonLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { ALL_TOOLS } from '@/lib/tools';

export const metadata: Metadata = buildPageMetadata({
  title: 'All PDF Tools Online Free — Merge, Split, Compress & Convert',
  description:
    'Browse 21 free online PDF tools: merge, split, compress, convert PDF to Word/JPG/Excel, edit, sign, protect, and scan. All tools run locally in your browser.',
  path: '/tools',
  keywords: [
    'all pdf tools',
    'pdf utilities online',
    'pdf toolkit',
    'online pdf suite',
    'free pdf converter tools',
  ],
});

const TOOLS_FAQS = [
  {
    question: 'What PDF tools are included?',
    answer: `${site.name} includes 21 free tools covering merge, split, compress, convert, edit, watermark, rotate, protect, unlock, sign, repair, organize, and scan to PDF.`,
  },
  {
    question: 'Are these PDF tools really free?',
    answer:
      'Yes. Every tool is free to use with no account, no watermarks, and no paid upgrades required for core features.',
  },
  {
    question: 'Do you upload my PDF files?',
    answer:
      'No. Tools process documents locally in your browser so files never leave your device.',
  },
];

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'PDF Tools', path: '/tools' },
          ]),
          itemListJsonLd(ALL_TOOLS),
          faqJsonLd(TOOLS_FAQS),
        ]}
      />
      <PageHero
        title="All Free Online PDF Tools"
        subtitle="21 powerful tools for organizing, converting, editing, and securing your documents — private and browser-based."
        badge="Everything runs locally"
        compact
      />
      <div className="mx-auto max-w-6xl px-4 py-6 lg:py-10">
        <ToolsGrid title="All PDF Tools" showHeader={false} />

        <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="tools-overview-heading">
          <h2 id="tools-overview-heading" className="text-2xl font-bold tracking-tight">
            The complete free PDF toolkit
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Whether you need to merge PDF files, split pages, compress a large attachment, or convert
            PDF to Word, JPG, or Excel, {site.name} gives you a private workspace that works entirely
            in your browser. No cloud upload means better privacy for contracts, invoices, homework,
            and personal documents.
          </p>
        </section>

        <section className="mx-auto mt-12 max-w-3xl pb-8" aria-labelledby="tools-faq-heading">
          <h2 id="tools-faq-heading" className="text-2xl font-bold tracking-tight">
            PDF tools FAQ
          </h2>
          <dl className="mt-6 space-y-4">
            {TOOLS_FAQS.map(faq => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[var(--border)] bg-white px-5 py-4"
              >
                <dt className="font-semibold">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
