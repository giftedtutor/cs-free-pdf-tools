'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { FileThumbnail } from '@/components/files/FileThumbnail';
import { useHydrated } from '@/lib/useHydrated';
import {
  getFavoriteFiles,
  getRecentFiles,
  isFavorite,
  markOpened,
  toggleFavorite,
} from '@/lib/storage/files';
import type { StoredFile } from '@/lib/storage/types';
import { formatBytes } from '@/lib/utils';

export function HomeRecentFiles() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<'device' | 'opened'>('device');
  const [recent, setRecent] = useState<StoredFile[]>([]);
  const [favorites, setFavorites] = useState<StoredFile[]>([]);

  const load = useCallback(async () => {
    setRecent(await getRecentFiles(6));
    setFavorites(await getFavoriteFiles());
  }, []);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (cancelled) return;
      setReady(true);
      void load();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1800 });
    } else {
      timer = setTimeout(start, 400);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [load, tab]);

  if (!ready) {
    return (
      <div aria-busy="true" aria-live="polite">
        <h2 className="text-lg font-bold lg:text-2xl">Recent Files</h2>
        <p className="mt-3 rounded-xl border border-dashed border-[var(--border)] bg-white px-4 py-10 text-center text-sm text-[var(--text-secondary)]">
          Loading your local files…
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold lg:text-2xl">Recent Files</h2>
          <p className="mt-1 hidden text-sm text-[var(--text-secondary)] lg:block">
            Pick up where you left off.
          </p>
        </div>
        <div
          className="flex rounded-lg bg-[var(--surface-alt)] p-1 text-xs font-semibold lg:hidden"
          role="tablist"
          aria-label="Recent files filter"
        >
          {(['device', 'opened'] as const).map(t => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`min-h-9 rounded-md px-3 py-1.5 capitalize ${
                tab === t
                  ? 'bg-white text-[var(--primary)] shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <FileGrid
        files={recent}
        empty="No PDFs yet — run a tool to create your first file."
        onOpen={id => markOpened(id)}
        onFavoriteToggle={load}
      />

      <h2 className="mb-1 mt-10 text-lg font-bold lg:text-2xl">Favorites</h2>
      <p className="mb-4 hidden text-sm text-[var(--text-secondary)] lg:block">
        Tap the star on any file in the viewer or Files page to save it here.
      </p>
      <FileGrid
        files={favorites}
        empty="No favorites yet — tap the star on a file to add it here."
        onOpen={id => markOpened(id)}
        onFavoriteToggle={load}
      />
    </>
  );
}

function FileGrid({
  files,
  empty,
  onOpen,
  onFavoriteToggle,
}: {
  files: StoredFile[];
  empty: string;
  onOpen: (id: string) => void;
  onFavoriteToggle?: () => void;
}) {
  const hydrated = useHydrated();

  if (!files.length) {
    return (
      <p className="rounded-xl border border-dashed border-[var(--border)] bg-white px-4 py-10 text-center text-sm text-[var(--text-secondary)]">
        {empty}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {files.map(file => {
        const favorited = hydrated && isFavorite(file.id);

        return (
          <div
            key={file.id}
            className="group relative rounded-xl border border-[var(--border)] bg-white p-3 transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-[var(--shadow-md)]"
          >
            <button
              type="button"
              onClick={() => {
                toggleFavorite(file.id);
                onFavoriteToggle?.();
              }}
              className={[
                'absolute right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-white/95 shadow-sm transition',
                favorited
                  ? 'border-amber-300 text-amber-600'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-amber-300 hover:text-amber-600',
              ].join(' ')}
              aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star size={14} fill={favorited ? 'currentColor' : 'none'} aria-hidden />
            </button>

            <Link href={`/viewer/${file.id}`} prefetch={false} onClick={() => onOpen(file.id)} className="block">
              <div className="mb-2 aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] transition group-hover:border-[var(--primary)]">
                <FileThumbnail fileId={file.id} fileName={file.name} />
              </div>
              <p className="truncate text-xs font-semibold">{file.name}</p>
              <p className="text-[10px] text-[var(--text-secondary)]">{formatBytes(file.size)}</p>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
