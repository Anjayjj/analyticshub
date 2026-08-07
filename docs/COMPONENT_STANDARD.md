# Component Standard

## 1. Component Anatomy

Every component must follow this structure:

```tsx
// 1. Imports (external, internal, types, styles)
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ComponentProps } from "@/types";

// 2. Interface/Type definition
interface ComponentProps {
  title: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

// 3. Component implementation
export function Component({ title, onClick, children, className }: ComponentProps) {
  // 4. Hooks
  const [isOpen, setIsOpen] = useState(false);

  // 5. Derived state
  const hasChildren = Boolean(children);

  // 6. Event handlers
  const handleClick = () => {
    setIsOpen(true);
    onClick?.();
  };

  // 7. Render
  return <div className={cn("base-classes", className)}>{/* JSX */}</div>;
}

// 8. Default export (only if necessary)
export default Component;
```

## 2. Component Rules

### 2.1 Props

- Use TypeScript interfaces for props.
- Provide default values for optional props.
- Use `className` prop for styling extensions.
- Use `children` prop for content injection.
- Avoid prop drilling; use composition instead.

### 2.2 Styling

- Use Tailwind utility classes.
- Use `cn()` for conditional classes.
- No inline styles unless absolutely necessary.
- Use design tokens (CSS variables) for colors.

### 2.3 Accessibility

- Add `aria-label` to icon-only buttons.
- Use semantic HTML elements.
- Ensure keyboard navigation works.
- Provide visible focus states.

### 2.4 Performance

- Use Server Components by default.
- Lazy load heavy client components.
- Use `React.memo` only when profiling shows benefit.
- Avoid unnecessary re-renders.

## 3. Component Types

### 3.1 Presentational Components

- Receive data via props.
- No internal state (or minimal).
- No side effects.
- Highly reusable.

### 3.2 Container Components

- Manage state and side effects.
- Fetch data.
- Handle business logic.
- Composed of presentational components.

### 3.3 Page Components

- Located in `src/app/`.
- Compose container and presentational components.
- Handle routing and data fetching.
- Export as default.

## 4. Component File Structure

```
src/features/products/components/
├── product-card.tsx          # Main component
├── product-card.skeleton.tsx # Loading skeleton
├── product-card.test.tsx     # Tests (if applicable)
└── index.ts                  # Barrel export (optional)
```

## 5. Naming Conventions

| Component Type | Naming              | Example                |
| -------------- | ------------------- | ---------------------- |
| Display        | Noun                | `ProductCard`          |
| Action         | Verb + Noun         | `AddToCartButton`      |
| Layout         | Layout + Noun       | `ProductGridLayout`    |
| Container      | Feature + Container | `ProductListContainer` |
| Page           | Page suffix         | `ProductPage`          |

## 6. Reusability Checklist

Before creating a new component, verify:

- [ ] Does a similar component already exist?
- [ ] Can an existing component be extended instead?
- [ ] Is this component used in more than one place?
- [ ] Are the props generic enough for reuse?
- [ ] Is the styling customizable via `className`?
