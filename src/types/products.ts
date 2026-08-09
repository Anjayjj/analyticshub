import {
  ProductStatus,
  ProductVisibility,
  ProductFileType,
  ProductLicenseType,
} from "@prisma/client";

export type ProductStatusType = ProductStatus;
export type ProductVisibilityType = ProductVisibility;
export type ProductFileTypeType = ProductFileType;
export type ProductLicenseTypeType = ProductLicenseType;

export interface ProductWithRelations {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  longDescription: string | null;
  price: number;
  comparePrice: number | null;
  currency: string;
  status: ProductStatusType;
  visibility: ProductVisibilityType;
  thumbnail: string | null;
  coverImage: string | null;
  demoUrl: string | null;
  previewUrl: string | null;
  version: string;
  fileSize: string | null;
  compatibleExcelVersion: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
  tags: {
    id: string;
    name: string;
    slug: string;
  }[];
  images: {
    id: string;
    url: string;
    alt: string | null;
    sortOrder: number;
    isPrimary: boolean;
  }[];
  files: {
    id: string;
    name: string;
    url: string;
    size: string | null;
    mimeType: string | null;
    fileType: ProductFileTypeType;
    versionId: string | null;
    isPrimary: boolean;
    isActive: boolean;
    originalFileName: string | null;
    storageProvider: string;
    storageKey: string;
    checksum: string | null;
  }[];
  versions: {
    id: string;
    version: string;
    changelog: string | null;
    fileUrl: string | null;
    fileSize: string | null;
    storageProvider: string | null;
    storageKey: string | null;
    checksum: string | null;
    isActive: boolean;
    releasedAt: Date;
  }[];
  licenses: {
    id: string;
    name: string;
    type: ProductLicenseTypeType;
    price: number;
    duration: number | null;
    features: unknown[];
    isDefault: boolean;
  }[];
  faqs: {
    id: string;
    question: string;
    answer: string;
    sortOrder: number;
    isActive: boolean;
  }[];
  reviews: {
    id: string;
    rating: number | null;
    title: string | null;
    content: string | null;
    isVerified: boolean;
    isApproved: boolean;
    user: {
      name: string | null;
      image: string | null;
    };
    createdAt: Date;
  }[];
  createdBy: {
    id: string;
    name: string | null;
    email: string;
  };
  updatedBy: {
    id: string;
    name: string | null;
    email: string;
  };
}

export interface ProductCardData {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  price: number;
  comparePrice: number | null;
  currency: string;
  thumbnail: string | null;
  version: string;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
  tags: {
    id: string;
    name: string;
    slug: string;
  }[];
  status: ProductStatusType;
  publishedAt: Date | null;
  createdAt: Date;
}

export interface ProductListParams {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  collection?: string;
  search?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: ProductStatusType;
  visibility?: ProductVisibilityType;
}

export interface ProductListResponse {
  products: ProductCardData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CategoryWithCount {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  sortOrder: number;
  isActive: boolean;
  parentId: string | null;
  _count: {
    products: number;
  };
  children?: CategoryWithCount[];
}

export interface TagWithCount {
  id: string;
  name: string;
  slug: string;
  _count: {
    products: number;
  };
}

export interface CollectionWithCount {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
  _count: {
    products: number;
  };
}
