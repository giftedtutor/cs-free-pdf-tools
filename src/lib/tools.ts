export type ToolId =
  | 'merge'
  | 'split'
  | 'compress'
  | 'pdfToWord'
  | 'pdfToPpt'
  | 'pdfToExcel'
  | 'wordToPdf'
  | 'pptToPdf'
  | 'excelToPdf'
  | 'pdfToJpg'
  | 'jpgToPdf'
  | 'editPdf'
  | 'pageNumbers'
  | 'watermark'
  | 'rotatePdf'
  | 'unlockPdf'
  | 'protect'
  | 'signPdf'
  | 'repairPdf'
  | 'organizePdf'
  | 'scanToPdf';

export type ToolCategory = 'organize' | 'convert' | 'edit' | 'security' | 'other';

export type Tool = {
  id: ToolId;
  title: string;
  href: string;
  category: ToolCategory;
};

function toolPath(id: ToolId): string {
  const slug = id.replace(/([A-Z])/g, '-$1').toLowerCase();
  return `/tools/${slug}`;
}

export const ALL_TOOLS: Tool[] = [
  { id: 'merge', title: 'Merge PDF', href: toolPath('merge'), category: 'organize' },
  { id: 'split', title: 'Split PDF', href: toolPath('split'), category: 'organize' },
  { id: 'compress', title: 'Compress PDF', href: toolPath('compress'), category: 'organize' },
  { id: 'pdfToWord', title: 'PDF to Word', href: toolPath('pdfToWord'), category: 'convert' },
  { id: 'pdfToPpt', title: 'PDF to PPT', href: toolPath('pdfToPpt'), category: 'convert' },
  { id: 'pdfToExcel', title: 'PDF to Excel', href: toolPath('pdfToExcel'), category: 'convert' },
  { id: 'wordToPdf', title: 'Word to PDF', href: toolPath('wordToPdf'), category: 'convert' },
  { id: 'pptToPdf', title: 'PPT to PDF', href: toolPath('pptToPdf'), category: 'convert' },
  { id: 'excelToPdf', title: 'Excel to PDF', href: toolPath('excelToPdf'), category: 'convert' },
  { id: 'pdfToJpg', title: 'PDF to JPG', href: toolPath('pdfToJpg'), category: 'convert' },
  { id: 'jpgToPdf', title: 'JPG to PDF', href: toolPath('jpgToPdf'), category: 'convert' },
  { id: 'editPdf', title: 'Edit PDF', href: toolPath('editPdf'), category: 'edit' },
  { id: 'pageNumbers', title: 'Page Numbers', href: toolPath('pageNumbers'), category: 'edit' },
  { id: 'watermark', title: 'Watermark', href: toolPath('watermark'), category: 'edit' },
  { id: 'rotatePdf', title: 'Rotate PDF', href: toolPath('rotatePdf'), category: 'edit' },
  { id: 'unlockPdf', title: 'Unlock PDF', href: toolPath('unlockPdf'), category: 'security' },
  { id: 'protect', title: 'Protect PDF', href: toolPath('protect'), category: 'security' },
  { id: 'signPdf', title: 'Sign PDF', href: toolPath('signPdf'), category: 'security' },
  { id: 'repairPdf', title: 'Repair PDF', href: toolPath('repairPdf'), category: 'other' },
  { id: 'organizePdf', title: 'Organize PDF', href: toolPath('organizePdf'), category: 'organize' },
  { id: 'scanToPdf', title: 'Scan to PDF', href: toolPath('scanToPdf'), category: 'other' },
];

export const CONVERT_TOOLS = ALL_TOOLS.filter(tool => tool.category === 'convert');

export const PRIMARY_NAV_TOOLS = ALL_TOOLS.filter(tool =>
  ['merge', 'split', 'compress'].includes(tool.id),
);

export function getToolByHref(href: string): Tool | undefined {
  return ALL_TOOLS.find(tool => tool.href === href);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return ALL_TOOLS.find(tool => tool.href === `/tools/${slug}`);
}

export function getToolById(id: ToolId): Tool | undefined {
  return ALL_TOOLS.find(tool => tool.id === id);
}

