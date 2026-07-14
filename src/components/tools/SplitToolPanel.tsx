'use client';

import { Button } from '@/components/ui/Button';
import { PdfPagePreview } from '@/components/tools/PdfPagePreview';
import type { PickedFile } from '@/lib/pdf/types';

type SplitMode = 'range' | 'extract';
type ExtractMode = 'all' | 'select';

type Props = {
  file: PickedFile;
  fileName: string;
  pageCount: number;
  ranges: string;
  setRanges: (v: string) => void;
  splitMode: SplitMode;
  setSplitMode: (v: SplitMode) => void;
  extractMode: ExtractMode;
  setExtractMode: (v: ExtractMode) => void;
  mergeExtracted: boolean;
  setMergeExtracted: (v: boolean) => void;
  previewPage: number;
  setPreviewPage: (v: number) => void;
  error: string | null;
  onRun: () => void;
  onReset: () => void;
};

export function SplitToolPanel({
  file,
  fileName,
  pageCount,
  ranges,
  setRanges,
  splitMode,
  setSplitMode,
  extractMode,
  setExtractMode,
  mergeExtracted,
  setMergeExtracted,
  previewPage,
  setPreviewPage,
  error,
  onRun,
  onReset,
}: Props) {
  const estimatedOutputs =
    splitMode === 'extract' && extractMode === 'all'
      ? mergeExtracted
        ? 1
        : pageCount
      : splitMode === 'extract'
        ? ranges.split(',').filter(Boolean).length || 0
        : ranges.split(',').filter(Boolean).length || 1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--text)]">{fileName}</p>
          <p className="text-xs text-[var(--text-secondary)]">{pageCount} page(s)</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="shrink-0 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          Remove file
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col items-center justify-start rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-6">
          <PdfPagePreview bytes={file.bytes} pageNumber={previewPage} />
          {pageCount > 1 ? (
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                disabled={previewPage <= 1}
                onClick={() => setPreviewPage(previewPage - 1)}
                className="rounded-lg border border-[var(--border)] px-3 py-1 text-sm disabled:opacity-40"
              >
                ←
              </button>
              <span className="text-sm text-[var(--text-secondary)]">
                {previewPage} / {pageCount}
              </span>
              <button
                type="button"
                disabled={previewPage >= pageCount}
                onClick={() => setPreviewPage(previewPage + 1)}
                className="rounded-lg border border-[var(--border)] px-3 py-1 text-sm disabled:opacity-40"
              >
                →
              </button>
            </div>
          ) : null}
        </div>

        <aside className="flex flex-col rounded-2xl border border-[var(--border)] bg-white shadow-sm">
          <div className="border-b border-[var(--border)] px-5 py-4 text-center">
            <h1 className="text-lg font-bold">Split PDF Online Free</h1>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="grid grid-cols-2 gap-3">
              <ModeCard
                active={splitMode === 'range'}
                label="Split by range"
                onClick={() => setSplitMode('range')}
              />
              <ModeCard
                active={splitMode === 'extract'}
                label="Extract pages"
                onClick={() => setSplitMode('extract')}
              />
            </div>

            {splitMode === 'extract' ? (
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  Extract mode
                </p>
                <div className="flex gap-2">
                  <TogglePill
                    active={extractMode === 'all'}
                    label="Extract all"
                    onClick={() => {
                      setExtractMode('all');
                      setRanges(`1-${pageCount}`);
                    }}
                  />
                  <TogglePill
                    active={extractMode === 'select'}
                    label="Select pages"
                    onClick={() => setExtractMode('select')}
                  />
                </div>
              </div>
            ) : null}

            {splitMode === 'range' || extractMode === 'select' ? (
              <div className="mt-5">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  {splitMode === 'range' ? 'Ranges' : 'Pages to extract'}
                </label>
                <input
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm outline-none focus:border-[var(--primary)]"
                  value={ranges}
                  onChange={e => setRanges(e.target.value)}
                  placeholder="Example: 1, 5-8"
                />
              </div>
            ) : null}

            {splitMode === 'extract' ? (
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={mergeExtracted}
                  onChange={e => setMergeExtracted(e.target.checked)}
                  className="mt-1 accent-[var(--primary)]"
                />
                <span>Merge extracted pages in one PDF file.</span>
              </label>
            ) : null}

            <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
              {splitMode === 'extract' && extractMode === 'all' && !mergeExtracted
                ? `Every page will be converted into a separate PDF file. ${pageCount} PDF(s) will be created.`
                : `Every selected page range will be converted. ${estimatedOutputs || 0} PDF(s) will be created.`}
            </div>

            {error ? (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
            ) : null}

            <div className="mt-auto pt-6">
              <Button onClick={onRun} fullWidth size="lg">
                Split PDF
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ModeCard({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'relative rounded-xl border-2 px-2 py-4 text-center text-xs font-semibold transition',
        active
          ? 'border-[var(--primary)] bg-[var(--primary-tint)] text-[var(--primary)]'
          : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-secondary)] hover:border-[var(--primary)]/40',
      ].join(' ')}
    >
      {active ? (
        <span className="absolute -top-2 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white">
          ✓
        </span>
      ) : null}
      <span className="mt-1 block text-2xl" aria-hidden>
        {label.includes('range') ? '▭|▭' : '▭↗'}
      </span>
      {label}
    </button>
  );
}

function TogglePill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex-1 rounded-full px-3 py-2 text-xs font-bold transition',
        active
          ? 'bg-[var(--primary)] text-white shadow-sm'
          : 'border border-[var(--border)] bg-white text-[var(--text)] hover:border-[var(--primary)]',
      ].join(' ')}
    >
      {label}
    </button>
  );
}
