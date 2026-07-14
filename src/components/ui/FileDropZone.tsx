'use client';

import { useCallback, useRef, useState } from 'react';
import { Button } from './Button';

type FileDropZoneProps = {
  accept?: string;
  multiple?: boolean;
  label?: string;
  hint?: string;
  onFilesSelected: (files: File[]) => void;
  className?: string;
};

export function FileDropZone({
  accept = '.pdf,application/pdf',
  multiple = true,
  label = 'Select PDF File',
  hint = 'or drop PDFs here',
  onFilesSelected,
  className,
}: FileDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList?.length) return;
      onFilesSelected(Array.from(fileList));
    },
    [onFilesSelected],
  );

  const openPicker = () => inputRef.current?.click();

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={event => {
          handleFiles(event.target.files);
          event.target.value = '';
        }}
      />

      <div
        role="button"
        tabIndex={0}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openPicker();
          }
        }}
        onClick={openPicker}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={[
          'mx-auto flex w-full max-w-xl cursor-pointer flex-col items-center rounded-3xl border-2 border-dashed px-8 py-12 text-center transition-all duration-200',
          isDragging
            ? 'scale-[1.01] border-[var(--primary)] bg-[var(--primary-tint)] shadow-[var(--shadow-md)]'
            : 'border-[var(--border)] bg-[var(--surface-alt)]/60 hover:border-[var(--primary)]/50 hover:bg-[var(--primary-tint)]/40',
        ].join(' ')}
      >
        <div
          className={[
            'mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition',
            isDragging ? 'bg-white text-[var(--primary)]' : 'bg-white text-[var(--text-secondary)] shadow-sm',
          ].join(' ')}
          aria-hidden
        >
          <UploadIcon />
        </div>

        <Button
          type="button"
          size="lg"
          className="pointer-events-none min-w-[240px]"
          tabIndex={-1}
        >
          {label}
        </Button>

        <p className="mt-4 text-sm text-[var(--text-secondary)]">{hint}</p>
        <p className="mt-2 text-xs text-[var(--text-secondary)]/80">Private — processed in your browser</p>
      </div>
    </div>
  );
}

function UploadIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 16V4M8 8l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
    </svg>
  );
}
