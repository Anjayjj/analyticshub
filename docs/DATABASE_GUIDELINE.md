# Database Guideline

## 1. Schema Design

### 1.1 Naming

- Tables: snake_case plural (`users`, `product_categories`)
- Columns: snake_case (`created_at`, `is_active`)
- Foreign keys: `<table>_id` (`user_id`, `product_id`)
- Indexes: `idx_<table>_<column>` (`idx_users_email`)

### 1.2 Data Types

| Data        | Type                          | Notes                            |
| ----------- | ----------------------------- | -------------------------------- |
| ID          | `String @id @default(cuid())` | Use CUID for distributed systems |
| Boolean     | `Boolean @default(false)`     | Always provide default           |
| Timestamps  | `DateTime @default(now())`    | `createdAt`, `updatedAt`         |
| Soft delete | `DateTime?`                   | `deletedAt` nullable             |
| Money       | `Decimal @db.Decimal(10, 2)`  | Never use Float for money        |
| JSON        | `Json?`                       | For flexible/nested data         |
| Status      | `String` + Enum               | Use enums for fixed sets         |
| Text        | `String @db.Text`             | For long text content            |

### 1.3 Relations

- Use explicit relation names for clarity.
- Every relation must have an opposite field.
- Use `onDelete: Cascade` for dependent records.
- Use `onDelete: SetNull` for optional references.
- Use `onDelete: Restrict` to prevent accidental deletion.

## 2. Migrations

### 2.1 Creating Migrations

```bash
pnpm db:migrate --name <description>
```

**Rule**: Migration names must be descriptive (`add_favorites_table`, not `migration_001`).  
**Rule**: Review generated SQL before applying.  
**Rule**: Never edit applied migrations.

### 2.2 Migration Rules

- All migrations must be backward compatible.
- Never drop columns in the same migration they are added.
- Add columns as nullable first, backfill, then make required.
- Use transactions for complex schema changes.

## 3. Soft Delete

### 3.1 Implementation

- Add `deletedAt DateTime?` to all user-facing models.
- All queries must filter `deletedAt: null`.
- Implement Prisma middleware for global soft delete:

```typescript
prisma.$use(async (params, next) => {
  if (params.action === "findMany" || params.action === "findFirst") {
    params.args.where = { ...params.args.where, deletedAt: null };
  }
  return next(params);
});
```

### 3.2 Restoration

- Provide an `undelete` function that sets `deletedAt: null`.
- Log all delete/restore actions to `AuditLog`.

## 4. Indexing Strategy

### 4.1 Required Indexes

- All foreign keys.
- All fields used in `where` clauses.
- All fields used in `orderBy`.
- Composite indexes for frequently combined filters.

### 4.2 Index Naming

```
<idx|uq>_<table>_<column1>[_<column2>...]
```

Examples:

- `idx_users_email`
- `idx_products_status_visibility`
- `uq_users_email`

## 5. Query Optimization

### 5.1 Select

- Always use `select` to fetch only needed fields.
- Avoid `include` without `select` in production.
- Use `select` with nested relations.

### 5.2 Pagination

- Use cursor-based pagination for large datasets.
- Use offset pagination for small datasets.
- Always provide `totalCount` for UI pagination.

### 5.3 Batch Operations

- Use `createMany`/`updateMany` for bulk operations.
- Use transactions for related operations.
- Limit batch size to 1000 records.

## 6. Data Integrity

### 6.1 Constraints

- Use `@unique` for business keys.
- Use `@@unique` for composite unique constraints.
- Use `@db.NotNull` for required fields.
- Use check constraints via `@@map` and raw SQL if needed.

### 6.2 Validation

- Validate all data at the application level with Zod.
- Validate data at the database level with constraints.
- Never trust client input.

## 7. Audit Logging

- Log all create, update, delete operations.
- Include: `userId`, `action`, `entityType`, `entityId`, `metadata`, `ipAddress`, `userAgent`.
- Use the existing `AuditLog` model.

## 8. Seeding

### 8.1 Seed Files

- Keep seed files in `prisma/seed.ts`.
- Use environment variables for sensitive data.
- Seed in dependency order (roles → users → products).
- Make seeds idempotent with `upsert`.

### 8.2 Seed Data

- Never commit real user data.
- Use realistic but fake data for development.
- Document seed data sources.
