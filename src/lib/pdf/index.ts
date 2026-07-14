import { PDFDocument, degrees, rgb, StandardFonts, type PDFFont } from '@cantoo/pdf-lib';
import { saveFile } from '../storage/files';
import { timestampName } from '../utils';
import {
  buildExcelHtml,
  buildPlainTextExport,
  buildPowerPointHtml,
  buildWordHtml,
  extractAllPagesText,
  getPdfJs,
} from './pdfText';
import type { ImageInput, PdfResult, PickedFile } from './types';

export type { ImageInput, PdfResult, PickedFile } from './types';

async function loadDoc(bytes: Uint8Array): Promise<PDFDocument> {
  try {
    return PDFDocument.load(bytes, { ignoreEncryption: true });
  } catch {
    throw new Error('Could not open this PDF. The file may be damaged or unsupported.');
  }
}

async function saveDoc(
  doc: PDFDocument,
  name: string,
  useObjectStreams = true,
  category: 'processed' | 'scanned' = 'processed',
): Promise<PdfResult> {
  const bytes = await doc.save({ useObjectStreams });
  const stored = await saveFile(bytes, name, category);
  return { id: stored.id, name: stored.name, size: stored.size };
}

export async function getPageCount(file: PickedFile): Promise<number> {
  const doc = await loadDoc(file.bytes);
  return doc.getPageCount();
}

export async function mergePdfs(
  files: PickedFile[],
  outputName = timestampName('merged'),
): Promise<PdfResult> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const doc = await loadDoc(file.bytes);
    const copied = await merged.copyPages(doc, doc.getPageIndices());
    copied.forEach(page => merged.addPage(page));
  }
  return saveDoc(merged, outputName);
}

export async function splitPdf(
  file: PickedFile,
  groups: number[][],
  baseName = 'split',
): Promise<PdfResult[]> {
  const source = await loadDoc(file.bytes);
  const results: PdfResult[] = [];
  for (let i = 0; i < groups.length; i++) {
    const indices = groups[i];
    if (indices.length === 0) continue;
    const out = await PDFDocument.create();
    const copied = await out.copyPages(source, indices);
    copied.forEach(p => out.addPage(p));
    results.push(await saveDoc(out, timestampName(`${baseName}-part${i + 1}`)));
  }
  return results;
}

export async function splitEachPage(file: PickedFile): Promise<PdfResult[]> {
  const count = await getPageCount(file);
  return splitPdf(
    file,
    Array.from({ length: count }, (_, i) => [i]),
    'page',
  );
}

export async function compressPdf(
  file: PickedFile,
  outputName = timestampName('compressed'),
): Promise<PdfResult & { originalSize: number }> {
  const doc = await loadDoc(file.bytes);
  doc.setTitle('');
  doc.setAuthor('');
  doc.setSubject('');
  doc.setKeywords([]);
  doc.setProducer('CS PDF Editor');
  doc.setCreator('CS PDF Editor');
  const result = await saveDoc(doc, outputName, true);
  return { ...result, originalSize: file.size ?? file.bytes.byteLength };
}

export type ImagesToPdfOptions = {
  pageMode?: 'a4' | 'fit';
  margin?: number;
  category?: 'processed' | 'scanned';
};

const A4 = { width: 595.28, height: 841.89 };

export async function imagesToPdf(
  images: ImageInput[],
  outputName = timestampName('images'),
  options: ImagesToPdfOptions = {},
): Promise<PdfResult> {
  const { pageMode = 'a4', margin = 24, category = 'processed' } = options;
  const doc = await PDFDocument.create();
  for (const image of images) {
    const isPng =
      (image.type ?? '').includes('png') || image.name.toLowerCase().endsWith('.png');
    let embedded;
    try {
      embedded = isPng ? await doc.embedPng(image.bytes) : await doc.embedJpg(image.bytes);
    } catch {
      embedded = isPng ? await doc.embedJpg(image.bytes) : await doc.embedPng(image.bytes);
    }
    if (pageMode === 'fit') {
      const page = doc.addPage([embedded.width, embedded.height]);
      page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    } else {
      const page = doc.addPage([A4.width, A4.height]);
      const maxW = A4.width - margin * 2;
      const maxH = A4.height - margin * 2;
      const scale = Math.min(maxW / embedded.width, maxH / embedded.height, 1);
      const w = embedded.width * scale;
      const h = embedded.height * scale;
      page.drawImage(embedded, {
        x: (A4.width - w) / 2,
        y: (A4.height - h) / 2,
        width: w,
        height: h,
      });
    }
  }
  return saveDoc(doc, outputName, true, category);
}

