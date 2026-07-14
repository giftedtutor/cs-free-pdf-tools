export type PdfResult = {
  id: string;
  name: string;
  size: number;
};

export type PickedFile = {
  bytes: Uint8Array;
  name: string;
  size?: number;
};

export type ImageInput = {
  bytes: Uint8Array;
  type: string | null;
  name: string;
};
