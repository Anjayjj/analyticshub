# AnalyticsHub

Analytics-as-a-Service Platform built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Prisma, and PostgreSQL.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (base-nova)
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Auth**: Auth.js (NextAuth v5)
- **Package Manager**: pnpm
- **Linting**: ESLint
- **Formatting**: Prettier

## Getting Started

### Prerequisites

- Node.js >= 18.17
- PostgreSQL >= 14
- pnpm >= 8

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Update .env with your database URL and secrets
```

### Database Setup

```bash
# Generate Prisma Client
DATABASE_URL="postgresql://user:password@localhost:5432/analytics_hub?schema=public" pnpm db:generate

# Create and push schema to database
pnpm db:push

# Seed the database with initial roles and admin user
DATABASE_URL="postgresql://user:password@localhost:5432/analytics_hub?schema=public" pnpm db:seed
```

### Development

```bash
# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication

The application uses Auth.js (NextAuth v5) with Credentials Provider for email/password authentication.

### Default Admin User

After seeding the database:

- **Email**: admin@analyticshub.io
- **Password**: admin123456

### Roles

The system includes the following roles (in order of hierarchy):

- `SUPER_ADMIN` - Full system access
- `ADMIN` - Management access
- `CREATOR` - Content publishing access
- `PREMIUM_MEMBER` - Advanced features access
- `MEMBER` - Standard member access
- `GUEST` - Limited access

### Protected Routes

- `/dashboard/*` - Requires authentication
- `/login` - Redirects to dashboard if already authenticated
- `/register` - Redirects to dashboard if already authenticated

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    api/                  # API routes
      auth/               # Auth.js API routes
    dashboard/            # Dashboard pages (protected)
      profile/            # User profile
      settings/           # User settings
    login/                # Login page
    register/             # Registration page
    forgot-password/      # Forgot password page
    reset-password/       # Reset password page
  components/
    auth/                 # Auth components (AuthCard, AuthLayout, ProtectedRoute)
    layout/               # Layout components (Header, Footer, Container, Section)
    shared/               # Shared components (ErrorBoundary, LoadingSkeleton, etc.)
    ui/                   # shadcn/ui components
  config/                 # Configuration files (db, env, auth)
  features/               # Feature-based modules
  hooks/                  # Custom React hooks
  lib/                    # Utility functions and helpers
  providers/              # React context providers
  prisma/                 # Prisma schema and migrations
  services/               # Service layer
  types/                  # TypeScript type definitions
  utils/                  # Utility functions
  constants/              # Application constants
```

## Scripts

| Command            | Description                  |
| ------------------ | ---------------------------- |
| `pnpm dev`         | Start development server     |
| `pnpm build`       | Build for production         |
| `pnpm start`       | Start production server      |
| `pnpm lint`        | Run ESLint                   |
| `pnpm lint:fix`    | Fix ESLint errors            |
| `pnpm format`      | Format code with Prettier    |
| `pnpm typecheck`   | Run TypeScript type checking |
| `pnpm db:generate` | Generate Prisma Client       |
| `pnpm db:push`     | Push schema to database      |
| `pnpm db:seed`     | Seed the database            |
| `pnpm db:studio`   | Open Prisma Studio           |

## Coding Conventions

### Naming

- **Files**: kebab-case for files (`user-service.ts`)
- **Components**: PascalCase for components (`UserCard.tsx`)
- **Functions/Variables**: camelCase (`getUser`, `userName`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`)

### Structure

- Use Server Components by default
- Only use `"use client"` when necessary (interactivity, hooks, browser APIs)
- Keep components small and focused
- Extract reusable logic into hooks
- Use barrel exports (`index.ts`) for clean imports

### Styling

- Use Tailwind CSS utility classes
- Prefer `cn()` utility for conditional classes
- Use shadcn/ui components as building blocks
- Maintain consistent spacing and typography

## Environment Variables

| Variable               | Description                       | Required         |
| ---------------------- | --------------------------------- | ---------------- |
| `DATABASE_URL`         | PostgreSQL connection string      | Yes              |
| `AUTH_SECRET`          | Auth.js secret key (min 32 chars) | Yes (production) |
| `AUTH_URL`             | Application URL                   | Yes              |
| `NEXT_PUBLIC_APP_URL`  | Public application URL            | Yes              |
| `GOOGLE_CLIENT_ID`     | Google OAuth client ID            | No               |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret        | No               |
| `RESEND_API_KEY`       | Resend email API key              | No               |
| `RESEND_FROM_EMAIL`    | From email for notifications      | No               |

