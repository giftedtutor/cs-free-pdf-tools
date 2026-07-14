import type { Metadata } from 'next';
import type { Tool, ToolId } from '@/lib/tools';
import { ALL_TOOLS } from '@/lib/tools';
import { absoluteUrl, coreToolKeywords, defaultKeywords, getSiteUrl, site } from '@/lib/site';

const OG_IMAGE = '/opengraph-image';
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  /** When true, merge the full homepage keyword set (home/brand pages only). */
  useDefaultKeywords?: boolean;
};

export const TOOL_SEO: Record<
  ToolId,
  { title: string; description: string; keywords: string[]; howToSteps: string[] }
> = {
  merge: {
    title: 'Merge PDF Online Free — Combine PDF Files Instantly',
    description:
      'Merge multiple PDF files into one document online for free. Drag, reorder, and combine PDFs in your browser. Private — no upload or account required.',
    keywords: [
      'merge pdf',
      'combine pdf',
      'pdf merger',
      'join pdf files',
      'merge pdf online free',
      'combine pdf files online',
      'merge multiple pdfs',
    ],
    howToSteps: [
      'Select two or more PDF files to combine.',
      'Arrange them in your preferred order.',
      'Click Merge PDF to create a single file.',
      'Download your merged PDF — everything stays on your device.',
    ],
  },
  split: {
    title: 'Split PDF Online Free — Extract PDF Pages Fast',
    description:
      'Split a PDF into separate files by page range. Free online PDF splitter that runs in your browser. Fast, private, and no signup needed.',
    keywords: [
      'split pdf',
      'extract pdf pages',
      'pdf splitter',
      'separate pdf pages',
      'split pdf online free',
      'extract pages from pdf',
    ],
    howToSteps: [
      'Upload the PDF you want to split.',
      'Choose page ranges or extract selected pages.',
      'Run Split PDF to create separate documents.',
      'Download each resulting PDF file.',
    ],
  },
  compress: {
    title: 'Compress PDF Online Free — Reduce PDF File Size',
    description:
      'Compress PDF files online to reduce file size while keeping quality. Free browser-based PDF compressor — your documents stay on your device.',
    keywords: [
      'compress pdf',
      'reduce pdf size',
      'pdf compressor',
      'shrink pdf',
      'compress pdf online free',
      'make pdf smaller',
    ],
    howToSteps: [
      'Select the PDF you want to compress.',
      'Click Compress PDF to reduce the file size.',
      'Review the optimized result.',
      'Download the smaller PDF — no upload required.',
    ],
  },
  pdfToWord: {
    title: 'PDF to Word Converter Online Free — PDF to DOCX',
    description:
      'Convert PDF to Word documents online for free. Turn PDF files into editable DOCX locally in your browser with no cloud upload.',
    keywords: [
      'pdf to word',
      'convert pdf to word',
      'pdf to docx',
      'pdf word converter',
      'pdf to word online free',
    ],
    howToSteps: [
      'Upload your PDF file.',
      'Convert it to an editable Word document.',
      'Download the DOCX file to continue editing.',
    ],
  },
  pdfToPpt: {
    title: 'PDF to PowerPoint Converter Online Free',
    description:
      'Convert PDF to PowerPoint presentations online. Free PDF to PPT tool that processes files locally in your browser for maximum privacy.',
    keywords: [
      'pdf to ppt',
      'pdf to powerpoint',
      'convert pdf to ppt',
      'pdf presentation converter',
      'pdf to ppt online free',
    ],
    howToSteps: [
      'Select your PDF presentation or document.',
      'Convert PDF to PowerPoint format.',
      'Download the PPT-ready export.',
    ],
  },
  pdfToExcel: {
    title: 'PDF to Excel Converter Online Free — PDF to XLSX',
    description:
      'Convert PDF to Excel spreadsheets online for free. Extract tables and data from PDF files in your browser — private and fast.',
    keywords: [
      'pdf to excel',
      'convert pdf to xlsx',
      'pdf to spreadsheet',
      'pdf excel converter',
      'pdf to excel online free',
    ],
    howToSteps: [
      'Upload a PDF that contains tables or data.',
      'Convert it to an Excel spreadsheet.',
      'Download the XLSX file.',
    ],
  },
  wordToPdf: {
    title: 'Word to PDF Converter Online Free — DOCX to PDF',
    description:
      'Convert Word documents to PDF online for free. Turn DOCX and text files into high-quality PDFs in your browser — no account required.',
    keywords: [
      'word to pdf',
      'docx to pdf',
      'convert word to pdf',
      'document to pdf',
      'word to pdf online free',
    ],
    howToSteps: [
      'Select a Word or text document.',
      'Convert it to PDF in your browser.',
      'Download the shareable PDF file.',
    ],
  },
  pptToPdf: {
    title: 'PowerPoint to PDF Converter Online Free',
    description:
      'Convert PowerPoint presentations to PDF online. Free PPT to PDF tool that runs locally in your browser for secure document conversion.',
    keywords: [
      'ppt to pdf',
      'powerpoint to pdf',
      'convert ppt to pdf',
      'presentation to pdf',
      'pptx to pdf online free',
    ],
    howToSteps: [
      'Upload your PowerPoint file.',
      'Convert PPT to PDF locally.',
      'Download the finished PDF.',
    ],
  },
  excelToPdf: {
    title: 'Excel to PDF Converter Online Free — XLSX to PDF',
    description:
      'Convert Excel spreadsheets to PDF online for free. Turn XLSX and CSV files into shareable PDF documents in your browser.',
    keywords: [
      'excel to pdf',
      'xlsx to pdf',
      'spreadsheet to pdf',
      'convert excel to pdf',
      'excel to pdf online free',
    ],
    howToSteps: [
      'Select an Excel or CSV file.',
      'Convert the spreadsheet to PDF.',
      'Download your PDF document.',
    ],
  },
  pdfToJpg: {
    title: 'PDF to JPG Converter Online Free — Export PDF as Images',
    description:
      'Convert PDF pages to JPG images online for free. Export each page as a high-quality image in your browser — private and instant.',
    keywords: [
      'pdf to jpg',
      'pdf to image',
      'convert pdf to jpg',
      'pdf to jpeg',
      'export pdf as image',
      'pdf to jpg online free',
    ],
    howToSteps: [
      'Upload the PDF you want to export.',
      'Convert each page to JPG images.',
      'Download the image files.',
    ],
  },
  jpgToPdf: {
    title: 'JPG to PDF Converter Online Free — Images to PDF',
    description:
      'Convert JPG and PNG images to a single PDF online for free. Combine photos into one PDF document in your browser.',
    keywords: [
      'jpg to pdf',
      'image to pdf',
      'png to pdf',
      'photos to pdf',
      'convert images to pdf',
      'jpg to pdf online free',
    ],
    howToSteps: [
      'Select one or more images (JPG, PNG, and more).',
      'Combine them into a single PDF.',
      'Download your image PDF.',
    ],
  },
  editPdf: {
    title: 'Edit PDF Online Free — Add Text to PDF Instantly',
    description:
      'Edit PDF files online for free. Add text and make quick changes to your PDF in the browser — no software download required.',
    keywords: [
      'edit pdf',
      'edit pdf online free',
      'add text to pdf',
      'pdf editor free',
      'modify pdf online',
    ],
    howToSteps: [
      'Upload the PDF you want to edit.',
      'Add the text you need on the page.',
      'Save and download the updated PDF.',
    ],
  },
  pageNumbers: {
    title: 'Add Page Numbers to PDF Online Free',
    description:
      'Add page numbers to PDF documents online for free. Number every page automatically in your browser — fast and private.',
    keywords: [
      'add page numbers to pdf',
      'pdf page numbers',
      'number pdf pages',
      'pdf pagination online free',
    ],
    howToSteps: [
      'Select your PDF document.',
      'Add automatic page numbers to every page.',
      'Download the numbered PDF.',
    ],
  },
  watermark: {
    title: 'Add Watermark to PDF Online Free',
    description:
      'Add a text watermark to PDF files online for free. Stamp confidential or draft labels across every page in your browser.',
    keywords: [
      'watermark pdf',
      'add watermark to pdf',
      'pdf watermark online free',
      'stamp pdf confidential',
    ],
    howToSteps: [
      'Upload your PDF.',
      'Enter the watermark text (for example, Confidential).',
      'Apply it to every page and download.',
    ],
  },
  rotatePdf: {
    title: 'Rotate PDF Online Free — Turn PDF Pages',
    description:
      'Rotate PDF pages online for free. Fix sideways scans and flip document orientation in your browser — no upload required.',
    keywords: [
      'rotate pdf',
      'turn pdf pages',
      'rotate pdf online free',
      'flip pdf orientation',
      'rotate pdf 90 degrees',
    ],
    howToSteps: [
      'Upload a PDF with incorrect orientation.',
      'Choose 90°, 180°, or 270° rotation.',
      'Download the corrected PDF.',
    ],
  },
  unlockPdf: {
    title: 'Unlock PDF Online Free — Remove PDF Password',
    description:
      'Unlock password-protected PDF files online. Remove PDF restrictions you are authorized to access — processed locally in your browser.',
    keywords: [
      'unlock pdf',
      'remove pdf password',
      'pdf password remover',
      'decrypt pdf online free',
    ],
    howToSteps: [
      'Select a password-protected PDF you are authorized to open.',
      'Unlock it locally in your browser.',
      'Download the unrestricted copy.',
    ],
  },
  protect: {
    title: 'Protect PDF Online Free — Password Protect PDF',
    description:
      'Password protect PDF files online for free. Encrypt and secure sensitive documents in your browser with a custom password.',
    keywords: [
      'protect pdf',
      'password protect pdf',
      'encrypt pdf',
      'secure pdf online free',
      'add password to pdf',
    ],
    howToSteps: [
      'Upload the PDF you want to secure.',
      'Set a strong password.',
      'Download the encrypted PDF.',
    ],
  },
  signPdf: {
    title: 'Sign PDF Online Free — Add Signature to PDF',
    description:
      'Sign PDF documents online for free. Add a signature line to contracts and forms in your browser — quick and private.',
    keywords: [
      'sign pdf',
      'sign pdf online free',
      'add signature to pdf',
      'pdf signature',
      'esign pdf',
    ],
    howToSteps: [
      'Upload the contract or form PDF.',
      'Add your signature text.',
      'Download the signed PDF.',
    ],
  },
  repairPdf: {
    title: 'Repair PDF Online Free — Fix Corrupted PDF Files',
    description:
      'Repair damaged or corrupted PDF files online for free. Rebuild broken PDFs in your browser and recover readable documents.',
    keywords: [
      'repair pdf',
      'fix corrupted pdf',
      'recover pdf',
      'pdf repair tool online free',
    ],
    howToSteps: [
      'Upload a damaged or bloated PDF.',
      'Run Repair PDF to rebuild the file.',
      'Download the recovered document.',
    ],
  },
  organizePdf: {
    title: 'Organize PDF Pages Online Free — Reorder PDF',
    description:
      'Organize and reorder PDF pages online for free. Rearrange, reverse, or sort pages in your browser without uploading files.',
    keywords: [
      'organize pdf',
      'reorder pdf pages',
      'sort pdf pages',
      'arrange pdf pages online free',
      'reverse pdf pages',
    ],
    howToSteps: [
      'Select the PDF to reorganize.',
      'Reverse or rearrange page order.',
      'Download the organized PDF.',
    ],
  },
  scanToPdf: {
    title: 'Scan to PDF Online Free — Document Scanner',
    description:
      'Scan documents to PDF online for free. Capture or upload photos and save them as a polished PDF in your browser.',
    keywords: [
      'scan to pdf',
      'document scanner online',
      'photo to pdf scanner',
      'scan document to pdf free',
      'mobile scanner to pdf',
    ],
    howToSteps: [
      'Capture or upload photos of your documents.',
      'Arrange the pages as needed.',
      'Save them as a single PDF on your device.',
    ],
  },
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  ogType = 'website',
  useDefaultKeywords = false,
}: PageSeo): Metadata {
  const canonical = absoluteUrl(path);
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`;
  const keywordList = [
    ...new Set([
      ...keywords,
      ...(useDefaultKeywords ? defaultKeywords : []),
      ...(path.startsWith('/tools') || path === '/scanner' ? coreToolKeywords : []),
    ]),
  ];

  return {
    title: path === '/' ? { absolute: fullTitle } : title,
    description,
    keywords: keywordList,
    alternates: {
      canonical,
      languages: {
        'en-US': canonical,
        'x-default': canonical,
      },
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type: ogType,
      locale: site.locale,
      url: canonical,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [
        {
          url: OG_IMAGE,
          width: OG_WIDTH,
          height: OG_HEIGHT,
          alt: `${site.name} — Free Online PDF Tools`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE],
      creator: site.twitterHandle,
    },
    category: 'technology',
  };
}

export function getToolMetadata(tool: Tool): Metadata {
  const seo = TOOL_SEO[tool.id];
  const path = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
  return buildPageMetadata({
    title: seo.title,
    description: seo.description,
    path,
    keywords: seo.keywords,
  });
}

export function websiteJsonLd() {
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}/#website`,
    url,
    name: site.name,
    alternateName: ['CS PDF Tools', 'CS Free PDF Editor'],
    description: site.description,
    inLanguage: 'en-US',
    publisher: { '@id': `${url}/#organization` },
  };
}

