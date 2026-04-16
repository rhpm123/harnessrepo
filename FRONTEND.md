# Frontend

Frontend specifications and guidelines for Harness Engineering

## Overview

This document defines frontend architecture, component structure, and development guidelines.

## Tech Stack

### Framework

- [ ] **Framework**: React / Vue / Angular / [Choose one]
- [ ] **Language**: TypeScript
- [ ] **State**: Zustand / Redux / Pinia / [Choose one]
- [ ] **Routing**: React Router / Vue Router / [Choose one]
- [ ] **Styling**: Tailwind CSS / CSS Modules / [Choose one]

### Build Tool

- [ ] **Builder**: Vite / Webpack / [Choose one]
- [ ] **Language Server**: Biome / ESLint + Prettier

---

## Project Structure

```
src/frontend/
├── components/
│   ├── ui/                   # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   ├── layout/               # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── sidebar.tsx
│   └── features/             # Feature-specific components
│       ├── onboarding/
│       └── dashboard/
├── hooks/                    # Custom hooks
│   ├── useAuth.ts
│   └── useTheme.ts
├── stores/                   # State stores
│   ├── auth.store.ts
│   └── ui.store.ts
├── routes/                   # Route definitions
│   ├── index.tsx
│   └── pages/
│       ├── home.tsx
│       └── login.tsx
├── utils/                    # Utility functions
│   ├── formatDate.ts
│   └── validateInput.ts
├── styles/                   # Global styles
│   ├── tailwind.config.ts
│   └── global.css
└── types/                    # TypeScript types
    ├── index.ts
    └── user.ts
```

---

## Component Guidelines

### Component Size

- **Max lines**: 100 lines per component
- **Single file**: Each component in its own file
- **Complexity**: Split complex components into sub-components

### Component Structure

```typescript
// Example component structure
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
}) => {
  // Hook definitions
  const handleClick = useCallback(() => {
    if (!disabled && onClick) onClick()
  }, [disabled, onClick])

  // Styles
  const baseStyle = 'btn'
  const variantStyle = `btn-${variant}`
  const disabledStyle = disabled ? 'btn-disabled' : ''

  return (
    <button
      className={cx(baseStyle, variantStyle, disabledStyle)}
      onClick={handleClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
```

### Props Documentation

```typescript
interface ButtonProps {
  /** Button children content */
  children: React.ReactNode
  /** Button variant: primary | secondary | danger */
  variant?: 'primary' | 'secondary' | 'danger'
  /** Click handler */
  onClick?: () => void
  /** Disabled state */
  disabled?: boolean
}
```

---

## State Management

### Global State

```typescript
// stores/auth.store.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (credentials: Credentials) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (credentials) => {
    const user = await api.login(credentials)
    set({ user, isAuthenticated: true })
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}))
```

### Local State

- Use React hooks / composables for component-local state
- Use state hoisting when parent-child relationship exists
- Avoid prop drilling when possible

---

## Styling Guidelines

### Tailwind Utility Classes

```html
<!-- Good: Atomic classes -->
<div class="flex items-center justify-between gap-4">
  ...
</div>

<!-- Bad: Magic numbers -->
<div class="flex 123 456">
  ...
</div>
```

### CSS Modules

```css
/* components/Card.module.css */
.card = {
  padding: 'var(--space-md)',
  borderRadius: 'var(--radius-md)',
  boxShadow: 'var(--shadow-sm)',
}

.cardHeader = {
  marginBottom: 'var(--space-sm)',
}
```

---

## Performance Guidelines

### Bundle Size

- **Target**: < 500KB (initial), < 2MB (total)
- **Strategy**: Tree shaking, code splitting

### Image Optimization

```typescript
// Use lazy loading for images
const Image = dynamic(
  () => import('./components/Image').then(mod => mod.Image),
  { ssr: false }
)
```

### Component Lazy Loading

```typescript
// Lazy load route components
const DashboardPage = lazy(() =>
  import('./pages/Dashboard').then(mod => ({ default: mod.DashboardPage }))
)
```

---

## Testing Strategy

### Unit Tests

- Test individual components in isolation
- Test utility functions
- Mock external dependencies

```typescript
// tests/components/Button.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from '../../components/Button'

test('renders button with children', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
})

test('calls onClick when clicked', async () => {
  const handleClick = vi.fn()
  render(<Button onClick={handleClick}>Click me</Button>)
  
  await userEvent.click(screen.getByRole('button'))
  expect(handleClick).toHaveBeenCalled()
})
```

---

## Next Steps

1. [ ] Select tech stack
2. [ ] Set up build tooling
3. [ ] Create base components
4. [ ] Write component tests
