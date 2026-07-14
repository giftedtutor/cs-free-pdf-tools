import { createOcrWorker, recognizePdfPageWithWorker } from './ocr';

type TextPage = {
  page: number;
  text: string;
};

export const NO_TEXT_PLACEHOLDER =
  '[No extractable text on this page — it may be a scanned image.]';

export function pageNeedsOcr(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) {
    return true;
  }
  if (trimmed === NO_TEXT_PLACEHOLDER || trimmed.includes('[No extractable text')) {
    return true;
  }
  return false;
}

export async function getPdfJs() {
  const pdfjs = await import('pdfjs-dist');

  if (typeof window !== 'undefined') {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
  }

  return pdfjs;
}

export async function extractAllPagesText(bytes: Uint8Array): Promise<TextPage[]> {
  const pdfjs = await getPdfJs();
  const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
  const pages: TextPage[] = [];
  const ocrPageNumbers: number[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map(item => ('str' in item ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();

    const finalText = text || NO_TEXT_PLACEHOLDER;
    pages.push({ page: i, text: finalText });

    if (pageNeedsOcr(finalText)) {
      ocrPageNumbers.push(i);
    }
  }

  if (ocrPageNumbers.length > 0 && typeof window !== 'undefined') {
    const worker = await createOcrWorker();
    try {
      for (const pageNum of ocrPageNumbers) {
        const page = await pdf.getPage(pageNum);
        const ocrText = await recognizePdfPageWithWorker(worker, page);
        if (ocrText) {
          pages[pageNum - 1].text = ocrText;
        }
      }
    } catch {
      // Keep text-layer results if OCR fails.
    } finally {
      await worker.terminate();
    }
  }

  return pages;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildPlainTextExport(sourceName: string, pages: TextPage[]): string {
  const header = [
    `Exported from: ${sourceName}`,
    `Pages: ${pages.length}`,
    `Exported by: CS PDF Editor`,
    '',
  ].join('\n');

  const body = pages
    .map(p => [`--- Page ${p.page} ---`, '', p.text, ''].join('\n'))
    .join('\n');

  return `${header}${body}`;
}

export function buildWordHtml(sourceName: string, pages: TextPage[]): string {
  const sections = pages
    .map(
      p => `
      <div class="page" style="page-break-after: always; margin-bottom: 2rem;">
        <h2 style="font-family: Arial, sans-serif; color: #333;">Page ${p.page}</h2>
        <p style="font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(p.text)}</p>
      </div>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(sourceName)}</title>
</head>
<body>
  <h1 style="font-family: Arial, sans-serif;">${escapeHtml(sourceName)}</h1>
  <p style="font-family: Arial, sans-serif; color: #666;">Exported by CS PDF Editor · ${pages.length} page(s)</p>
  ${sections}
</body>
</html>`;
}

export function buildExcelHtml(sourceName: string, pages: TextPage[]): string {
  const rows = pages
    .map(
      p =>
        `<tr><td style="vertical-align:top;font-weight:bold;">${p.page}</td><td style="white-space:pre-wrap;">${escapeHtml(p.text)}</td></tr>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
<head><meta charset="utf-8"><title>${escapeHtml(sourceName)}</title></head>
<body>
  <table border="1" cellpadding="8" cellspacing="0" style="font-family: Arial, sans-serif; font-size: 11pt; border-collapse: collapse; width: 100%;">
    <thead><tr><th>Page</th><th>Content</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</body>
</html>`;
}

export function buildPowerPointHtml(sourceName: string, pages: TextPage[]): string {
  const slides = pages
    .map(
      (p, index) => `
      <div style="page-break-after: always; min-height: 400px; padding: 24px; border: 1px solid #ddd; margin-bottom: 16px;">
        <h2 style="font-family: Arial, sans-serif; color: #e53935;">Slide ${index + 1}</h2>
        <p style="font-family: Arial, sans-serif; font-size: 14pt; white-space: pre-wrap;">${escapeHtml(p.text)}</p>
      </div>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${escapeHtml(sourceName)}</title></head>
<body>
  <h1 style="font-family: Arial, sans-serif;">${escapeHtml(sourceName)}</h1>
  ${slides}
</body>
</html>`;
}