export function organizationJsonLd() {
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${url}/#organization`,
    name: site.name,
    url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon'),
      width: 32,
      height: 32,
    },
    image: absoluteUrl('/opengraph-image'),
    email: site.supportEmail,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.supportEmail,
      availableLanguage: 'English',
    },
    sameAs: [],
  };
}

export function webApplicationJsonLd() {
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}/#webapp`,
    name: site.name,
    url,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'PDF Tools',
    operatingSystem: 'Web Browser',
    browserRequirements: 'Requires JavaScript. Works in Chrome, Safari, Firefox, and Edge.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    description: site.description,
    featureList: [
      'Merge PDF',
      'Split PDF',
      'Compress PDF',
      'Convert PDF to Word, Excel, JPG',
      'Edit, sign, and protect PDF',
      'Scan to PDF',
      'Local browser processing',
      'No account required',
    ],
    screenshot: absoluteUrl('/opengraph-image'),
    isAccessibleForFree: true,
  };
}

export function toolJsonLd(tool: Tool) {
  const seo = TOOL_SEO[tool.id];
  const path = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: seo.title.split(' — ')[0] ?? tool.title,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'PDF Utility',
    operatingSystem: 'Web Browser',
    url,
    description: seo.description,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: site.name,
      url: getSiteUrl(),
    },
    featureList: seo.howToSteps,
  };
}

