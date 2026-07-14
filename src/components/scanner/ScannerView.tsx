'use client';

import { useState } from 'react';
import { ScanLine } from 'lucide-react';
import { FileDropZone } from '@/components/ui/FileDropZone';
import { ProcessingOverlay } from '@/components/tools/ProcessingOverlay';
import { FinishPanel } from '@/components/tools/FinishPanel';
import { filesToPicked } from '@/lib/fileHelpers';
import * as pdf from '@/lib/pdf';
import type { PdfResult } from '@/lib/pdf/types';

export function ScannerView() {
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<PdfResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const onImages = async (files: File[]) => {
    setError(null);
    setProcessing(true);
    try {
      const picked = await filesToPicked(files);
      const images = picked.map(p => ({
        bytes: p.bytes,
        name: p.name,
        type: p.name.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
      }));
      const result = await pdf.imagesToPdf(images, undefined, { category: 'scanned' });
      setResults([result]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create PDF.');
    } finally {
      setProcessing(false);
    }
  };

  if (results.length) {
    return (
      <FinishPanel
        toolId="scanToPdf"
        toolTitle="Scan to PDF"
        results={results}
        onDone={() => setResults([])}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
      <h1 className="text-2xl font-bold sm:text-4xl">Scan to PDF Online Free</h1>
      <p className="mt-3 text-[var(--text-secondary)]">
        Capture or upload photos of documents and save them as a PDF — private, fast, and free.
      </p>

      <div className="mt-8 flex flex-col items-center">
        <span className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-[var(--primary-tint)] text-[var(--primary)]">
          <ScanLine size={48} strokeWidth={1.5} aria-hidden />
        </span>
        <FileDropZone
          accept="image/*"
          multiple
          label="Select images"
          hint="or drop photos here"
          onFilesSelected={onImages}
        />
        <p className="mt-6 text-xs text-[var(--text-secondary)]">
          Camera capture is available on mobile browsers that support it via the file picker.
        </p>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      </div>

      <ProcessingOverlay visible={processing} toolTitle="Scan to PDF" />
    </div>
  );
}
