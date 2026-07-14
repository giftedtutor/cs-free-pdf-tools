import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { ToolWorkspace } from '@/components/tools/ToolWorkspace';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  getToolMetadata,
  howToJsonLd,
  toolFaq,
  toolJsonLd,
} from '@/lib/seo';
import { getToolBySlug } from '@/lib/tools';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === 'scan-to-pdf') {
    return { robots: { index: false, follow: true } };
  }
  const tool = getToolBySlug(slug);
  if (!tool) return { title: 'Tool not found', robots: { index: false, follow: false } };
  return getToolMetadata(tool);
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  if (slug === 'scan-to-pdf') permanentRedirect('/scanner');

  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const faqs = toolFaq(tool);

  return (
    <>
      <JsonLd
        data={[
          toolJsonLd(tool),
          howToJsonLd(tool),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'PDF Tools', path: '/tools' },
            { name: tool.title, path: tool.href },
          ]),
          faqJsonLd(faqs),
        ]}
      />
      <ToolWorkspace tool={tool} />
    </>
  );
}

export async function generateStaticParams() {
  const { ALL_TOOLS } = await import('@/lib/tools');
  return ALL_TOOLS.filter(tool => tool.id !== 'scanToPdf').map(tool => ({
    slug: tool.href.replace('/tools/', ''),
  }));
}