export function howToJsonLd(tool: Tool) {
  const seo = TOOL_SEO[tool.id];
  const path = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to ${tool.title} online for free`,
    description: seo.description,
    totalTime: 'PT2M',
    tool: {
      '@type': 'HowToTool',
      name: site.name,
    },
    step: seo.howToSteps.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: `Step ${index + 1}`,
      text,
      url: `${absoluteUrl(path)}#step-${index + 1}`,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function toolFaq(tool: Tool): { question: string; answer: string }[] {
  const seo = TOOL_SEO[tool.id];
  return [
    {
      question: `Is ${tool.title} free?`,
      answer: `Yes. ${tool.title} on ${site.name} is completely free with no watermarks, usage limits, or account required.`,
    },
    {
      question: `Are my files uploaded when I use ${tool.title}?`,
      answer:
        'No. All PDF processing happens locally in your browser. Your files stay on your device and are never uploaded to our servers.',
    },
    {
      question: `Do I need to install software for ${tool.title}?`,
      answer:
        'No installation needed. Open the tool in any modern web browser on desktop or mobile and start working immediately.',
    },
    {
      question: `What is ${tool.title} used for?`,
      answer: seo.description,
    },
    {
      question: `Is ${tool.title} safe and private?`,
      answer: `${site.name} processes documents on-device. Because files are not uploaded, your sensitive PDFs remain private on your computer or phone.`,
    },
    {
      question: `Does ${tool.title} work on mobile?`,
      answer: `Yes. ${tool.title} works in mobile browsers on iOS and Android — no app install required.`,
    },
  ];
}

export function itemListJsonLd(tools: Tool[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free Online PDF Tools',
    description: `Free online PDF tools available on ${site.name}: merge, split, compress, convert, edit, sign, protect, and scan.`,
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => {
      const path = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: tool.title,
        url: absoluteUrl(path),
      };
    }),
  };
}

export function relatedTools(toolId: ToolId, limit = 6): Tool[] {
  const current = ALL_TOOLS.find(t => t.id === toolId);
  if (!current) return ALL_TOOLS.slice(0, limit);

  const sameCategory = ALL_TOOLS.filter(
    t => t.id !== toolId && t.category === current.category,
  );
  const popular = ALL_TOOLS.filter(t =>
    ['merge', 'split', 'compress', 'pdfToWord', 'pdfToJpg', 'jpgToPdf', 'protect', 'signPdf'].includes(
      t.id,
    ),
  );

  const seen = new Set<ToolId>([toolId]);
  const out: Tool[] = [];
  for (const tool of [...sameCategory, ...popular, ...ALL_TOOLS]) {
    if (seen.has(tool.id)) continue;
    seen.add(tool.id);
    out.push(tool);
    if (out.length >= limit) break;
  }
  return out;
}
