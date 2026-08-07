# Engineering Constitution

**Version**: 1.0.0  
**Effective Date**: 2026-08-07  
**Status**: Living Document

---

## 1. Purpose

This constitution defines the engineering standards, architecture principles, and development practices for AnalyticsHub. It serves as the single source of truth for all technical decisions and must be followed by every engineer contributing to the codebase.

---

## 2. Architecture Principles

### 2.1 Feature-First Architecture

All code must be organized by feature, not by technical layer.

```
src/
  features/
    dashboard/
      components/
      hooks/
      services/
      types/
      schemas/
      actions/
      constants/
      utils/
    products/
      components/
      hooks/
      services/
      types/
      schemas/
      actions/
      constants/
      utils/
```

**Rule**: Every feature lives in `src/features/<feature-name>/`.  
**Rule**: Each feature folder must contain only the subfolders it actually uses.  
**Rule**: No feature folder may contain `misc/`, `temp/`, `new/`, `old/`, or `backup/` directories.

### 2.2 App Router as Route Layer

Only `src/app/` defines routes. Feature modules in `src/features/` are imported and composed by route files.

```
src/app/
  dashboard/
    layout.tsx       → imports DashboardLayout from features/dashboard
    page.tsx         → imports OverviewPage from features/dashboard/overview
    profile/
      page.tsx       → imports ProfilePage from features/dashboard/profile
```

**Rule**: Feature modules must not be placed directly in `src/app/`.  
**Rule**: Route files in `src/app/` must be thin wrappers that import from `src/features/`.

### 2.3 Server Components First

Default to Server Components. Use `"use client"` only when necessary.

**Rule**: A component must be a Server Component unless it uses:

- React hooks (`useState`, `useEffect`, `useContext`, etc.)
- Browser APIs (`window`, `document`, `localStorage`, etc.)
- Event handlers (`onClick`, `onChange`, etc.)
- Third-party libraries that require client-side execution

**Rule**: Client Components must be colocated with their Server Component parents or in `src/features/<feature>/components/`.

---

## 3. Component Standards

### 3.1 Single Responsibility

Each component must do one thing and do it well.

**Rule**: A component must not exceed 300 lines without explicit justification in a code comment.  
**Rule**: If a component grows beyond 300 lines, it must be decomposed into smaller, focused components.

### 3.2 Reusability

Components must be reusable across the application.

**Rule**: If a component is used more than twice, it must be extracted to a shared location.  
**Rule**: Copy-pasting UI code is forbidden. Extract a component instead.  
**Rule**: Component props must be generic enough to support multiple use cases.

### 3.3 Composability

Components must be composable, not monolithic.

**Rule**: Prefer composition over configuration.  
**Rule**: Use `children` prop for content injection.  
**Rule**: Use render props or compound components for complex interactions.

### 3.4 Naming

| Type              | Convention           | Example                |
| ----------------- | -------------------- | ---------------------- |
| File              | kebab-case           | `product-card.tsx`     |
| Component         | PascalCase           | `ProductCard`          |
| Function/Variable | camelCase            | `getProductBySlug`     |
| Constant          | UPPER_SNAKE_CASE     | `MAX_RETRY_COUNT`      |
| Type/Interface    | PascalCase           | `ProductWithRelations` |
| Boolean           | is/has/should prefix | `isActive`, `hasError` |

---

## 4. Database Standards

### 4.1 Schema Management

All database changes must be made through Prisma Migrations.

**Rule**: Never modify the database schema without a migration.  
**Rule**: All migrations must be reviewed before deployment.  
**Rule**: Migrations must be backward compatible.

### 4.2 Soft Delete

Use soft delete for all user-facing data.

**Rule**: Add `deletedAt DateTime?` to all models that represent user data.  
**Rule**: All queries must filter `deletedAt: null` unless explicitly querying deleted records.  
**Rule**: Implement global soft-delete middleware in Prisma Client for consistency.

### 4.3 Indexing

Add indexes for all frequently queried fields.

**Rule**: Index foreign keys.  
**Rule**: Index fields used in `where` clauses.  
**Rule**: Add composite indexes for commonly combined filters.

### 4.4 Relations

Define explicit relations for all data access patterns.

**Rule**: Every relation must have an opposite relation field.  
**Rule**: Use `onDelete: Cascade` for child records.  
**Rule**: Use `onDelete: SetNull` for optional references.

---

## 5. TypeScript Standards

### 5.1 Strict Mode

TypeScript strict mode is mandatory.

**Rule**: `tsconfig.json` must have `strict: true`.  
**Rule**: No `any` types unless explicitly justified in a comment.  
**Rule**: Prefer `interface` for object shapes, `type` for unions and aliases.

### 5.2 Type Safety

**Rule**: No type assertions (`as`) without explicit justification.  
**Rule**: Extend NextAuth types for all session fields.  
**Rule**: Use Zod for runtime validation of all external inputs.

### 5.3 Imports

**Rule**: Use path aliases (`@/`) for all imports.  
**Rule**: No relative imports that cross more than one directory level.  
**Rule**: Group imports: external, internal, types, styles.

---

## 6. Error Handling

### 6.1 Server Components

**Rule**: All data-fetching Server Components must have error boundaries.  
**Rule**: Display user-friendly error messages, never raw errors.  
**Rule**: Log errors to an external service in production.

### 6.2 Client Components

**Rule**: All forms must have error states.  
**Rule**: All async operations must have loading and error states.  
**Rule**: Never swallow errors silently.

### 6.3 API Routes

**Rule**: Return consistent error response format:

```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable message"
}
```

**Rule**: Return consistent success response format:

```json
{
  "success": true,
  "data": {}
}
```

---

## 7. Security Standards

### 7.1 Input Validation

