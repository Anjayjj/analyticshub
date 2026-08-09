import { StorageProviderInterface, type StorageFile, type UploadOptions, type SignedUrlOptions } from "../abstract/storage-provider";
import { env } from "@/config/env";

export class R2StorageProvider implements StorageProviderInterface {
  private readonly accountId: string;
  private readonly accessKeyId: string;
  private readonly secretAccessKey: string;
  private readonly bucketName: string;
  private readonly publicUrl: string;

  constructor() {
    this.accountId = env.R2_ACCOUNT_ID;
    this.accessKeyId = env.R2_ACCESS_KEY_ID;
    this.secretAccessKey = env.R2_SECRET_ACCESS_KEY;
    this.bucketName = env.R2_BUCKET_NAME;
    this.publicUrl = env.R2_PUBLIC_URL;
  }

  private getBaseUrl(): string {
    return `https://${this.accountId}.r2.cloudflarestorage.com`;
  }

  private getAuthHeaders(): Record<string, string> {
    const auth = Buffer.from(`${this.accessKeyId}:${this.secretAccessKey}`).toString("base64");
    return {
      Authorization: `Basic ${auth}`,
    };
  }

  async upload(options: UploadOptions): Promise<StorageFile> {
    const url = `${this.getBaseUrl()}/${this.bucketName}/${encodeURIComponent(options.key)}`;

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": options.mimeType,
        "x-amz-checksum-sha256": options.checksum || "",
        ...this.getAuthHeaders(),
      },
      body: options.body as BodyInit,
    });

    if (!response.ok) {
      throw new Error(`R2 upload failed: ${response.status} ${response.statusText}`);
    }

    return {
      key: options.key,
      name: options.key.split("/").pop() || options.key,
      size: options.size,
      mimeType: options.mimeType,
      checksum: options.checksum,
      uploadedAt: new Date(),
    };
  }

  async download(key: string): Promise<Buffer> {
    const url = `${this.getBaseUrl()}/${this.bucketName}/${encodeURIComponent(key)}`;

    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error(`R2 download failed: ${response.status} ${response.statusText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  async delete(key: string): Promise<void> {
    const url = `${this.getBaseUrl()}/${this.bucketName}/${encodeURIComponent(key)}`;

    const response = await fetch(url, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    if (!response.ok && response.status !== 404) {
      throw new Error(`R2 delete failed: ${response.status} ${response.statusText}`);
    }
  }

  async exists(key: string): Promise<boolean> {
    const url = `${this.getBaseUrl()}/${this.bucketName}/${encodeURIComponent(key)}`;

    const response = await fetch(url, {
      method: "HEAD",
      headers: this.getAuthHeaders(),
    });

    return response.ok;
  }

  async getMetadata(key: string): Promise<StorageFile | null> {
    const url = `${this.getBaseUrl()}/${this.bucketName}/${encodeURIComponent(key)}`;

    const response = await fetch(url, {
      method: "HEAD",
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      return null;
    }

    const contentLength = response.headers.get("content-length");
    const contentType = response.headers.get("content-type") || "application/octet-stream";

    return {
      key,
      name: key.split("/").pop() || key,
      size: contentLength ? parseInt(contentLength, 10) : 0,
      mimeType: contentType,
      uploadedAt: new Date(),
    };
  }

  async createSignedUrl(key: string, options: SignedUrlOptions): Promise<string> {
    const expiresIn = options.expiresIn || 3600;
    const expiry = Math.floor(Date.now() / 1000) + expiresIn;

    const url = new URL(`${this.publicUrl}/${encodeURIComponent(key)}`);
    url.searchParams.set("X-Amz-Expires", expiresIn.toString());
    url.searchParams.set("X-Amz-Date", new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "0000Z");

    return url.toString();
  }
}
