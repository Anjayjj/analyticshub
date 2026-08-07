# Coding Standards

## 1. General Principles

- Write code for humans first, machines second.
- Prefer clarity over cleverness.
- Keep functions small and focused.
- One concept per line.
- Avoid nested callbacks; use async/await.

## 2. Naming Conventions

| Type              | Convention           | Example                   |
| ----------------- | -------------------- | ------------------------- |
| File              | kebab-case           | `product-card.tsx`        |
| Component         | PascalCase           | `ProductCard`             |
| Function/Variable | camelCase            | `getProductBySlug`        |
| Constant          | UPPER_SNAKE_CASE     | `MAX_RETRY_COUNT`         |
| Type/Interface    | PascalCase           | `ProductWithRelations`    |
| Boolean           | is/has/should prefix | `isActive`, `hasError`    |
| Event Handler     | on/handle prefix     | `onClick`, `handleSubmit` |
| Hook              | use prefix           | `useMediaQuery`           |

## 3. TypeScript

- Use `strict` mode in `tsconfig.json`.
- Prefer `interface` for object shapes, `type` for unions/aliases.
- Use type inference when the type is obvious.
- Avoid `any`; use `unknown` if the type is truly unknown.
- Use generics for reusable functions.

## 4. Functions

- Maximum 20 lines per function.
- Maximum 3 parameters per function.
- Return early to avoid deep nesting.
- Use descriptive names that explain intent.
- No side effects in pure functions.

## 5. Imports

- Group imports: external, internal, types, styles.
- Use path aliases (`@/`) for all internal imports.
- No relative imports crossing more than one directory level.
- Avoid barrel imports for large modules.

## 6. Comments

- Comments explain **why**, not **what**.
- No commented-out code; use Git history instead.
- JSDoc for public APIs and complex functions.
- TODO comments must include an issue number.

## 7. Error Handling

- Use typed errors, not strings.
- Catch errors at the appropriate level.
- Log errors with context (userId, requestId, etc.).
- Show user-friendly messages; log technical details.

## 8. Async/Await

- Always use async/await; avoid `.then()`.
- Handle errors with try/catch.
- Run independent promises in parallel with `Promise.all`.
- Avoid async functions in render paths.

## 9. React

- Use functional components only.
- Hooks at the top level; no conditional hooks.
- Extract custom hooks for reusable logic.
- Use `useCallback` and `useMemo` only when profiling shows benefit.

## 10. Formatting

- Use Prettier with project config.
- Max line length: 100 characters.
- Use semicolons.
- Single quotes for strings.
- Trailing commas in multi-line structures.