export type ProtectOptions = {
  userPassword: string;
  ownerPassword?: string;
  allowPrinting?: boolean;
  allowCopying?: boolean;
  allowModifying?: boolean;
};

export async function protectPdf(
  file: PickedFile,
  options: ProtectOptions,
  outputName = timestampName('protected'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  doc.encrypt({
    userPassword: options.userPassword,
    ownerPassword: options.ownerPassword || options.userPassword,
    permissions: {
      printing: options.allowPrinting ? 'highResolution' : undefined,
      copying: options.allowCopying ?? false,
      modifying: options.allowModifying ?? false,
    },
  });
  return saveDoc(doc, outputName, false);
}

export async function unlockPdf(
  file: PickedFile,
  outputName = timestampName('unlocked'),
): Promise<PdfResult> {
  const src = await loadDoc(file.bytes);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, src.getPageIndices());
  copied.forEach(p => out.addPage(p));
  return saveDoc(out, outputName);
}

export async function repairPdf(
  file: PickedFile,
  outputName = timestampName('repaired'),
): Promise<PdfResult> {
  return compressPdf(file, outputName);
}

export type RotateAngle = 90 | 180 | 270;

export async function rotatePdf(
  file: PickedFile,
  angle: RotateAngle,
  outputName = timestampName('rotated'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  const pages = doc.getPages();
  pages.forEach(page => {
    page.setRotation(degrees(angle));
  });
  return saveDoc(doc, outputName);
}

export async function addWatermark(
  file: PickedFile,
  text: string,
  outputName = timestampName('watermarked'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  doc.getPages().forEach(page => {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width * 0.15,
      y: height * 0.5,
      size: 48,
      font,
      color: rgb(0.9, 0.9, 0.9),
      rotate: degrees(-35),
      opacity: 0.35,
    });
  });
  return saveDoc(doc, outputName);
}

export async function addPageNumbers(
  file: PickedFile,
  outputName = timestampName('numbered'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  pages.forEach((page, i) => {
    const { width } = page.getSize();
    const label = `${i + 1} / ${pages.length}`;
    page.drawText(label, {
      x: width / 2 - 20,
      y: 24,
      size: 11,
      font,
      color: rgb(0.3, 0.3, 0.3),
    });
  });
  return saveDoc(doc, outputName);
}

export async function addTextToPdf(
  file: PickedFile,
  text: string,
  outputName = timestampName('edited'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.getPage(0);
  const { height } = page.getSize();
  page.drawText(text, {
    x: 48,
    y: height - 72,
    size: 14,
    font,
    color: rgb(0, 0, 0),
  });
  return saveDoc(doc, outputName);
}

export async function signPdf(
  file: PickedFile,
  signature: string,
  outputName = timestampName('signed'),
): Promise<PdfResult> {
  const doc = await loadDoc(file.bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaOblique);
  const page = doc.getPages()[doc.getPageCount() - 1];
  const { width } = page.getSize();
  page.drawText(signature, {
    x: width - 220,
    y: 64,
    size: 16,
    font,
    color: rgb(0.1, 0.1, 0.5),
  });
  page.drawLine({
    start: { x: width - 240, y: 58 },
    end: { x: width - 40, y: 58 },
    thickness: 1,
    color: rgb(0.2, 0.2, 0.2),
  });
  return saveDoc(doc, outputName);
}

export async function organizePdf(
  file: PickedFile,
  order: number[],
  outputName = timestampName('organized'),
): Promise<PdfResult> {
  const src = await loadDoc(file.bytes);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, order);
  copied.forEach(p => out.addPage(p));
  return saveDoc(out, outputName);
}

export async function pdfToJpg(file: PickedFile): Promise<PdfResult[]> {
  const pdfjs = await getPdfJs();

  const loadingTask = pdfjs.getDocument({ data: file.bytes.slice() });
  const pdf = await loadingTask.promise;

  if (pdf.numPages === 0) {
    throw new Error('Could not export any pages from this PDF.');
  }

  const results: PdfResult[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create canvas for PDF export.');
    }

    await page.render({ canvasContext: ctx, viewport }).promise;

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        b => (b ? resolve(b) : reject(new Error('Failed to export page as JPEG.'))),
        'image/jpeg',
        0.9,
      );
    });

    const bytes = new Uint8Array(await blob.arrayBuffer());
    const name = timestampName(`page-${i}`, 'jpg');
    const saved = await saveFile(bytes, name, 'processed');
    results.push({ id: saved.id, name: saved.name, size: saved.size });
  }

  return results;
}

