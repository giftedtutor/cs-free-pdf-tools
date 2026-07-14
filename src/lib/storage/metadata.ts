import type { FileCategory, MetaStore } from './types';

const META_KEY = 'pdf-pocket-meta';

const defaultMeta = (): MetaStore => ({
  favorites: [],
  opened: [],
  processed: [],
  scanned: [],
});

function readMeta(): MetaStore {
  if (typeof window === 'undefined') {
    return defaultMeta();
  }
  try {
    const raw = localStorage.getItem(META_KEY);
    if (!raw) return defaultMeta();
    return { ...defaultMeta(), ...JSON.parse(raw) };
  } catch {
    return defaultMeta();
  }
}

function writeMeta(meta: MetaStore): void {
  localStorage.setItem(META_KEY, JSON.stringify(meta));
}

export function getMeta(): MetaStore {
  return readMeta();
}

export function clearMeta(): void {
  writeMeta(defaultMeta());
}

export function markOpened(id: string): void {
  const meta = readMeta();
  meta.opened = [id, ...meta.opened.filter(p => p !== id)].slice(0, 20);
  writeMeta(meta);
}

export function isFavorite(id: string): boolean {
  return readMeta().favorites.includes(id);
}

export function toggleFavorite(id: string): boolean {
  const meta = readMeta();
  const idx = meta.favorites.indexOf(id);
  if (idx >= 0) {
    meta.favorites.splice(idx, 1);
    writeMeta(meta);
    return false;
  }
  meta.favorites.unshift(id);
  writeMeta(meta);
  return true;
}

export function markProcessed(id: string): void {
  const meta = readMeta();
  if (!meta.processed.includes(id)) {
    meta.processed.unshift(id);
    writeMeta(meta);
  }
}

export function markScanned(id: string): void {
  const meta = readMeta();
  if (!meta.scanned.includes(id)) {
    meta.scanned.unshift(id);
    writeMeta(meta);
  }
}

export function registerNewFile(id: string, category?: FileCategory): void {
  if (category === 'processed') markProcessed(id);
  if (category === 'scanned') markScanned(id);
  markOpened(id);
}

export function removeFromMeta(id: string): void {
  const meta = readMeta();
  meta.favorites = meta.favorites.filter(p => p !== id);
  meta.opened = meta.opened.filter(p => p !== id);
  meta.processed = meta.processed.filter(p => p !== id);
  meta.scanned = meta.scanned.filter(p => p !== id);
  writeMeta(meta);
}