## Branch Strategy

- `main` - Production branch
- `develop` - Development branch
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches
- `release/*` - Release preparation branches

## Deployment

This project is optimized for deployment on Vercel, but can be deployed to any platform that supports Next.js.

### Vercel

```bash
vercel deploy
```

### Environment Variables

Ensure all required environment variables are set in your deployment environment.

## Product Catalog

The product catalog system supports a marketplace-style product listing with categories, tags, collections, and comprehensive product information.

### Database Schema

- **Product** - Core product entity with pricing, SEO, and status
- **Category** - Hierarchical categories with parent/child support
- **Tag** - Flexible tagging system for products
- **Collection** - Curated product collections (Featured, Best Sellers, etc.)
- **ProductImage** - Multiple images per product with sort order
- **ProductFile** - Downloadable files (Excel, PDF, Video, etc.)
- **ProductVersion** - Version history with changelog
- **ProductLicense** - License types (Personal, Commercial, Enterprise, etc.)
- **ProductFAQ** - Frequently asked questions per product
- **ProductReview** - User reviews with approval workflow
- **Wishlist** - User wishlists
- **Cart** - Shopping cart with items
- **ProductDownload** - Download tracking

### Product Status & Visibility

- **Status**: DRAFT, PUBLISHED, ARCHIVED, DELETED
- **Visibility**: PUBLIC, PRIVATE, UNLISTED

### Pages

- `/products` - Product listing with filters, search, and pagination
- `/product/[slug]` - Product detail page with gallery, FAQ, and related products

### Components

- `ProductCard` - Reusable product card for listings
- `ProductGrid` - Responsive grid layout for products
- `ProductGallery` - Image gallery with navigation
- `CategoryBadge` - Category badge with link
- `PriceTag` - Price display with discount calculation
- `VersionBadge` - Version badge
- `SearchBar` - Search input with debounce
- `FilterSidebar` - Category, tag, and sort filters
- `FAQAccordion` - Expandable FAQ sections
- `FeatureList` - Checkmark feature list
- `EmptyProductState` - Empty state with search

### Seeding

```bash
# Seed products, categories, tags, and collections
DATABASE_URL="postgresql://user:password@localhost:5432/analytics_hub?schema=public" pnpm db:seed-products
```

### Adding New Products

Products can be added through the admin interface (coming in Sprint 4) or directly via Prisma Studio:

```bash
pnpm db:studio
```

### Search & Filter

The product search supports:

- Full-text search across title and description
- Category filtering
- Tag filtering
- Price range filtering
- Sort options (newest, popular, price, rating, name)
- Pagination (12 products per page)

## Customer Portal (Dashboard)

The customer portal provides a premium, modern dashboard experience for authenticated users.

### Architecture

- **Feature-based structure**: `src/features/dashboard/` with isolated pages per feature
- **Reusable components**: `src/components/dashboard/` for shared UI
- **Server-first**: Pages use Server Components; interactivity isolated in client components
- **Responsive**: Sidebar collapses on mobile with drawer navigation

### Routes

| Route                  | Description                                   |
| ---------------------- | --------------------------------------------- |
| `/dashboard`           | Overview with stats, membership, and activity |
| `/dashboard/templates` | My Templates management                       |
| `/dashboard/downloads` | Download history                              |
| `/dashboard/favorites` | Saved favorites                               |
| `/dashboard/orders`    | Orders (placeholder)                          |
| `/dashboard/licenses`  | Licenses (placeholder)                        |
| `/dashboard/support`   | Support center (placeholder)                  |
| `/dashboard/learning`  | Learning center (placeholder)                 |
| `/dashboard/profile`   | Profile settings                              |
| `/dashboard/settings`  | Account settings with tabs                    |

### Components

- `DashboardLayout` - Main layout with sidebar and header
- `Sidebar` - Collapsible navigation with icons
- `WorkspaceHeader` - Top bar with breadcrumbs, search, notifications
- `StatCard` - Statistics card with trend
- `SectionHeader` - Section title with description and action
- `EmptyState` - Premium empty state with CTA
- `SearchBar` - Global search UI with ⌘K shortcut
- `CommandPalette` - Quick navigation dialog
- `NotificationDropdown` - Notification center with read/unread