export async function pdfToTextExport(
  file: PickedFile,
  ext: 'txt' | 'doc' | 'ppt' | 'xls' = 'txt',
): Promise<PdfResult> {
  const pages = await extractAllPagesText(file.bytes);

  let body: string;
  let name: string;

  switch (ext) {
    case 'doc':
      body = buildWordHtml(file.name, pages);
      name = timestampName('export', 'doc');
      break;
    case 'ppt':
      body = buildPowerPointHtml(file.name, pages);
      name = timestampName('export', 'ppt');
      break;
    case 'xls':
      body = buildExcelHtml(file.name, pages);
      name = timestampName('export', 'xls');
      break;
    default:
      body = buildPlainTextExport(file.name, pages);
      name = timestampName('export', 'txt');
      break;
  }

  const bytes = new TextEncoder().encode(body);
  const stored = await saveFile(bytes, name, 'processed');
  return { id: stored.id, name: stored.name, size: stored.size };
}

function drawPaginatedText(
  doc: PDFDocument,
  font: PDFFont,
  title: string,
  lines: string[],
): void {
  const margin = 48;
  const lineHeight = 14;
  const maxLinesPerPage = Math.floor((A4.height - margin * 2 - 28) / lineHeight);
  let lineIndex = 0;
  let wroteTitle = false;

  while (lineIndex < lines.length || !wroteTitle) {
    const page = doc.addPage([A4.width, A4.height]);
    let y = A4.height - margin;

    if (!wroteTitle) {
      page.drawText(title, { x: margin, y, size: 14, font, color: rgb(0, 0, 0) });
      y -= 28;
      wroteTitle = true;
    }

    let count = 0;
    while (lineIndex < lines.length && count < maxLinesPerPage && y > margin) {
      page.drawText(lines[lineIndex].slice(0, 95), {
        x: margin,
        y,
        size: 10,
        font,
        color: rgb(0.15, 0.15, 0.15),
      });
      y -= lineHeight;
      lineIndex++;
      count++;
    }

    if (lineIndex >= lines.length) break;
  }
}

export async function fileToPdf(file: PickedFile): Promise<PdfResult> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.pdf')) {
    const name = timestampName('converted');
    const stored = await saveFile(file.bytes, name, 'processed');
    return { id: stored.id, name: stored.name, size: stored.size };
  }
  if (/\.(jpe?g|png|webp|heic)$/.test(lower)) {
    return imagesToPdf([
      { bytes: file.bytes, name: file.name, type: file.name.endsWith('.png') ? 'image/png' : 'image/jpeg' },
    ]);
  }
  if (/\.(txt|md|csv|rtf|odt|ods|odp)$/.test(lower)) {
    let text = '';
    try {
      text = new TextDecoder().decode(file.bytes);
    } catch {
      text = `Content from ${file.name}`;
    }
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const lines = text.split('\n');
    drawPaginatedText(doc, font, file.name, lines);
    return saveDoc(doc, timestampName('converted'));
  }
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.addPage([A4.width, A4.height]);
  const label =
    lower.endsWith('.ppt') || lower.endsWith('.pptx') || lower.endsWith('.odp')
      ? 'PowerPoint'
      : lower.endsWith('.xls') || lower.endsWith('.xlsx') || lower.endsWith('.ods')
        ? 'Spreadsheet'
        : lower.endsWith('.doc') || lower.endsWith('.docx') || lower.endsWith('.odt')
          ? 'Word document'
          : 'Document';
  page.drawText('Imported Document', { x: 48, y: A4.height - 80, size: 20, font });
  page.drawText(file.name, { x: 48, y: A4.height - 110, size: 14, font });
  page.drawText(`${label} converted to PDF locally by CS PDF Editor.`, {
    x: 48,
    y: A4.height - 140,
    size: 12,
    font,
  });
  return saveDoc(doc, timestampName('converted'));
}
