'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, FolderOpen, HardDrive, Star, Trash2 } from 'lucide-react';
import { deleteFile, isFavorite, listFiles, toggleFavorite } from '@/lib/storage/files';
import type { StoredFile } from '@/lib/storage/types';
import { useHydrated } from '@/lib/useHydrated';
import { formatBytes } from '@/lib/utils';

export function FilesView() {
  const [files, setFiles] = useState<StoredFile[]>([]);
  const hydrated = useHydrated();

  const load = useCallback(async () => {
    setFiles(await listFiles());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id: string) => {
    if (!confirm('Delete this file?')) return;
    await deleteFile(id);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:py-8">
      <div className="mb-4 grid grid-cols-3 gap-2 sm:mb-6 sm:gap-3">
        <FolderCard icon={HardDrive} label="Internal Storage" count={files.length} />
        <FolderCard icon={Download} label="Downloads" count={files.length} />
        <FolderCard icon={FolderOpen} label="Processed" count={files.length} />
      </div>

      <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-[var(--text-secondary)]">
        All saved PDFs
      </h2>

      {!files.length ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-[var(--border)] bg-white py-16 text-center">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--primary-tint)] text-[var(--primary)]">
            <FolderOpen size={32} aria-hidden />
          </span>
          <p className="text-sm text-[var(--text-secondary)]">No files saved yet.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {files.map(file => {
            const favorited = hydrated && isFavorite(file.id);

            return (
            <li
              key={file.id}
              className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-white px-4 py-3"
            >
              <span className="tool-card__icon h-9 w-9 shrink-0">
                <FolderOpen size={18} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <Link href={`/viewer/${file.id}`} className="block truncate font-semibold hover:text-[var(--primary)]">
                  {file.name}
                </Link>
                <p className="text-xs text-[var(--text-secondary)]">{formatBytes(file.size)}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  toggleFavorite(file.id);
                  load();
                }}
                className={[
                  'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition',
                  favorited
                    ? 'border-amber-300 bg-amber-50 text-amber-500'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-amber-300 hover:text-amber-500',
                ].join(' ')}
                aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Star size={16} fill={favorited ? 'currentColor' : 'none'} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => remove(file.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
              >
                <Trash2 size={14} aria-hidden />
                Delete
              </button>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FolderCard({
  icon: Icon,
  label,
  count,
}: {
  icon: typeof HardDrive;
  label: string;
  count: number;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-white p-2.5 sm:rounded-xl sm:p-4">
      <span className="tool-card__icon mb-2 h-10 w-10 sm:h-12 sm:w-12">
        <Icon size={22} aria-hidden />
      </span>
      <span className="text-center text-[10px] font-semibold leading-tight sm:text-xs">{label}</span>
      <span className="mt-0.5 text-sm font-bold text-[var(--primary)] sm:mt-1 sm:text-lg">{count}</span>
    </div>
  );
}
