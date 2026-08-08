import { z } from "zod";

export const productSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  slug: z.string().min(1, "Slug is required").max(255, "Slug is too long").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  shortDescription: z.string().max(500, "Short description is too long").optional(),
  longDescription: z.string().max(10000, "Long description is too long").optional(),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, "Price must be a valid positive number"),
  comparePrice: z.string().optional().refine((val) => val === undefined || val === "" || (!isNaN(Number(val)) && Number(val) >= 0), "Compare price must be a valid positive number"),
  currency: z.string().default("USD"),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).default([]),
  collectionIds: z.array(z.string()).default([]),
  status: z.enum(["DRAFT", "PUBLISHED", "UNPUBLISHED", "ARCHIVED", "TRASHED"]),
  visibility: z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]).default("PUBLIC"),
  seoTitle: z.string().max(255, "SEO title is too long").optional(),
  seoDescription: z.string().max(500, "SEO description is too long").optional(),
  seoKeywords: z.string().max(255, "SEO keywords is too long").optional(),
  compatibleExcelVersion: z.string().optional(),
  version: z.string().default("1.0.0"),
  thumbnail: z.string().url("Invalid thumbnail URL").optional().or(z.literal("")),
  coverImage: z.string().url("Invalid cover image URL").optional().or(z.literal("")),
  demoUrl: z.string().url("Invalid demo URL").optional().or(z.literal("")),
  previewUrl: z.string().url("Invalid preview URL").optional().or(z.literal("")),
});

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  slug: z.string().min(1, "Slug is required").max(100, "Slug is too long").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  description: z.string().max(500, "Description is too long").optional(),
  icon: z.string().max(50, "Icon is too long").optional(),
  parentId: z.string().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const tagSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name is too long"),
  slug: z.string().min(1, "Slug is required").max(50, "Slug is too long").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
});

export const collectionSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  slug: z.string().min(1, "Slug is required").max(100, "Slug is too long").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  description: z.string().max(500, "Description is too long").optional(),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const productVersionSchema = z.object({
  version: z.string().min(1, "Version is required").max(50, "Version is too long"),
  changelog: z.string().max(5000, "Changelog is too long").optional(),
  fileUrl: z.string().url("Invalid file URL").optional().or(z.literal("")),
  fileSize: z.string().optional(),
  releasedAt: z.string().datetime("Invalid date"),
});

export const productLicenseSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  type: z.enum(["PERSONAL", "COMMERCIAL", "ENTERPRISE", "LIFETIME", "SUBSCRIPTION"]),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, "Price must be a valid positive number"),
  duration: z.number().int().positive().optional(),
  features: z.record(z.unknown()).optional(),
  sortOrder: z.number().int().min(0).default(0),
  isDefault: z.boolean().default(false),
});

export const productFAQSchema = z.object({
  question: z.string().min(1, "Question is required").max(255, "Question is too long"),
  answer: z.string().min(1, "Answer is required").max(5000, "Answer is too long"),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});
