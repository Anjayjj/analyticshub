import { randomUUID } from "crypto";
import path from "path";
import { getStorageProvider } from "./storage-factory";
import { prisma } from "@/config/db";
import type { StorageFile, UploadOptions } from "../abstract/storage-provider";

export class StorageService {
  private static provider = getStorageProvider();

  static generateStorageKey(productId: string, versionId?: string, filename?: string): string {
    const id = randomUUID();
    const ext = filename ? path.extname(filename) : "";
    const versionSegment = versionId ? `versions/${versionId}` : "products";
    return `products/${productId}/${versionSegment}/files/${id}${ext}`;
  }

  static async uploadFile(
    productId: string,
    buffer: Buffer,
    filename: string,
    mimeType: string,
    versionId?: string
  ): Promise<StorageFile> {
    const storageKey = this.generateStorageKey(productId, versionId, filename);
    const checksum = this.calculateChecksum(buffer);

    const options: UploadOptions = {
      key: storageKey,
      body: buffer,
      mimeType,
      size: buffer.length,
      checksum,
    };

    const file = await this.provider.upload(options);

    return {
      ...file,
      checksum,
    };
  }

  static async deleteFile(storageKey: string): Promise<void> {
    await this.provider.delete(storageKey);
  }

  static async getFile(storageKey: string): Promise<Buffer | null> {
    try {
      return await this.provider.download(storageKey);
    } catch {
      return null;
    }
  }

  static async fileExists(storageKey: string): Promise<boolean> {
    return this.provider.exists(storageKey);
  }

  static async getFileMetadata(storageKey: string): Promise<StorageFile | null> {
    return this.provider.getMetadata(storageKey);
  }

  static async createSignedUrl(storageKey: string, expiresIn: number = 3600): Promise<string> {
    return this.provider.createSignedUrl(storageKey, { expiresIn });
  }

  static calculateChecksum(buffer: Buffer): string {
    return buffer.toString("hex");
  }

  static validateFileType(filename: string, allowedTypes: string[]): boolean {
    const ext = path.extname(filename).toLowerCase().replace(".", "");
    return allowedTypes.includes(ext);
  }

  static validateFileSize(size: number, maxSize: number): boolean {
    return size <= maxSize;
  }

  static getFileExtension(filename: string): string {
    return path.extname(filename).toLowerCase().replace(".", "");
  }
}