**Rule**: All user inputs must be validated with Zod.  
**Rule**: Never trust data from the client.  
**Rule**: Sanitize all data before database queries.

### 7.2 Authentication & Authorization

**Rule**: All protected routes must verify authentication server-side.  
**Rule**: Authorization checks must be performed on the server, never only on the client.  
**Rule**: Use the existing `hasRole` and `canAccess` utilities for permission checks.

### 7.3 Secrets

**Rule**: Never commit secrets to version control.  
**Rule**: Use environment variables for all sensitive configuration.  
**Rule**: Rotate secrets regularly.

---

## 8. State Management

### 8.1 Server State

Data fetched from the database or external APIs is Server State.

**Rule**: Use Server Components and server actions for Server State.  
**Rule**: Do not cache Server State in client-side state managers.

### 8.2 UI State

UI state (modals, dropdowns, tabs) is UI State.

**Rule**: Use React `useState` for local UI state.  
**Rule**: Lift state up only when necessary.  
**Rule**: Use URL search params for shareable UI state.

### 8.3 Local State

Form inputs and temporary data are Local State.

**Rule**: Use `useState` or `useForm` for form state.  
**Rule**: Reset local state after successful submission.

---

## 9. Styling Standards

### 9.1 Tailwind CSS

**Rule**: Use Tailwind utility classes for all styling.  
**Rule**: No inline styles unless absolutely necessary.  
**Rule**: Use the `cn()` utility for conditional classes.

### 9.2 Design Tokens

**Rule**: Use CSS variables for all colors, spacing, and typography.  
**Rule**: Never hardcode color values.  
**Rule**: Use semantic token names (`--primary`, `--muted`, etc.).

### 9.3 shadcn/ui

**Rule**: Use shadcn/ui components as building blocks.  
**Rule**: Extend shadcn/ui components in `src/components/ui/`.  
**Rule**: Do not modify shadcn/ui component internals directly.

---

## 10. Performance Standards

### 10.1 Rendering

**Rule**: Use Server Components by default.  
**Rule**: Lazy load heavy client components with `next/dynamic`.  
**Rule**: Use `React.memo` only when profiling shows a benefit.

### 10.2 Images

**Rule**: Use `next/image` for all images.  
**Rule**: Specify `width` and `height` or use `fill`.  
**Rule**: Use `sizes` attribute for responsive images.

### 10.3 Fonts

**Rule**: Use `next/font` for all web fonts.  
**Rule**: Subset fonts to reduce bundle size.

---

## 11. Accessibility Standards

### 11.1 Semantic HTML

**Rule**: Use semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<footer>`, etc.).  
**Rule**: Use heading levels hierarchically (`h1` → `h2` → `h3`).  
**Rule**: Use `<button>` for actions, `<a>` for navigation.

### 11.2 ARIA

**Rule**: Add `aria-label` to all icon-only buttons.  
**Rule**: Use `aria-expanded` for collapsible elements.  
**Rule**: Use `role` attributes only when semantic HTML is insufficient.

### 11.3 Keyboard Navigation

**Rule**: All interactive elements must be keyboard accessible.  
**Rule**: Focus order must follow visual layout.  
**Rule**: Provide visible focus indicators.

---

## 12. Git Workflow

### 12.1 Branch Strategy

| Branch       | Purpose            |
| ------------ | ------------------ |
| `main`       | Production branch  |
| `develop`    | Integration branch |
| `feature/*`  | New features       |
| `fix/*`      | Bug fixes          |
| `refactor/*` | Code refactoring   |
| `docs/*`     | Documentation      |
| `chore/*`    | Maintenance        |

### 12.2 Conventional Commits

```
feat: add product search functionality
fix: resolve login redirect loop
refactor: split products service into modules
docs: update API guidelines
style: format code with prettier
test: add unit tests for auth actions
build: update next.config.ts
ci: add lint to github actions
chore: upgrade dependencies
```

### 12.3 Pull Request Process

1. Create a feature branch from `develop`
2. Make changes following this constitution
3. Run `pnpm typecheck`, `pnpm lint`, `pnpm build`
4. Create PR with description following the PR template
5. Request review from at least one engineer
6. Merge only after approval and passing CI

---

## 13. Testing Strategy

### 13.1 Unit Tests

**Rule**: All utility functions must have unit tests.  
**Rule**: All service functions must have unit tests.  
**Rule**: All validation schemas must have unit tests.

### 13.2 Integration Tests

**Rule**: All API routes must have integration tests.  
**Rule**: All server actions must have integration tests.

### 13.3 E2E Tests

**Rule**: Critical user flows must have E2E tests.  
**Rule**: E2E tests must run in CI before merge.

---

## 14. Code Review Checklist

Before merging any PR, verify:

- [ ] No duplicated code
- [ ] Passes `pnpm typecheck`
- [ ] Passes `pnpm lint`
- [ ] Passes `pnpm build`
- [ ] Responsive on mobile, tablet, desktop
- [ ] Accessible (keyboard navigation, ARIA labels)
- [ ] SEO optimized (metadata, OG tags)
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Empty states implemented
- [ ] Type safe (no `any` without justification)
- [ ] Reusable (not over-fitted to one use case)
- [ ] Documented (inline comments for complex logic)
- [ ] Follows naming conventions
- [ ] Follows folder structure
- [ ] No hardcoded values
- [ ] No console.log in production code

---

## 15. Amendment Process

This constitution is a living document. Amendments require:

1. Proposal in a GitHub Issue with label `constitution`
2. Discussion with the engineering team
3. Approval from at least 2 senior engineers
4. Update to this document with version bump

---

## 16. Enforcement

All PRs must comply with this constitution. Violations must be fixed before merge. The constitution applies to all code in the repository, including legacy code that will be refactored over time.
