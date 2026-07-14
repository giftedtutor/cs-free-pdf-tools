import type { Metadata } from 'next';
import { PdfViewer } from '@/components/viewer/PdfViewer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'PDF Viewer',
  description: 'View a PDF file saved locally in your browser.',
  path: '/viewer',
  noIndex: true,
});

type Props = { params: Promise<{ id: string }> };

export default async function ViewerPage({ params }: Props) {
  const { id } = await params;
  return <PdfViewer fileId={id} />;
}
