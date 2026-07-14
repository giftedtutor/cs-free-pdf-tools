import type { ToolId } from '@/lib/tools';

export type FinishCopy = {
  headline: string;
  subtitle: string;
  downloadLabel: string;
};

export const FINISH_COPY: Partial<Record<ToolId, FinishCopy>> = {
  merge: {
    headline: 'PDFs have been merged!',
    subtitle: 'Your PDFs have successfully merged.',
    downloadLabel: 'Download Merged PDF',
  },
  split: {
    headline: 'PDF have been split!',
    subtitle: 'Your PDF has successfully split.',
    downloadLabel: 'Download Split PDF',
  },
  compress: {
    headline: 'PDF have been compressed!',
    subtitle: 'Your PDF has successfully compressed.',
    downloadLabel: 'Download Compressed PDF',
  },
  pdfToWord: {
    headline: 'PDF converted to Word!',
    subtitle: 'Your Word document is ready to download.',
    downloadLabel: 'Download Word File',
  },
  pdfToExcel: {
    headline: 'PDF converted to Excel!',
    subtitle: 'Your spreadsheet export is ready to download.',
    downloadLabel: 'Download Excel File',
  },
  pdfToPpt: {
    headline: 'PDF converted to PowerPoint!',
    subtitle: 'Your presentation export is ready to download.',
    downloadLabel: 'Download PowerPoint File',
  },
  pdfToJpg: {
    headline: 'PDF exported as images!',
    subtitle: 'Your JPG pages are ready to download.',
    downloadLabel: 'Download Images',
  },
  wordToPdf: {
    headline: 'Word converted to PDF!',
    subtitle: 'Your PDF is ready to download.',
    downloadLabel: 'Download PDF',
  },
  excelToPdf: {
    headline: 'Excel converted to PDF!',
    subtitle: 'Your PDF is ready to download.',
    downloadLabel: 'Download PDF',
  },
  pptToPdf: {
    headline: 'PowerPoint converted to PDF!',
    subtitle: 'Your PDF is ready to download.',
    downloadLabel: 'Download PDF',
  },
  jpgToPdf: {
    headline: 'Images converted to PDF!',
    subtitle: 'Your new PDF file is ready.',
    downloadLabel: 'Download PDF',
  },
  protect: {
    headline: 'PDF is now protected!',
    subtitle: 'Your password-protected PDF is ready.',
    downloadLabel: 'Download Protected PDF',
  },
  unlockPdf: {
    headline: 'PDF have been unlocked!',
    subtitle: 'Your unlocked PDF is ready to download.',
    downloadLabel: 'Download Unlocked PDF',
  },
  scanToPdf: {
    headline: 'Scan saved as PDF!',
    subtitle: 'Your scanned document is ready.',
    downloadLabel: 'Download PDF',
  },
  editPdf: {
    headline: 'PDF edited!',
    subtitle: 'Your updated PDF is ready to download.',
    downloadLabel: 'Download PDF',
  },
  watermark: {
    headline: 'Watermark added!',
    subtitle: 'Your watermarked PDF is ready.',
    downloadLabel: 'Download PDF',
  },
  rotatePdf: {
    headline: 'PDF rotated!',
    subtitle: 'Your rotated PDF is ready.',
    downloadLabel: 'Download PDF',
  },
  pageNumbers: {
    headline: 'Page numbers added!',
    subtitle: 'Your PDF is ready to download.',
    downloadLabel: 'Download PDF',
  },
  signPdf: {
    headline: 'PDF signed!',
    subtitle: 'Your signed PDF is ready.',
    downloadLabel: 'Download PDF',
  },
  repairPdf: {
    headline: 'PDF repaired!',
    subtitle: 'Your repaired PDF is ready.',
    downloadLabel: 'Download PDF',
  },
  organizePdf: {
    headline: 'PDF organized!',
    subtitle: 'Your reorganized PDF is ready.',
    downloadLabel: 'Download PDF',
  },
};

const EXT_LABELS: Record<string, string> = {
  pdf: 'Download PDF',
  doc: 'Download Word File',
  xls: 'Download Excel File',
  ppt: 'Download PowerPoint File',
  jpg: 'Download Image',
  jpeg: 'Download Image',
  png: 'Download Image',
  txt: 'Download Text File',
};

export function getFinishCopy(toolId: ToolId, toolTitle: string, fileName?: string): FinishCopy {
  const base =
    FINISH_COPY[toolId] ?? {
      headline: `${toolTitle} complete!`,
      subtitle: `Your ${toolTitle.toLowerCase()} finished successfully.`,
      downloadLabel: 'Download File',
    };

  if (!fileName) return base;

  const ext = fileName.split('.').pop()?.toLowerCase();
  if (ext && EXT_LABELS[ext]) {
    return { ...base, downloadLabel: EXT_LABELS[ext] };
  }

  return base;
}
