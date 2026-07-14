import type { Metadata } from 'next';
import { ScannerView } from '@/components/scanner/ScannerView';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { ToolSeoFaq } from '@/components/seo/ToolSeoFaq';
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
  howToJsonLd,
  toolFaq,
  toolJsonLd,
} from '@/lib/seo';
import { getToolById } from '@/lib/tools';

const scanTool = getToolById('scanToPdf')!;

export const metadata: Metadata = buildPageMetadata({
  title: 'Scan to PDF Online Free — Document Scanner in Your Browser',
  description:
    'Scan documents to PDF online for free. Capture photos or upload images and create a polished PDF in your browser — private, fast, no account required.',
  path: '/scanner',
  keywords: [
    'scan to pdf online',
    'document scanner',
    'photo to pdf',
    'mobile document scanner',
    'scan document to pdf free',
  ],
});

export default function ScannerPage() {
  return (
    <>
      <JsonLd
        data={[
          toolJsonLd(scanTool),
          howToJsonLd(scanTool),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Scan to PDF', path: '/scanner' },
          ]),
          faqJsonLd(toolFaq(scanTool)),
        ]}
      />
      <ScannerView />
      <ToolSeoFaq tool={scanTool} />
      <RelatedTools toolId="scanToPdf" />
    </>
  );
}
