'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getFileUrl,
  isFavorite,
  listFiles,
  markOpened,
  toggleFavorite,
} from '@/lib/storage/files';
import { downloadFileById } from '@/lib/fileHelpers';

type Props = { fileId: string };

export function PdfViewer({ fileId }: Props) {
  const [url, setUrl] = useState<string | null>(null);
  const [name, setName] = useState('Document');
  const [error, setError] = useState<string | null>(null);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    (async () => {
      const files = await listFiles();
      const file = files.find(f => f.id === fileId);
      if (!file) {
        setError('File not found.');
        return;
      }
      setName(file.name);
      setFavorited(isFavorite(fileId));
      markOpened(fileId);
      const fileUrl = await getFileUrl(fileId);
      if (!fileUrl) {
        setError('Could not load this file.');
        return;
      }
      setUrl(fileUrl);
    })();
  }, [fileId]);

  const onToggleFavorite = useCallback(() => {
    setFavorited(toggleFavorite(fileId));
  }, [fileId]);

  return (
    <div className="flex min-h-[70vh] flex-col">
      <header className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3 sm:gap-4">
        <Link href="/files" className="text-[var(--primary)]" aria-label="Back">
          ←
        </Link>
        <h1 className="min-w-0 flex-1 truncate font-semibold">{name}</h1>
        <button
          type="button"
          onClick={onToggleFavorite}
          className={[
            'inline-flex h-9 w-9 items-center justify-center rounded-full border transition',
            favorited
              ? 'border-amber-300 bg-amber-50 text-amber-500'
              : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-amber-300 hover:text-amber-500',
          ].join(' ')}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={favorited}
        >
          <StarIcon filled={favorited} />
        </button>
        <button
          type="button"
          onClick={() => downloadFileById(fileId, name)}
          className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-bold text-white"
        >
          Download
        </button>
      </header>

      {error ? (
        <p className="p-8 text-center text-[var(--text-secondary)]">{error}</p>
      ) : url ? (
        <iframe src={url} title={name} className="min-h-[70vh] flex-1 w-full border-0" />
      ) : (
        <p className="p-8 text-center text-[var(--text-secondary)]">Loading…</p>
      )}
    </div>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3.5z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
