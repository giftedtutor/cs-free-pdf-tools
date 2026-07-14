'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ResultPreview } from '@/components/tools/ResultPreview';
import { downloadFileById, shareFileById } from '@/lib/fileHelpers';
import { getFinishCopy } from '@/lib/finishCopy';
import { formatBytes } from '@/lib/utils';
import type { PdfResult } from '@/lib/pdf/types';
import type { ToolId } from '@/lib/tools';

type FinishPanelProps = {
  toolId: ToolId;
  toolTitle: string;
  results: PdfResult[];
  onDone: () => void;
};

export function FinishPanel({ toolId, toolTitle, results, onDone }: FinishPanelProps) {
  const primary = results[0];
  const copy = getFinishCopy(toolId, toolTitle, primary?.name);
  const totalSize = results.reduce((sum, r) => sum + r.size, 0);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const downloadAll = async () => {
    for (const r of results) {
      await downloadFileById(r.id, r.name);
    }
  };

  const shareFirst = async () => {
    if (primary) await shareFileById(primary.id, primary.name);
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--primary-tint)] text-[var(--accent)]">
            <CheckCircle2 size={48} strokeWidth={1.5} aria-hidden />
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{copy.headline}</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">{copy.subtitle}</p>
        </div>

        {primary ? (
          <div className="mt-8">
            <ResultPreview fileId={primary.id} fileName={primary.name} />
          </div>
        ) : null}

        <div className="mt-6 rounded-xl bg-[var(--surface-alt)] px-4 py-3 text-center text-sm">
          <p className="truncate font-semibold text-[var(--text)]">{primary?.name}</p>
          <p className="mt-1 text-[var(--text-secondary)]">
            {formatBytes(totalSize)}
            {results.length > 1 ? ` · ${results.length} files` : ''}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Button onClick={downloadAll} fullWidth size="lg">
            <Download size={18} aria-hidden />
            {copy.downloadLabel}
          </Button>

          {canShare ? (
            <Button variant="outline" onClick={shareFirst} fullWidth size="lg">
              <Share2 size={18} aria-hidden />
              Share File
            </Button>
          ) : null}

          <Button variant="outline" onClick={onDone} fullWidth size="lg">
            Process another file
          </Button>
        </div>

        {results.length > 1 ? (
          <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
              All output files
            </p>
            {results.map(r => (
              <li
                key={r.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-sm"
              >
                <button
                  type="button"
                  onClick={() => downloadFileById(r.id, r.name)}
                  className="min-w-0 flex-1 truncate text-left font-medium text-[var(--primary)] hover:underline"
                >
                  {r.name}
                </button>
                <span className="shrink-0 text-[var(--text-secondary)]">{formatBytes(r.size)}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
