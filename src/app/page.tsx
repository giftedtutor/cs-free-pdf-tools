import type { Metadata } from 'next';
import { HomeView } from '@/components/home/HomeView';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata, itemListJsonLd, webApplicationJsonLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { ALL_TOOLS } from '@/lib/tools';

export const metadata: Metadata = buildPageMetadata({
  title: `${site.name} — Free Online PDF Tools | Merge, Split, Compress & Convert`,
  description:
    'Free online PDF tools to merge, split, compress, convert PDF to Word/JPG/Excel, edit, sign, protect, and scan. 100% private — files stay in your browser. No signup required.',
  path: '/',
  useDefaultKeywords: true,
  keywords: [
    'best free pdf tools',
    'online pdf editor free',
    'pdf toolkit online',
    'free pdf merger splitter compressor',
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[webApplicationJsonLd(), itemListJsonLd(ALL_TOOLS)]} />
      <HomeView />
    </>
  );
}
