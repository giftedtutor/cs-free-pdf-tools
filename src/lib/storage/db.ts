import { createStore, del, get, set, clear } from 'idb-keyval';

const blobStore = createStore('pdf-pocket-db', 'blobs');

export async function saveBlob(id: string, blob: Blob): Promise<void> {
  await set(id, blob, blobStore);
}

export async function getBlob(id: string): Promise<Blob | undefined> {
  return get<Blob>(id, blobStore);
}

export async function deleteBlob(id: string): Promise<void> {
  await del(id, blobStore);
}

export async function clearAllBlobs(): Promise<void> {
  await clear(blobStore);
}
