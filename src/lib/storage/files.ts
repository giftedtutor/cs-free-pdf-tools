import { clearAllBlobs, deleteBlob, getBlob, saveBlob } from './db';
import {
  clearMeta,
  getMeta,
  markOpened as metaMarkOpened,
  registerNewFile,
  removeFromMeta,
  toggleFavorite as metaToggleFavorite,
} from './metadata';
import type { FileCategory, StoredFile, StoredFileType } from './types';

const INDEX_KEY = 'pdf-pocket-files';

const urlCache = new Map<string, string>();

function detectType(name: string): StoredFileType {
  const lower = name.toLowerCase();
  if (lower.endsWith('.pdf')) return 'pdf';
  if (lower.endsWith('.docx')) return 'docx';
  return 'other';
}

function readIndex(): StoredFile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeIndex(files: StoredFile[]): void {
  localStorage.setItem(INDEX_KEY, JSON.stringify(files));
}

function revokeUrl(id: string): void {
  const url = urlCache.get(id);
  if (url) {
    URL.revokeObjectURL(url);
    urlCache.delete(id);
  }
}

export async function listFiles(): Promise<StoredFile[]> {
  return readIndex()
    .filter(f => f.type === 'pdf' || f.name.toLowerCase().endsWith('.pdf'))
    .sort((a, b) => b.mtime - a.mtime);
}

export async function getRecentFiles(limit = 6): Promise<StoredFile[]> {
  return (await listFiles()).slice(0, limit);
}

export async function getFavoriteFiles(): Promise<StoredFile[]> {
  const meta = getMeta();
  const map = new Map((await listFiles()).map(f => [f.id, f]));
  return meta.favorites.map(id => map.get(id)).filter(Boolean) as StoredFile[];
}

export async function saveFile(
  bytes: Uint8Array,
  name: string,
  category: FileCategory = 'processed',
): Promise<StoredFile> {
  const id = crypto.randomUUID();
  const blob = new Blob([new Uint8Array(bytes)], { type: mimeForName(name) });
  await saveBlob(id, blob);

  const file: StoredFile = {
    id,
    name,
    size: bytes.byteLength,
    mtime: Date.now(),
    type: detectType(name),
    category,
  };

  const index = readIndex();
  index.unshift(file);
  writeIndex(index);
  registerNewFile(id, category);

  return file;
}

export async function deleteFile(id: string): Promise<void> {
  revokeUrl(id);
  await deleteBlob(id);
  removeFromMeta(id);
  writeIndex(readIndex().filter(f => f.id !== id));
}

export async function deleteAllData(): Promise<{ deletedFileCount: number }> {
  const files = await listFiles();
  const deletedFileCount = files.length;

  for (const file of files) {
    revokeUrl(file.id);
  }

  await clearAllBlobs();
  writeIndex([]);
  clearMeta();

  return { deletedFileCount };
}

export async function getStorageUsage(): Promise<{ fileCount: number; totalBytes: number }> {
  const files = await listFiles();
  return {
    fileCount: files.length,
    totalBytes: files.reduce((sum, file) => sum + file.size, 0),
  };
}

export function markOpened(id: string): void {
  metaMarkOpened(id);
}

export function isFavorite(id: string): boolean {
  return getMeta().favorites.includes(id);
}

export function toggleFavorite(id: string): boolean {
  return metaToggleFavorite(id);
}

export async function getFileUrl(id: string): Promise<string | null> {
  const cached = urlCache.get(id);
  if (cached) return cached;

  const blob = await getBlob(id);
  if (!blob) return null;

  const url = URL.createObjectURL(blob);
  urlCache.set(id, url);
  return url;
}

function mimeForName(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.txt')) return 'text/plain';
  if (lower.endsWith('.doc')) return 'application/msword';
  if (lower.endsWith('.xls')) return 'application/vnd.ms-excel';
  if (lower.endsWith('.ppt')) return 'application/vnd.ms-powerpoint';
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'text/html';
  return 'application/octet-stream';
}
