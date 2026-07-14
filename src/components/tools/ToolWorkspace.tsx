'use client';

import { useCallback, useState } from 'react';
import { ToolIcon } from '@/components/icons/ToolIcon';
import { FileDropZone } from '@/components/ui/FileDropZone';
import { Button } from '@/components/ui/Button';
import { ProcessingOverlay } from '@/components/tools/ProcessingOverlay';
import { FinishPanel } from '@/components/tools/FinishPanel';
import { SplitToolPanel } from '@/components/tools/SplitToolPanel';
import { PromoBanner } from '@/components/layout/PromoBanner';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { ToolSeoFaq } from '@/components/seo/ToolSeoFaq';
import { filesToPicked } from '@/lib/fileHelpers';
import type { Tool, ToolId } from '@/lib/tools';
import { TOOL_COPY } from '@/lib/tools';
import type { PdfResult, PickedFile } from '@/lib/pdf/types';
import * as pdf from '@/lib/pdf';
import { formatBytes } from '@/lib/utils';

type Props = {
  tool: Tool;
};

export function ToolWorkspace({ tool }: Props) {
  const copy = TOOL_COPY[tool.id];
  const [picked, setPicked] = useState<PickedFile[]>([]);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<PdfResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [text, setText] = useState('');
  const [signature, setSignature] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ranges, setRanges] = useState('1');
  const [splitMode, setSplitMode] = useState<'range' | 'extract'>('range');
  const [extractMode, setExtractMode] = useState<'all' | 'select'>('select');
  const [mergeExtracted, setMergeExtracted] = useState(false);
  const [previewPage, setPreviewPage] = useState(1);
  const [angle, setAngle] = useState<'90' | '180' | '270'>('90');
  const [pageCount, setPageCount] = useState(0);

  const onFiles = useCallback(
    async (files: File[]) => {
      setError(null);
      setResults([]);
      const next = await filesToPicked(files);
      setPicked(next);
      setFileNames(files.map(f => f.name));
      if (next.length === 1 && tool.id !== 'merge' && tool.id !== 'jpgToPdf') {
        try {
          if (files[0].type.includes('pdf') || files[0].name.toLowerCase().endsWith('.pdf')) {
            setPageCount(await pdf.getPageCount(next[0]));
          }
        } catch {
          setPageCount(0);
        }
      }
    },
    [tool.id],
  );

  const reset = () => {
    setPicked([]);
    setFileNames([]);
    setResults([]);
    setError(null);
    setText('');
    setSignature('');
    setPassword('');
    setConfirmPassword('');
    setPageCount(0);
    setSplitMode('range');
    setExtractMode('select');
    setMergeExtracted(false);
    setPreviewPage(1);
  };

  const run = async () => {
    setError(null);
    setProcessing(true);
    try {
      const out = await executeTool(tool.id, picked, {
        text,
        signature,
        password,
        confirmPassword,
        ranges,
        angle,
        pageCount,
        splitMode,
        extractMode,
        mergeExtracted,
      });
      setResults(Array.isArray(out) ? out : [out]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setProcessing(false);
    }
  };

  if (results.length > 0) {
    return (
      <>
        <FinishPanel toolId={tool.id} toolTitle={tool.title} results={results} onDone={reset} />
        <div className="hidden lg:block">
          <PromoBanner />
        </div>
      </>
    );
  }

  if (tool.id === 'split' && picked.length === 1) {
    return (
      <>
        <SplitToolPanel
          file={picked[0]}
          fileName={fileNames[0] ?? 'document.pdf'}
          pageCount={pageCount}
          ranges={ranges}
          setRanges={setRanges}
          splitMode={splitMode}
          setSplitMode={setSplitMode}
          extractMode={extractMode}
          setExtractMode={setExtractMode}
          mergeExtracted={mergeExtracted}
          setMergeExtracted={setMergeExtracted}
          previewPage={previewPage}
          setPreviewPage={setPreviewPage}
          error={error}
          onRun={run}
          onReset={reset}
        />
        <ToolSeoFaq tool={tool} />
        <RelatedTools toolId={tool.id} />
        <ProcessingOverlay visible={processing} toolTitle={tool.title} />
      </>
    );
  }

  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6 lg:py-16">
        <h1 className="tool-hero-title text-[var(--text)]">
          {copy.headline}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text-secondary)] sm:text-lg">
          {copy.subtitle}
        </p>

        {picked.length === 0 ? (
          <div className="mt-10">
            <FileDropZone
              accept={copy.accept}
              multiple={copy.multiple}
              label={copy.cta}
              onFilesSelected={onFiles}
            />
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-lg">
            <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col items-center text-center">
                <span className="tool-card__icon mb-4 h-12 w-12">
                  <ToolIcon toolId={tool.id} size={24} />
                </span>
                {fileNames.map(name => (
                  <p key={name} className="max-w-full truncate font-semibold text-[var(--text)]">
                    {name}
                  </p>
                ))}
                {pageCount > 0 ? (
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{pageCount} page(s)</p>
                ) : null}
                {picked.length > 1 ? (
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {picked.length} files · {formatBytes(picked.reduce((s, f) => s + (f.size ?? 0), 0))}
                  </p>
                ) : picked[0]?.size ? (
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {formatBytes(picked[0].size)}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 text-left">
                <ToolOptions
                  toolId={tool.id}
                  text={text}
                  setText={setText}
                  signature={signature}
                  setSignature={setSignature}
                  password={password}
                  setPassword={setPassword}
                  confirmPassword={confirmPassword}
                  setConfirmPassword={setConfirmPassword}
                  angle={angle}
                  setAngle={setAngle}
                />
              </div>

              {error ? (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
              ) : null}

              <div className="mt-6 flex flex-col gap-3">
                <Button onClick={run} fullWidth size="lg">
                  {tool.id === 'merge' ? 'Merge PDF' : `Run ${tool.title}`}
                </Button>
                <Button variant="outline" onClick={reset} fullWidth size="lg">
                  Choose different file{copy.multiple ? 's' : ''}
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="hidden lg:block">
        <PromoBanner />
      </div>

      <ToolSeoFaq tool={tool} />
      <RelatedTools toolId={tool.id} />

      <ProcessingOverlay visible={processing} toolTitle={tool.title} />
    </>
  );
}

function ToolOptions({
  toolId,
  text,
  setText,
  signature,
  setSignature,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  angle,
  setAngle,
}: {
  toolId: ToolId;
  text: string;
  setText: (v: string) => void;
  signature: string;
  setSignature: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  confirmPassword: string;
  setConfirmPassword: (v: string) => void;
  angle: '90' | '180' | '270';
  setAngle: (v: '90' | '180' | '270') => void;
}) {
  const field =
    'mt-4 w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm outline-none focus:border-[var(--primary)]';
  const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]';

  if (toolId === 'split') {
    return null;
  }
  if (toolId === 'watermark' || toolId === 'editPdf') {
    return (
      <div className="mt-4">
        <label className={label}>{toolId === 'watermark' ? 'Watermark text' : 'Text to add'}</label>
        <input className={field} value={text} onChange={e => setText(e.target.value)} placeholder="CONFIDENTIAL" />
      </div>
    );
  }
  if (toolId === 'signPdf') {
    return (
      <div className="mt-4">
        <label className={label}>Signature</label>
        <input className={field} value={signature} onChange={e => setSignature(e.target.value)} placeholder="Your name" />
      </div>
    );
  }
  if (toolId === 'protect') {
    return (
      <div className="mt-4 space-y-3">
        <div>
          <label className={label}>Password</label>
          <input type="password" className={field} value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div>
          <label className={label}>Confirm password</label>
          <input type="password" className={field} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        </div>
      </div>
    );
  }
  if (toolId === 'rotatePdf') {
    return (
      <div className="mt-4">
        <label className={label}>Rotation</label>
        <div className="flex gap-2">
          {(['90', '180', '270'] as const).map(v => (
            <button
              key={v}
              type="button"
              onClick={() => setAngle(v)}
              className={`flex-1 rounded-xl border py-2 text-sm font-semibold ${
                angle === v
                  ? 'border-[var(--primary)] bg-[var(--primary-tint)] text-[var(--primary)]'
                  : 'border-[var(--border)]'
              }`}
            >
              {v}°
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (toolId === 'organizePdf') {
    return <p className="mt-4 text-sm text-[var(--text-secondary)]">Pages will be reversed in the output PDF.</p>;
  }
  return null;
}

function parsePageRanges(input: string, pageCount: number): number[][] {
  const groups: number[][] = [];
  const parts = input.split(',').map(s => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [a, b] = part.split('-').map(n => parseInt(n.trim(), 10));
      if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
      const indices: number[] = [];
      for (let i = Math.min(a, b); i <= Math.max(a, b); i++) {
        if (i >= 1 && i <= pageCount) indices.push(i - 1);
      }
      if (indices.length) groups.push(indices);
    } else {
      const n = parseInt(part, 10);
      if (n >= 1 && n <= pageCount) groups.push([n - 1]);
    }
  }
  return groups;
}

function buildSplitGroups(
  pageCount: number,
  opts: {
    ranges: string;
    splitMode: 'range' | 'extract';
    extractMode: 'all' | 'select';
    mergeExtracted: boolean;
  },
): number[][] {
  if (opts.splitMode === 'extract' && opts.extractMode === 'all') {
    const all = Array.from({ length: pageCount }, (_, i) => i);
    return opts.mergeExtracted ? [all] : all.map(i => [i]);
  }

  const parsed = parsePageRanges(opts.ranges, pageCount);
  if (!parsed.length) return [];

  if (opts.splitMode === 'extract' && opts.mergeExtracted) {
    return [parsed.flat()];
  }

  if (opts.splitMode === 'extract') {
    return parsed.flatMap(group => group.map(i => [i]));
  }

  return parsed;
}

async function executeTool(
  toolId: ToolId,
  picked: PickedFile[],
  opts: {
    text: string;
    signature: string;
    password: string;
    confirmPassword: string;
    ranges: string;
    angle: '90' | '180' | '270';
    pageCount: number;
    splitMode: 'range' | 'extract';
    extractMode: 'all' | 'select';
    mergeExtracted: boolean;
  },
): Promise<PdfResult | PdfResult[]> {
  const file = picked[0];
  switch (toolId) {
    case 'merge':
      if (picked.length < 2) throw new Error('Select at least two PDFs to merge.');
      return pdf.mergePdfs(picked);
    case 'split': {
      const count = await pdf.getPageCount(file);
      const groups = buildSplitGroups(count, opts);
      if (!groups.length) throw new Error('Enter valid page ranges.');
      return pdf.splitPdf(file, groups);
    }
    case 'compress':
      return pdf.compressPdf(file);
    case 'jpgToPdf':
    case 'scanToPdf': {
      const images = picked.map(p => ({
        bytes: p.bytes,
        name: p.name,
        type: p.name.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
      }));
      return pdf.imagesToPdf(images, undefined, {
        category: toolId === 'scanToPdf' ? 'scanned' : 'processed',
      });
    }
    case 'protect':
      if (!opts.password) throw new Error('Enter a password.');
      if (opts.password !== opts.confirmPassword) throw new Error('Passwords do not match.');
      return pdf.protectPdf(file, { userPassword: opts.password });
    case 'unlockPdf':
      return pdf.unlockPdf(file);
    case 'repairPdf':
      return pdf.repairPdf(file);
    case 'rotatePdf':
      return pdf.rotatePdf(file, Number(opts.angle) as 90 | 180 | 270);
    case 'watermark':
      if (!opts.text.trim()) throw new Error('Enter watermark text.');
      return pdf.addWatermark(file, opts.text.trim());
    case 'pageNumbers':
      return pdf.addPageNumbers(file);
    case 'editPdf':
      if (!opts.text.trim()) throw new Error('Enter text to add.');
      return pdf.addTextToPdf(file, opts.text.trim());
    case 'signPdf':
      if (!opts.signature.trim()) throw new Error('Enter your signature.');
      return pdf.signPdf(file, opts.signature.trim());
    case 'organizePdf': {
      const count = await pdf.getPageCount(file);
      const order = Array.from({ length: count }, (_, i) => count - 1 - i);
      return pdf.organizePdf(file, order);
    }
    case 'pdfToJpg':
      return pdf.pdfToJpg(file);
    case 'pdfToWord':
      return pdf.pdfToTextExport(file, 'doc');
    case 'pdfToPpt':
      return pdf.pdfToTextExport(file, 'ppt');
    case 'pdfToExcel':
      return pdf.pdfToTextExport(file, 'xls');
    case 'wordToPdf':
    case 'pptToPdf':
    case 'excelToPdf':
      return pdf.fileToPdf(file);
    default:
      throw new Error('Tool not supported.');
  }
}
