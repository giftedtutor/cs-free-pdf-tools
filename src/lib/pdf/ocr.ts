import type { PDFPageProxy } from 'pdfjs-dist';
import type { Worker } from 'tesseract.js';

const OCR_SCALE = 2;

export async function createOcrWorker(): Promise<Worker> {
  const { createWorker } = await import('tesseract.js');
  return createWorker('eng', 1, { logger: () => {} });
}

export async function recognizePdfPageWithWorker(
  worker: Worker,
  page: PDFPageProxy,
  scale = OCR_SCALE,
): Promise<string> {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  const width = Math.floor(viewport.width);
  const height = Math.floor(viewport.height);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not prepare page image for OCR.');
  }

  await page.render({ canvasContext: ctx, viewport }).promise;

  const {
    data: { text },
  } = await worker.recognize(canvas);

  return text.replace(/\s+/g, ' ').trim();
}
