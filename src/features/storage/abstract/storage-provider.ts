export type StorageProvider = "local" | "r2" | "s3";

export interface StorageFile {
  key: string;
  name: string;
  size: number;
  mimeType: string;
  checksum?: string;
  uploadedAt: Date;
}

export interface SignedUrlOptions {
  expiresIn: number;
  method?: string;
}

export interface UploadOptions {
  key: string;
  body: Buffer | Uint8Array | ReadableStream;
  mimeType: string;
  size: number;
  checksum?: string;
}

export interface StorageProviderInterface {
  upload(options: UploadOptions): Promise<StorageFile>;
  download(key: string): Promise<Buffer>;
  delete(key: string): Promise<void>;
  exists(key: string): Promise<boolean>;
  getMetadata(key: string): Promise<StorageFile | null>;
  createSignedUrl(key: string, options: SignedUrlOptions): Promise<string>;
}
