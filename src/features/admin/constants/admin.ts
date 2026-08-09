export const ADMIN_ROUTES = {
  OVERVIEW: "/admin",
  PRODUCTS: "/admin/products",
  PRODUCTS_NEW: "/admin/products/new",
  PRODUCTS_EDIT: "/admin/products/[id]/edit",
  CATEGORIES: "/admin/categories",
  TAGS: "/admin/tags",
  COLLECTIONS: "/admin/collections",
  ORDERS: "/admin/orders",
  ORDERS_DETAIL: "/admin/orders/[id]",
  DOWNLOADS: "/admin/downloads",
  LICENSES: "/admin/licenses",
  LICENSES_DETAIL: "/admin/licenses/[id]",
  SETTINGS: "/admin/settings",
} as const;

export const ADMIN_SIDEBAR_ITEMS = [
  { label: "Overview", href: ADMIN_ROUTES.OVERVIEW, icon: "LayoutDashboard", disabled: false, badge: undefined },
  { label: "Products", href: ADMIN_ROUTES.PRODUCTS, icon: "Package", disabled: false, badge: undefined },
  { label: "Categories", href: ADMIN_ROUTES.CATEGORIES, icon: "FolderTree", disabled: false, badge: undefined },
  { label: "Tags", href: ADMIN_ROUTES.TAGS, icon: "Tags", disabled: false, badge: undefined },
  { label: "Collections", href: ADMIN_ROUTES.COLLECTIONS, icon: "Library", disabled: false, badge: undefined },
  { label: "Orders", href: ADMIN_ROUTES.ORDERS, icon: "ShoppingBag", disabled: false, badge: undefined },
  { label: "Downloads", href: ADMIN_ROUTES.DOWNLOADS, icon: "Download", disabled: false, badge: undefined },
  { label: "Licenses", href: ADMIN_ROUTES.LICENSES, icon: "Key", disabled: false, badge: undefined },
  { label: "Customers", href: "#", icon: "Users", disabled: true, badge: "Soon" },
  { label: "Analytics", href: "#", icon: "BarChart3", disabled: true, badge: "Soon" },
  { label: "Settings", href: ADMIN_ROUTES.SETTINGS, icon: "Settings", disabled: false, badge: undefined },
] as const;

export const PRODUCT_STATUSES = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  UNPUBLISHED: "UNPUBLISHED",
  ARCHIVED: "ARCHIVED",
  TRASHED: "TRASHED",
} as const;

export const PRODUCT_STATUS_TRANSITIONS: Record<string, string[]> = {
  DRAFT: ["PUBLISHED", "TRASHED"],
  PUBLISHED: ["UNPUBLISHED", "ARCHIVED", "TRASHED"],
  UNPUBLISHED: ["PUBLISHED", "ARCHIVED", "TRASHED"],
  ARCHIVED: ["DRAFT", "TRASHED"],
  TRASHED: ["DRAFT"],
};

export const AUDIT_ACTIONS = {
  CREATE_PRODUCT: "CREATE_PRODUCT",
  UPDATE_PRODUCT: "UPDATE_PRODUCT",
  PUBLISH_PRODUCT: "PUBLISH_PRODUCT",
  UNPUBLISH_PRODUCT: "UNPUBLISH_PRODUCT",
  ARCHIVE_PRODUCT: "ARCHIVE_PRODUCT",
  DELETE_PRODUCT: "DELETE_PRODUCT",
  RESTORE_PRODUCT: "RESTORE_PRODUCT",
  CREATE_CATEGORY: "CREATE_CATEGORY",
  UPDATE_CATEGORY: "UPDATE_CATEGORY",
  DELETE_CATEGORY: "DELETE_CATEGORY",
  CREATE_TAG: "CREATE_TAG",
  UPDATE_TAG: "UPDATE_TAG",
  DELETE_TAG: "DELETE_TAG",
  CREATE_COLLECTION: "CREATE_COLLECTION",
  UPDATE_COLLECTION: "UPDATE_COLLECTION",
  DELETE_COLLECTION: "DELETE_COLLECTION",
  VIEW_ORDER: "VIEW_ORDER",
  UPDATE_ORDER_STATUS: "UPDATE_ORDER_STATUS",
} as const;
