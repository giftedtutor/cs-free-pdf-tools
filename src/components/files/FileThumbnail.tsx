'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { getBlob } from '@/lib/storage/db';

type Props = {
  fileId: string;
  fileName: string;
  className?: string;
};

type Kind = 'loading' | 'pdf' | 'image' | 'html' | 'fallback';

export function FileThumbnail({ fileId, fileName, className = '' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [kind, setKind] = useState<Kind>('loading');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [htmlUrl, setHtmlUrl] = useState<string | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    let objectUrl: string | null = null;

    (async () => {
      setKind('loading');
      setImageUrl(null);
      setHtmlUrl(null);

      const blob = await getBlob(fileId);
      if (!blob || cancelled) {
        setKind('fallback');
        return;
      }

      const lower = fileName.toLowerCase();

      if (lower.endsWith('.pdf')) {
        try {
          const bytes = new Uint8Array(await blob.arrayBuffer());
          const pdfjs = await import('pdfjs-dist');
          pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

          const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
          if (cancelled) return;

          const page = await doc.getPage(1);
          const viewport = page.getViewport({ scale: 1 });
          const targetWidth = 200;
          const scale = targetWidth / viewport.width;
          const scaled = page.getViewport({ scale });

          const canvas = canvasRef.current;
          if (!canvas || cancelled) return;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setKind('fallback');
            return;
          }

          canvas.width = scaled.width;
          canvas.height = scaled.height;
          await page.render({ canvasContext: ctx, viewport: scaled }).promise;

          if (!cancelled) setKind('pdf');
        } catch {
          if (!cancelled) setKind('fallback');
        }
        return;
      }

      if (/\.(jpe?g|png|webp|gif)$/.test(lower)) {
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
        setKind('image');
        return;
      }

      if (/\.(doc|xls|ppt|html?)$/.test(lower)) {
        const html = await blob.text();
        objectUrl = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
        setHtmlUrl(objectUrl);
        setKind('html');
        return;
      }

      setKind('fallback');
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [visible, fileId, fileName]);

  return (
    <div
      ref={rootRef}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-white ${className}`}
      role="img"
      aria-label={`Preview of ${fileName}`}
    >
      {kind === 'loading' || !visible ? (
        <div className="absolute inset-0 animate-pulse bg-[var(--surface-alt)]" aria-hidden />
      ) : null}

      <canvas
        ref={canvasRef}
        className={`h-full w-full object-contain ${kind === 'pdf' ? 'block' : 'hidden'}`}
      />

      {kind === 'image' && imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="" className="h-full w-full object-cover object-top" />
      ) : null}

      {kind === 'html' && htmlUrl ? (
        <iframe
          src={htmlUrl}
          title={fileName}
          className="pointer-events-none absolute left-0 top-0 h-[500%] w-[500%] origin-top-left scale-[0.2] border-0 bg-white"
        />
      ) : null}

      {kind === 'fallback' ? (
        <FileText size={28} className="text-[var(--primary)] opacity-60" aria-hidden />
      ) : null}
    </div>
  );
}
