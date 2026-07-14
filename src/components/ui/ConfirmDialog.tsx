'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { useHydrated } from '@/lib/useHydrated';

type Props = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Yes',
  cancelLabel = 'No',
  variant = 'default',
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  const hydrated = useHydrated();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) onCancel();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, loading, onCancel]);

  if (!hydrated || !open) return null;

  const isDanger = variant === 'danger';

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={loading ? undefined : onCancel}
        aria-label="Close dialog"
        disabled={loading}
      />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
        className="relative w-full max-w-md rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-lg)] sm:p-8"
      >
        <div
          className={[
            'mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl',
            isDanger ? 'bg-red-50 text-red-600' : 'bg-[var(--primary-tint)] text-[var(--primary)]',
          ].join(' ')}
        >
          {isDanger ? <WarningIcon /> : <QuestionIcon />}
        </div>

        <h2 id="confirm-dialog-title" className="text-center text-xl font-bold tracking-tight">
          {title}
        </h2>
        <p
          id="confirm-dialog-message"
          className="mt-3 text-center text-sm leading-relaxed text-[var(--text-secondary)]"
        >
          {message}
        </p>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:grid sm:grid-cols-2">
          <Button variant="secondary" onClick={onCancel} disabled={loading} fullWidth>
            {cancelLabel}
          </Button>
          {isDanger ? (
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-full border border-red-700 bg-red-600 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Deleting…' : confirmLabel}
            </button>
          ) : (
            <Button onClick={onConfirm} disabled={loading} fullWidth>
              {loading ? 'Please wait…' : confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function WarningIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 9v5M12 17h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10.3 4.5 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M9.5 9a2.5 2.5 0 0 1 4.6-1.2c0 1.7-2.1 2.1-2.1 3.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1" fill="currentColor" />
    </svg>
  );
}
