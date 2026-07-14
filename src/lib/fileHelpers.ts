import type { PickedFile } from '@/lib/pdf/types';

export async function fileToPicked(file: File): Promise<PickedFile> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  return { bytes, name: file.name, size: file.size };
}

export async function filesToPicked(files: File[]): Promise<PickedFile[]> {
  return Promise.all(files.map(fileToPicked));
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export async function downloadFileById(id: string, name: string) {
  const { getBlob } = await import('@/lib/storage/db');
  const blob = await getBlob(id);
  if (blob) downloadBlob(blob, name);
}

export async function shareFileById(id: string, name: string) {
  const { getBlob } = await import('@/lib/storage/db');
  const blob = await getBlob(id);
  if (!blob) return;
  if (navigator.share && navigator.canShare?.({ files: [new File([blob], name)] })) {
    await navigator.share({ files: [new File([blob], name, { type: blob.type })], title: name });
  } else {
    downloadBlob(blob, name);
  }
}
