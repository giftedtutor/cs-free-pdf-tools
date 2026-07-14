'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  bytes: Uint8Array;
  pageNumber?: number;
  onPageCount?: (count: number) => void;
};

export function PdfPagePreview({ bytes, pageNumber = 1, onPageCount }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(false);
      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

        const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
        if (cancelled) return;

        onPageCount?.(doc.numPages);
        const page = await doc.getPage(Math.min(pageNumber, doc.numPages));
        const viewport = page.getViewport({ scale: 1 });
        const maxWidth = 420;
        const scale = Math.min(1.2, maxWidth / viewport.width);
        const scaled = page.getViewport({ scale });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.height = scaled.height;
        canvas.width = scaled.width;
        await page.render({ canvasContext: ctx, viewport: scaled }).promise;
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [bytes, pageNumber, onPageCount]);

  if (error) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-[var(--surface-alt)] text-sm text-[var(--text-secondary)]">
        Preview unavailable
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      <div className="rounded-xl border border-[var(--border)] bg-white p-3 shadow-sm">
        {loading ? (
          <div className="flex h-64 w-56 animate-pulse items-center justify-center bg-[var(--surface-alt)] text-sm text-[var(--text-secondary)]">
            Loading preview…
          </div>
        ) : (
          <canvas ref={canvasRef} className="max-h-[420px] max-w-full" />
        )}
      </div>
      <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">Page {pageNumber}</p>
    </div>
  );
}
