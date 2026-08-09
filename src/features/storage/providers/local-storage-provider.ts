import { promises as fs } from "fs";
import path from "path";
import { StorageProviderInterface, type StorageFile, type UploadOptions } from "../abstract/storage-provider";
import { env } from "@/config/env";

export class LocalStorageProvider implements StorageProviderInterface {
  private readonly basePath: string;

  constructor() {
    this.basePath = env.NODE_ENV === "production" ? "/tmp/storage" : "./storage";
    this.ensureDirectoryExists();
  }

  private async ensureDirectoryExists(): Promise<void> {
    try {
      await fs.access(this.basePath);
    } catch {
      await fs.mkdir(this.basePath, { recursive: true });
    }
  }

  private getFilePath(key: string): string {
    return path.join(this.basePath, key.replace(/^\//, ""));
  }

  async upload(options: UploadOptions): Promise<StorageFile> {
    const filePath = this.getFilePath(options.key);
    const dir = path.dirname(filePath);

    try {
      await fs.mkdir(dir, { recursive: true });

      let buffer: Buffer;
      if (Buffer.isBuffer(options.body)) {
        buffer = options.body;
      } else if (options.body instanceof Uint8Array) {
        buffer = Buffer.from(options.body);
      } else if (typeof options.body === "string") {
        buffer = Buffer.from(options.body);
      } else if (options.body instanceof ReadableStream) {
        const reader = options.body.getReader();
        const chunks: Uint8Array[] = [];
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
        }
        buffer = Buffer.concat(chunks.map(chunk => Buffer.from(chunk)));
      } else {
        buffer = Buffer.from(options.body as unknown as ArrayBuffer);
      }

      await fs.writeFile(filePath, buffer);

      const stats = await fs.stat(filePath);

      return {
        key: options.key,
        name: path.basename(filePath),
        size: stats.size,
        mimeType: options.mimeType,
        checksum: options.checksum,
        uploadedAt: new Date(),
      };
    } catch (error) {
      throw new Error(`Local storage upload failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  async download(key: string): Promise<Buffer> {
    const filePath = this.getFilePath(key);

    try {
      return await fs.readFile(filePath);
    } catch {
      throw new Error(`File not found: ${key}`);
    }
  }

  async delete(key: string): Promise<void> {
    const filePath = this.getFilePath(key);

    try {
      await fs.unlink(filePath);
    } catch {
      // File may not exist, ignore error
    }
  }

  async exists(key: string): Promise<boolean> {
    const filePath = this.getFilePath(key);

    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async getMetadata(key: string): Promise<StorageFile | null> {
    const filePath = this.getFilePath(key);

    try {
      const stats = await fs.stat(filePath);

      return {
        key,
        name: path.basename(filePath),
        size: stats.size,
        mimeType: "application/octet-stream",
        uploadedAt: stats.birthtime || new Date(),
      };
    } catch {
      return null;
    }
  }

  async createSignedUrl(key: string, _options: { expiresIn: number }): Promise<string> {
    const filePath = this.getFilePath(key);

    try {
      await fs.access(filePath);
      return `file://${filePath}`;
    } catch {
      throw new Error(`File not found: ${key}`);
    }
  }
}
