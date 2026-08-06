export const PRODUCT_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
  DELETED: "DELETED",
} as const;

export const PRODUCT_VISIBILITY = {
  PUBLIC: "PUBLIC",
  PRIVATE: "PRIVATE",
  UNLISTED: "UNLISTED",
} as const;

export const PRODUCT_FILE_TYPES = {
  EXCEL: "EXCEL",
  ZIP: "ZIP",
  PDF: "PDF",
  VIDEO: "VIDEO",
  DOCUMENTATION: "DOCUMENTATION",
  IMAGE: "IMAGE",
  ICON_PACK: "ICON_PACK",
  VBA_PACK: "VBA_PACK",
  TEMPLATE_PACK: "TEMPLATE_PACK",
} as const;

export const PRODUCT_LICENSE_TYPES = {
  PERSONAL: "PERSONAL",
  COMMERCIAL: "COMMERCIAL",
  ENTERPRISE: "ENTERPRISE",
  LIFETIME: "LIFETIME",
  SUBSCRIPTION: "SUBSCRIPTION",
} as const;

export const COLLECTION_TYPES = {
  FEATURED: "featured",
  BEST_SELLER: "best-seller",
  NEW_RELEASE: "new-release",
  TRENDING: "trending",
  EDITORS_CHOICE: "editors-choice",
  CORPORATE: "corporate",
  FREE: "free",
  PREMIUM: "premium",
  BUNDLE: "bundle",
} as const;

export const CURRENCIES = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  IDR: "IDR",
} as const;

export const SORT_OPTIONS = {
  NEWEST: "newest",
  POPULAR: "popular",
  PRICE_LOW_TO_HIGH: "price_asc",
  PRICE_HIGH_TO_LOW: "price_desc",
  RATING: "rating",
  NAME_A_TO_Z: "name_asc",
  NAME_Z_TO_A: "name_desc",
} as const;

export const PRODUCT_ROUTES = {
  PRODUCTS: "/products",
  PRODUCT: "/product",
  CATEGORY: "/category",
  TAG: "/tag",
  COLLECTION: "/collection",
} as const;
