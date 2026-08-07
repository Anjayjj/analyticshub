export const BRAND = {
  name: "AnalyticsHub",
  description: "Analytics-as-a-Service Platform",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://analyticshub.io",
  email: "hello@analyticshub.io",
  supportEmail: "support@analyticshub.io",
} as const;

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = {
  product: [
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
  resources: [
    { href: "/docs", label: "Documentation" },
    { href: "/blog", label: "Blog" },
    { href: "/community", label: "Community" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  PRICING: "/pricing",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  PRODUCTS: "/products",
  DASHBOARD: "/dashboard",
  DASHBOARD_TEMPLATES: "/dashboard/templates",
  DASHBOARD_DOWNLOADS: "/dashboard/downloads",
  DASHBOARD_FAVORITES: "/dashboard/favorites",
  DASHBOARD_ORDERS: "/dashboard/orders",
  DASHBOARD_LICENSES: "/dashboard/licenses",
  DASHBOARD_SUPPORT: "/dashboard/support",
  DASHBOARD_LEARNING: "/dashboard/learning",
  DASHBOARD_PROFILE: "/dashboard/profile",
  DASHBOARD_SETTINGS: "/dashboard/settings",
  ADMIN: "/admin",
} as const;

export const DASHBOARD_ROUTES = {
  OVERVIEW: { href: ROUTES.DASHBOARD, label: "Overview", icon: "LayoutDashboard", disabled: false },
  TEMPLATES: {
    href: ROUTES.DASHBOARD_TEMPLATES,
    label: "My Templates",
    icon: "Package",
    disabled: false,
  },
  DOWNLOADS: {
    href: ROUTES.DASHBOARD_DOWNLOADS,
    label: "Downloads",
    icon: "Download",
    disabled: false,
  },
  FAVORITES: {
    href: ROUTES.DASHBOARD_FAVORITES,
    label: "Favorites",
    icon: "Heart",
    disabled: false,
  },
  ORDERS: { href: ROUTES.DASHBOARD_ORDERS, label: "Orders", icon: "ShoppingBag", disabled: true },
  LICENSES: {
    href: ROUTES.DASHBOARD_LICENSES,
    label: "Licenses",
    icon: "FileText",
    disabled: true,
  },
  SUPPORT: { href: ROUTES.DASHBOARD_SUPPORT, label: "Support", icon: "HelpCircle", disabled: true },
  LEARNING: {
    href: ROUTES.DASHBOARD_LEARNING,
    label: "Learning Center",
    icon: "BookOpen",
    disabled: true,
  },
  SETTINGS: {
    href: ROUTES.DASHBOARD_SETTINGS,
    label: "Settings",
    icon: "Settings",
    disabled: false,
  },
} as const;

export type DashboardRouteKey = keyof typeof DASHBOARD_ROUTES;

export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  CREATOR: "CREATOR",
  PREMIUM_MEMBER: "PREMIUM_MEMBER",
  MEMBER: "MEMBER",
  GUEST: "GUEST",
} as const;

export const PERMISSIONS = {
  READ: "read",
  WRITE: "write",
  DELETE: "delete",
  ADMIN: "admin",
} as const;

export const ROLE_HIERARCHY: Record<string, number> = {
  [ROLES.SUPER_ADMIN]: 5,
  [ROLES.ADMIN]: 4,
  [ROLES.CREATOR]: 3,
  [ROLES.PREMIUM_MEMBER]: 2,
  [ROLES.MEMBER]: 1,
  [ROLES.GUEST]: 0,
};

export function hasRole(userRole: string, requiredRole: string): boolean {
  return (ROLE_HIERARCHY[userRole] || 0) >= (ROLE_HIERARCHY[requiredRole] || 0);
}

export function canAccess(userRole: string, allowedRoles: string[]): boolean {
  return allowedRoles.some((role) => hasRole(userRole, role));
}