export const TOOL_COPY: Record<
  ToolId,
  { headline: string; subtitle: string; accept: string; multiple: boolean; cta: string }
> = {
  merge: {
    headline: 'Merge PDF Online Free',
    subtitle:
      'Combine multiple PDF files into one document. Drag, reorder, and merge PDFs privately in your browser.',
    accept: '.pdf,application/pdf',
    multiple: true,
    cta: 'Select PDF Files',
  },
  split: {
    headline: 'Split PDF Online Free',
    subtitle: 'Extract pages or split a PDF into separate files — fast, private, and free.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  compress: {
    headline: 'Compress PDF Online Free',
    subtitle: 'Reduce PDF file size while keeping quality. Free browser-based PDF compressor.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  pdfToWord: {
    headline: 'PDF to Word Converter',
    subtitle: 'Convert PDF to an editable Word (DOCX) document locally on your device.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  pdfToPpt: {
    headline: 'PDF to PowerPoint Converter',
    subtitle: 'Turn your PDF into a PowerPoint presentation export on your device.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  pdfToExcel: {
    headline: 'PDF to Excel Converter',
    subtitle: 'Convert PDF tables and data into an Excel spreadsheet locally.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  wordToPdf: {
    headline: 'Word to PDF Converter',
    subtitle: 'Convert Word, text, or image files into a high-quality PDF.',
    accept: '.doc,.docx,.txt,.pdf,image/*',
    multiple: false,
    cta: 'Select File',
  },
  pptToPdf: {
    headline: 'PowerPoint to PDF Converter',
    subtitle: 'Convert PowerPoint presentations into PDF on your device.',
    accept: '.ppt,.pptx,.pdf',
    multiple: false,
    cta: 'Select File',
  },
  excelToPdf: {
    headline: 'Excel to PDF Converter',
    subtitle: 'Convert Excel and CSV spreadsheets into shareable PDF files.',
    accept: '.xls,.xlsx,.csv,.pdf',
    multiple: false,
    cta: 'Select File',
  },
  pdfToJpg: {
    headline: 'PDF to JPG Converter',
    subtitle: 'Export each page of your PDF as a high-quality JPG image.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  jpgToPdf: {
    headline: 'JPG to PDF Converter',
    subtitle: 'Convert JPG and PNG images into a single PDF document.',
    accept: 'image/*,.jpg,.jpeg,.png,.webp',
    multiple: true,
    cta: 'Select Images',
  },
  editPdf: {
    headline: 'Edit PDF Online Free',
    subtitle: 'Add text and make quick edits to your PDF in the browser.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  pageNumbers: {
    headline: 'Add Page Numbers to PDF',
    subtitle: 'Number every page of your PDF automatically — free and private.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  watermark: {
    headline: 'Add Watermark to PDF',
    subtitle: 'Stamp a text watermark across every PDF page online for free.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  rotatePdf: {
    headline: 'Rotate PDF Online Free',
    subtitle: 'Rotate PDF pages to fix sideways scans and orientation issues.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  unlockPdf: {
    headline: 'Unlock PDF Online Free',
    subtitle: 'Remove password protection from PDFs you are authorized to open.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  protect: {
    headline: 'Protect PDF Online Free',
    subtitle: 'Password-protect and encrypt sensitive PDF documents in your browser.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  signPdf: {
    headline: 'Sign PDF Online Free',
    subtitle: 'Add a signature to contracts and forms — quick, private, and free.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  repairPdf: {
    headline: 'Repair PDF Online Free',
    subtitle: 'Fix corrupted or damaged PDF files and recover readable documents.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  organizePdf: {
    headline: 'Organize PDF Pages',
    subtitle: 'Reorder, reverse, and rearrange PDF pages online for free.',
    accept: '.pdf,application/pdf',
    multiple: false,
    cta: 'Select PDF File',
  },
  scanToPdf: {
    headline: 'Scan to PDF Online Free',
    subtitle: 'Capture or upload document photos and save them as a polished PDF.',
    accept: 'image/*',
    multiple: true,
    cta: 'Select Images',
  },
};
