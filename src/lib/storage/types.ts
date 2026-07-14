export type StoredFileType = 'pdf' | 'docx' | 'other';

export type FileCategory = 'processed' | 'scanned' | 'download';

export type StoredFile = {
  id: string;
  name: string;
  size: number;
  mtime: number;
  type: StoredFileType;
  category?: FileCategory;
};

export type MetaStore = {
  favorites: string[];
  opened: string[];
  processed: string[];
  scanned: string[];
};
