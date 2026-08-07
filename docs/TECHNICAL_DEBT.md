# Technical Debt

This document tracks known technical debt in the AnalyticsHub codebase. Each item includes a description, impact, and recommended remediation.

## High Priority

### 1. Dual Dashboard Structure (RESOLVED)

- **Location**: `src/app/dashboard/` vs `src/features/dashboard/`
- **Impact**: Route conflicts, maintenance burden
- **Status**: ✅ Resolved in Sprint 5.5 by consolidating to feature-first structure
- **Remediation**: Removed duplicate `src/app/dashboard/` pages, created thin route wrappers

### 2. Hardcoded Admin Password (RESOLVED)

- **Location**: `prisma/seed.ts:124`
- **Impact**: Security vulnerability
- **Status**: ✅ Resolved in Sprint 5.5 by using env var with fallback
- **Remediation**: Use `ADMIN_PASSWORD` env var

### 3. Overly Permissive Image Configuration (RESOLVED)

- **Location**: `next.config.ts:8-13`
- **Impact**: Security risk - allows images from any domain
- **Status**: ✅ Resolved in Sprint 5.5 by restricting to specific domains
- **Remediation**: Whitelist specific image hosts

### 4. Duplicate EmptyState Component (RESOLVED)

- **Location**: `src/components/dashboard/empty-state.tsx` vs `src/components/shared/empty-state.tsx`
- **Impact**: Maintenance burden, inconsistency
- **Status**: ✅ Resolved in Sprint 5.5 by keeping shared version
- **Remediation**: Removed dashboard variant, updated all imports

### 5. Duplicate FAQAccordion Component (RESOLVED)

- **Location**: `src/components/landing/faq-accordion.tsx` vs `src/components/products/faq-accordion.tsx`
- **Impact**: Code duplication, inconsistent behavior
- **Status**: ✅ Resolved in Sprint 5.5 by creating unified shared component
- **Remediation**: Created `src/components/shared/faq-accordion.tsx` with `filterActive` prop

### 6. Monolithic Products Service (RESOLVED)

- **Location**: `src/services/products.ts` (367 lines)
- **Impact**: Hard to maintain, violates single responsibility
- **Status**: ✅ Resolved in Sprint 5.5 by splitting into focused modules
- **Remediation**: Split into `product-queries.ts`, `category-queries.ts`, `tag-queries.ts`, `collection-queries.ts`

## Medium Priority

### 7. Hardcoded Landing Page Data

- **Location**: `src/app/page.tsx`
- **Impact**: Non-scalable, requires code changes for content updates
- **Priority**: Medium
- **Remediation**: Move to CMS, JSON files, or database

### 8. Missing Error Boundaries

- **Location**: Multiple pages
- **Impact**: Poor error UX, crashes propagate to entire page
- **Priority**: Medium
- **Remediation**: Add error boundaries to all data-fetching pages

### 9. Missing Loading States

- **Location**: Dashboard pages, product detail page
- **Impact**: Poor UX during data loading
- **Priority**: Medium
- **Remediation**: Add loading skeletons to all data-fetching pages

### 10. Inconsistent Error Handling

- **Location**: `src/lib/auth-actions.ts`, form pages
- **Impact**: Inconsistent user experience
- **Priority**: Medium
- **Remediation**: Create shared error handling utilities

### 11. Type Assertions on User Role

- **Location**: `src/app/dashboard/page.tsx`, `src/components/layout/header.tsx`
- **Impact**: Type safety bypassed
- **Priority**: Medium
- **Remediation**: Extend NextAuth type definitions

### 12. Unused Constants

- **Location**: `src/constants/index.ts`
- **Impact**: Code bloat, confusion
- **Priority**: Medium
- **Remediation**: Remove unused `ROLE_HIERARCHY`, `hasRole`, `canAccess`, `PERMISSIONS` or implement permission checks

## Low Priority

### 13. Missing Route Pages

- **Location**: Various
- **Impact**: 404 errors for navigation links
- **Priority**: Low
- **Remediation**: Create pages or remove dead links

### 14. TODO Comments Without Implementation

- **Location**: `src/app/forgot-password/page.tsx`, `src/app/reset-password/page.tsx`, `src/app/contact/page.tsx`
- **Impact**: Incomplete features
- **Priority**: Low
- **Remediation**: Implement or remove placeholder pages

### 15. CSS Utility Gaps

- **Location**: `src/components/products/product-carousel.tsx`
- **Impact**: Missing `scrollbar-hide` utility
- **Priority**: Low
- **Remediation**: Add missing CSS utilities to `globals.css`

### 16. Dead Code

- **Location**: `src/types/bcrypt.d.ts`
- **Impact**: Minimal
- **Priority**: Low
- **Remediation**: Remove if bcrypt types are available

## Refactoring Priorities

| Priority | Item                        | Effort | Impact |
| -------- | --------------------------- | ------ | ------ |
| High     | Landing page data → CMS     | Medium | High   |
| High     | Error boundaries everywhere | Medium | High   |
| Medium   | Loading states everywhere   | Medium | Medium |
| Medium   | Unified error handling      | Small  | Medium |
| Low      | Missing route pages         | Small  | Low    |
| Low      | CSS utilities               | Small  | Low    |
