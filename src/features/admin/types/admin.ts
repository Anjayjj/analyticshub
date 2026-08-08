import { ProductStatus, ProductVisibility } from "@prisma/client";

export type ProductFormData = {
  title: string;
  slug: string;
  shortDescription?: string;
  longDescription?: string;
  price: string;
  comparePrice?: string;
  currency: string;
  categoryId?: string;
  tagIds: string[];
  collectionIds: string[];
  status: ProductStatus;
  visibility: ProductVisibility;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  compatibleExcelVersion?: string;
  version: string;
  thumbnail?: string;
  coverImage?: string;
  demoUrl?: string;
  previewUrl?: string;
};

export type CategoryFormData = {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  parentId?: string;
  sortOrder: number;
  isActive: boolean;
};

export type TagFormData = {
  name: string;
  slug: string;
};

export type CollectionFormData = {
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
};

export type ProductVersionFormData = {
  version: string;
  changelog?: string;
  fileUrl?: string;
  fileSize?: string;
  releasedAt: string;
};

export type ProductLicenseFormData = {
  name: string;
  type: string;
  price: string;
  duration?: number;
  features?: Record<string, unknown>;
  sortOrder: number;
  isDefault: boolean;
};

export type ProductFAQFormData = {
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
};
