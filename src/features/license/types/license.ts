export type License = {
  id: string;
  licenseKey: string | null;
  type: string;
  status: string;
  issuedAt: Date | null;
  expiresAt: Date | null;
  maxDownloads: number | null;
  downloadCount: number;
  product: {
    id: string;
    title: string;
    slug: string;
    thumbnail: string | null;
  };
  order?: {
    id: string;
    orderNumber: string;
    createdAt: Date;
  } | null;
};
