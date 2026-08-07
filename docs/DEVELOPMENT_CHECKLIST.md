# Development Checklist

Use this checklist for every pull request before merging.

## Pre-Development

- [ ] Read the Engineering Constitution
- [ ] Understand the feature requirements
- [ ] Check for existing similar components/services
- [ ] Plan the folder structure following Folder Standard
- [ ] Create a feature branch from `develop`

## During Development

### Architecture

- [ ] Code follows Feature-First Architecture
- [ ] Components are in `src/features/<feature>/components/`
- [ ] Services are in `src/features/<feature>/services/`
- [ ] No code in `src/app/` except route files
- [ ] Server Components used by default
- [ ] Client Components only when necessary

### Code Quality

- [ ] No duplicated code
- [ ] No commented-out code
- [ ] No `console.log` in production code
- [ ] No hardcoded values (use env vars or constants)
- [ ] Functions are small and focused (< 20 lines)
- [ ] No deeply nested code (> 3 levels)

### TypeScript

- [ ] No `any` types without justification
- [ ] All props are typed with interfaces
- [ ] All return types are explicit
- [ ] No type assertions (`as`) without justification
- [ ] Path aliases used (`@/`)

### Styling

- [ ] Tailwind classes used for styling
- [ ] No inline styles
- [ ] `cn()` used for conditional classes
- [ ] Design tokens used for colors/spacing
- [ ] Responsive breakpoints considered

### Accessibility

- [ ] Semantic HTML used
- [ ] Keyboard navigation works
- [ ] ARIA labels on icon-only buttons
- [ ] Focus states visible
- [ ] Color contrast sufficient

### Performance

- [ ] Server Components used
- [ ] Images use `next/image`
- [ ] No unnecessary re-renders
- [ ] Large components lazy-loaded

### Security

- [ ] Input validated with Zod
- [ ] No sensitive data exposed
- [ ] Auth/authorization verified server-side
- [ ] No SQL injection vulnerabilities

## Before Submitting PR

### Testing

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] E2E tests pass (if applicable)
- [ ] Manual testing completed
- [ ] Edge cases considered

### Build & Lint

- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] `pnpm build` passes
- [ ] `pnpm format` passes

### Documentation

- [ ] Complex logic has comments
- [ ] README updated if needed
- [ ] API documentation updated if needed
- [ ] CHANGELOG updated if needed

### PR Quality

- [ ] PR title follows Conventional Commits
- [ ] PR description is clear and complete
- [ ] Screenshots added for UI changes
- [ ] Breaking changes documented
- [ ] Migration steps included if needed

### Review

- [ ] Self-review completed
- [ ] At least one reviewer assigned
- [ ] CI checks passing
- [ ] All review comments addressed

## Post-Merge

- [ ] Deploy to staging and verify
- [ ] Monitor for errors
- [ ] Update project board
- [ ] Close related issues
- [ ] Notify stakeholders if needed
