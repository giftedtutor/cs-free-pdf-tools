'use client';

import { useEffect, useState } from 'react';
import { getBlob } from '@/lib/storage/db';
import { PdfPagePreview } from '@/components/tools/PdfPagePreview';

type Props = {
  fileId: string;
  fileName: string;
};

type PreviewKind = 'pdf' | 'image' | 'html' | 'text' | 'loading' | 'unsupported';

function stripHtml(html: string): string {
  if (typeof DOMParser === 'undefined') {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

export function ResultPreview({ fileId, fileName }: Props) {
  const [kind, setKind] = useState<PreviewKind>('loading');
  const [url, setUrl] = useState<string | null>(null);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [textPreview, setTextPreview] = useState('');
  const [pageHint, setPageHint] = useState('');

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    (async () => {
      setKind('loading');
      const blob = await getBlob(fileId);
      if (!blob || cancelled) {
        setKind('unsupported');
        return;
      }

      const lower = fileName.toLowerCase();

      if (lower.endsWith('.pdf')) {
        const buffer = await blob.arrayBuffer();
        setPdfBytes(new Uint8Array(buffer));
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
        setKind('pdf');
        return;
      }

      if (/\.(jpe?g|png|webp|gif)$/.test(lower)) {
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
        setKind('image');
        return;
      }

      if (/\.(doc|xls|ppt|html?)$/.test(lower)) {
        const html = await blob.text();
        const pageMatches = html.match(/Page \d+|Slide \d+/gi);
        if (pageMatches?.length) {
          setPageHint(`${pageMatches.length} page(s) exported`);
        }
        objectUrl = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
        setUrl(objectUrl);
        setTextPreview(stripHtml(html).slice(0, 1200));
        setKind('html');
        return;
      }

      if (/\.(txt|csv|rtf)$/.test(lower)) {
        const text = await blob.text();
        setTextPreview(text.slice(0, 8000));
        setKind('text');
        return;
      }

      setKind('unsupported');
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [fileId, fileName]);

  if (kind === 'loading') {
    return (
      <div className="flex h-52 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] text-sm text-[var(--text-secondary)]">
        Loading preview…
      </div>
    );
  }

  if (kind === 'unsupported') {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm">
      <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">Preview</p>
        {pageHint ? <p className="mt-1 text-xs text-[var(--primary)]">{pageHint}</p> : null}
      </div>

      <div className="p-4 sm:p-5">
        {kind === 'pdf' && pdfBytes ? (
          <div className="flex justify-center">
            <PdfPagePreview bytes={pdfBytes} />
          </div>
        ) : null}

        {kind === 'pdf' && url ? (
          <iframe
            src={url}
            title={fileName}
            className="mt-4 hidden h-[min(55vh,480px)] w-full rounded-xl border border-[var(--border)] lg:block"
          />
        ) : null}

        {kind === 'image' && url ? (
          <div className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={fileName} className="max-h-[400px] max-w-full rounded-xl object-contain" />
          </div>
        ) : null}

        {kind === 'html' && url ? (
          <iframe
            src={url}
            title={fileName}
            className="h-[min(50vh,420px)] w-full rounded-xl border border-[var(--border)] bg-white"
          />
        ) : null}

        {kind === 'text' ? (
          <div className="max-h-[min(50vh,420px)] overflow-auto rounded-xl bg-[var(--surface-alt)] p-4 text-left">
            <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--text)]">
              {textPreview}
              {textPreview.length >= 8000 ? '\n\n…' : ''}
            </pre>
          </div>
        ) : null}
      </div>
    </div>
  );
}
