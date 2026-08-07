# Folder Structure Standard

## 1. Root Structure

```
/
├── .github/              # GitHub workflows, templates
├── .kilo/               # Kilo configuration
├── docs/                 # Documentation
├── prisma/               # Database schema and migrations
├── public/               # Static assets
├── src/                  # Source code
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── eslint.config.js
├── prettier.config.js
├── .env.example
├── .gitignore
├── README.md
├── ENGINEERING_CONSTITUTION.md
├── CLAUDE.md
└── AGENTS.md
```

## 2. Source Structure

```
src/
├── app/                  # Next.js App Router (routes only)
│   ├── (auth)/           # Auth route groups (login, register, etc.)
│   ├── (dashboard)/      # Dashboard route group
│   ├── api/              # API routes
│   ├── layout.tsx
│   └── page.tsx
├── features/             # Feature modules
│   ├── dashboard/
│   │   ├── components/   # Feature-specific components
│   │   ├── hooks/        # Feature-specific hooks
│   │   ├── services/     # Feature-specific services
│   │   ├── types/        # Feature-specific types
│   │   ├── schemas/      # Zod validation schemas
│   │   ├── actions/      # Server actions
│   │   ├── constants/    # Feature constants
│   │   └── utils/        # Feature utilities
│   ├── products/
│   └── auth/
├── components/           # Shared components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components (Header, Footer, Container)
│   ├── shared/           # Shared business components
│   └── <feature>/        # Feature-specific shared components
├── config/               # Configuration files
├── constants/            # Global constants
├── hooks/                # Global custom hooks
├── lib/                  # Utility functions
├── providers/            # React context providers
├── services/             # Global services (only if not feature-specific)
├── types/                # Global type definitions
├── utils/                # Global utilities
└── middleware.ts         # Next.js middleware
```

## 3. Feature Folder Rules

**Rule**: Every feature folder must contain only the subfolders it uses.  
**Rule**: No empty folders.  
**Rule**: No `index.ts` files unless necessary for barrel exports.  
**Rule**: Feature components go in `features/<feature>/components/`, not `components/<feature>/`.  
**Rule**: Feature hooks go in `features/<feature>/hooks/`, not `hooks/`.

## 4. Component Placement

| Type             | Location                             | Example                                                            |
| ---------------- | ------------------------------------ | ------------------------------------------------------------------ |
| shadcn/ui        | `src/components/ui/`                 | `button.tsx`, `input.tsx`                                          |
| Layout           | `src/components/layout/`             | `header.tsx`, `footer.tsx`                                         |
| Shared business  | `src/components/shared/`             | `empty-state.tsx`, `error-boundary.tsx`                            |
| Feature-specific | `src/features/<feature>/components/` | `product-card.tsx`                                                 |
| Page-specific    | Same folder as page                  | `dashboard/page.tsx` imports from `features/dashboard/components/` |

## 5. Service Placement

| Type             | Location                           | Example                                  |
| ---------------- | ---------------------------------- | ---------------------------------------- |
| Feature-specific | `src/features/<feature>/services/` | `products/product-queries.ts`            |
| Cross-feature    | `src/services/`                    | `auth.ts` (if used by multiple features) |

## 6. Forbidden Patterns

- No `src/components/misc/` or `src/components/temp/`.
- No `src/utils/helpers/` or `src/utils/misc/`.
- No `src/hooks/custom/` or `src/hooks/use-form/` (hooks belong in features).
- No `src/types/generated/` (generated types belong in their domain).
- No `src/constants/config/` (config belongs in `src/config/`).

## 7. Naming Within Folders

- Components: PascalCase (`ProductCard.tsx`)
- Hooks: camelCase with `use` prefix (`use-media-query.ts`)
- Services: camelCase (`product-queries.ts`)
- Types: camelCase (`products.ts`) or PascalCase (`index.ts` for barrel)
- Utils: camelCase (`format-price.ts`)
- Constants: camelCase (`products.ts`)
