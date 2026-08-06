# AnalyticsHub

Analytics-as-a-Service Platform built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Prisma, and PostgreSQL.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Auth**: Auth.js (NextAuth)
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
pnpm db:generate

# Run migrations
pnpm db:push

# Seed the database
pnpm db:seed
```

### Development

```bash
# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    (auth)/               # Authentication routes
    (dashboard)/          # Dashboard routes
    api/                  # API routes
  components/
    layout/               # Layout components (Header, Footer, etc.)
    shared/               # Shared components (ErrorBoundary, LoadingSkeleton)
    ui/                   # shadcn/ui components
  features/               # Feature-based modules
  hooks/                  # Custom React hooks
  lib/                    # Utility functions and helpers
  providers/              # React context providers
  config/                 # Configuration files
  prisma/                 # Prisma schema and migrations
  services/               # Service layer (API calls, business logic)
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

Ensure all required environment variables are set in your deployment environment:

- `DATABASE_URL` - PostgreSQL connection string
- `AUTH_SECRET` - Auth.js secret key
- `AUTH_URL` - Application URL
- `NEXT_PUBLIC_APP_URL` - Public application URL

## License

Proprietary - All rights reserved.