### Database Models

- **Favorite** - User saved products
- **RecentActivity** - User activity tracking
- **Notification** - User notifications with read/archive state

### Design Principles

- Clean, minimal interface inspired by Stripe, Vercel, Linear
- Generous whitespace and strong typography
- Subtle borders and shadows
- Dark mode support
- Keyboard navigation and ARIA labels

## Admin CMS

The Admin CMS provides a comprehensive product management system for administrators.

### Architecture

- **Feature-based structure**: `src/features/admin/` with isolated pages and components
- **Server-side authorization**: All admin routes protected by `requireAdmin()` utility
- **Audit logging**: All sensitive operations logged to `AuditLog` model
- **Validation**: Zod schemas for all admin forms

### Routes

| Route | Description |
|-------|-------------|
| `/admin` | Overview dashboard with real stats |
| `/admin/products` | Product list with table view |
| `/admin/products/new` | Create new product |
| `/admin/products/[id]/edit` | Edit existing product |
| `/admin/categories` | Category management |
| `/admin/tags` | Tag management |
| `/admin/collections` | Collection management |
| `/admin/orders` | Orders (placeholder) |
| `/admin/settings` | Settings (placeholder) |

### Product Status Lifecycle

```
DRAFT → PUBLISHED → UNPUBLISHED → PUBLISHED → ARCHIVED → DRAFT
              ↓              ↓           ↓
           TRASHED ←──────────────────┘
```

### Security

- All admin routes require `ADMIN` or `SUPER_ADMIN` role
- Server-side authorization on all actions
- Audit logging for all CRUD operations
- Middleware protection for `/admin/*` routes

### Components

- `AdminLayoutClient` - Main layout with collapsible sidebar
- `AdminOverviewPage` - Dashboard with real statistics
- `AdminProductsPage` - Product list with table
- `AdminProductNewPage` - Product creation form
- `AdminProductEditPage` - Product editing form
- `AdminCategoriesPage` - Category management
- `AdminTagsPage` - Tag management
- `AdminCollectionsPage` - Collection management

### Server Actions

- `createProduct` - Create new product with validation
- `updateProduct` - Update existing product
- `deleteProduct` - Soft delete product
- `createCategory` - Create category
- `createTag` - Create tag
- `createCollection` - Create collection

### Database Changes

- Added `UNPUBLISHED` to `ProductStatus` enum
- All existing `DELETED` products should be migrated to `TRASHED`

## Engineering Constitution

The Engineering Constitution is the single source of truth for all technical decisions in AnalyticsHub.

### Core Principles

1. **Feature-First Architecture** - All code organized by feature in `src/features/`
2. **Server Components First** - Default to Server Components, use `"use client"` only when necessary
3. **Single Responsibility** - Each component/function does one thing well
4. **Reusability** - Extract components used more than twice
5. **Type Safety** - Strict TypeScript, no `any` without justification
6. **Security First** - Validate all inputs, never trust client data
7. **Performance** - Optimize for Core Web Vitals, use lazy loading
8. **Accessibility** - Keyboard navigation, ARIA labels, semantic HTML

### Key Documents

| Document | Purpose |
|----------|---------|
| `ENGINEERING_CONSTITUTION.md` | Core principles and rules |
| `docs/CODING_STANDARDS.md` | TypeScript, naming, formatting |
| `docs/FOLDER_STANDARD.md` | Project structure and organization |
| `docs/COMPONENT_STANDARD.md` | Component design and reusability |
| `docs/DATABASE_GUIDELINE.md` | Schema, migrations, indexing |
| `docs/API_GUIDELINE.md` | REST conventions, validation, error handling |
| `docs/DEVELOPMENT_CHECKLIST.md` | Pre-merge checklist |
| `docs/TECHNICAL_DEBT.md` | Known issues and remediation plan |
| `.github/PULL_REQUEST_TEMPLATE.md` | PR template with checklist |
| `.github/ISSUE_TEMPLATE.md` | Issue templates for bugs, features, tasks |

### Enforcement

All pull requests must comply with the Engineering Constitution. The PR template includes a comprehensive checklist covering:
- Code quality and duplication
- TypeScript type safety
- Performance and accessibility
- Security and validation
- Documentation

## License

Proprietary - All rights reserved.
