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
  DASHBOARD_PROFILE: "/dashboard/profile",
  DASHBOARD_SETTINGS: "/dashboard/settings",
  ADMIN: "/admin",
} as const;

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
