export type Download = {
  id: string;
  userId: string;
  productId: string;
  productFileId: string;
  versionId: string | null;
  orderId: string | null;
  licenseId: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  status: string;
  downloadedAt: Date | null;
  expiresAt: Date | null;
  createdAt: Date;
  product: {
    id: string;
    title: string;
    slug: string;
    thumbnail: string | null;
  };
  productFile: {
    id: string;
    name: string;
    originalFileName: string | null;
    mimeType: string | null;
    size: string | null;
  };
  version?: {
    id: string;
    version: string;
  } | null;
  license?: {
    id: string;
    licenseKey: string | null;
    type: string;
    status: string;
  } | null;
};
