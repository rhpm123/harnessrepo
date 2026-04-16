# Design

Design system and guidelines for Harness Engineering

## Overview

This document defines the design system, component patterns, and guidelines used throughout the project.

## Design Principles

### 1. Consistency
- Use established design tokens
- Follow component library guidelines
- Maintain consistent spacing and typography

### 2. Accessibility
- WCAG 2.1 AA compliance minimum
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

### 3. Performance
- Optimize bundle size
- Lazy load non-critical components
- Efficient animations

### 4. Maintainability
- Clear component boundaries
- Documented props and events
- Consistent code style

---

## Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | [ ] | Primary actions |
| `--color-secondary` | [ ] | Secondary actions |
| `--color-background` | [ ] | Page backgrounds |
| `--color-surface` | [ ] | Card/surface backgrounds |
| `--color-text-primary` | [ ] | Primary text |
| `--color-text-secondary` | [ ] | Secondary text |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-family-base` | [ ] | Body text |
| `--font-family-heading` | [ ] | Headings |
| `--font-size-sm` | [ ] | Small text |
| `--font-size-base` | [ ] | Base text |
| `--font-size-lg` | [ ] | Large text |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Tight spacing |
| `--space-sm` | 8px | Small spacing |
| `--space-md` | 16px | Medium spacing |
| `--space-lg` | 24px | Large spacing |
| `--space-xl` | 32px | Extra large |

---

## Component Patterns

### Button

```html
<!-- Primary Button -->
<button class="btn btn-primary">
  Click me
</button>

<!-- Secondary Button -->
<button class="btn btn-secondary">
  Cancel
</button>

<!-- Icon Button -->
<button class="btn btn-icon">
  <svg>...</svg>
</button>
```

### Card

```html
<!-- Basic Card -->
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here.</p>
</div>

<!-- Card with Image -->
<div class="card">
  <img src="..." alt="...">
  <h3>Card Title</h3>
  <p>Card content.</p>
  <button class="btn">Learn More</button>
</div>
```

### Form Input

```html
<!-- Text Input -->
<input
  type="text"
  class="input"
  placeholder="Enter text..."
  name="username"
>

<!-- Input with Label -->
<div class="form-group">
  <label for="email">Email</label>
  <input
    type="email"
    class="input"
    id="email"
    name="email"
  >
  <span class="error">Please enter a valid email</span>
</div>
```

---

## Layout Guidelines

### Grid System

```
┌─────────────────────────────────────┐
│  8px gutter                         │
│  ┌─────┬─────┬─────┬─────┐          │
│  │     │     │     │     │  12-col  │
│  │ col │ col │ col │ col │  grid    │
│  │ 1   │ 2   │ 3   │ 4   │          │
│  └─────┴─────┴─────┴─────┘          │
└─────────────────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Min Width | Use Case |
|------------|-----------|----------|
| xs | 0 | Phones |
| sm | 576px | Large phones |
| md | 768px | Tablets |
| lg | 992px | Desktops |
| xl | 1200px | Large desktops |

---

## Icon Usage

### When to Use Icons

- ✅ Visual shorthand (search, settings, user)
- ✅ Navigation indicators
- ✅ Status indicators
- ❌ Replace meaningful text

### Icon Sizing

```html
<!-- Small (16px) -->
<svg class="icon icon-sm">...</svg>

<!-- Medium (20px) -->
<svg class="icon">...</svg>

<!-- Large (24px) -->
<svg class="icon icon-lg">...</svg>
```

---

## Animation Guidelines

### Duration

| Type | Duration | Use Case |
|------|----------|----------|
| Fast | 150ms | Micro-interactions |
| Normal | 300ms | Page transitions |
| Slow | 600ms+ | Hero animations |

### Easing

- Use `ease-out` for most animations
- Use `ease-in-out` for back-and-forth
- Avoid `linear` except for specific cases

---

## Accessibility Checklist

For each component:

- [ ] Semantic HTML used
- [ ] ARIA labels where needed
- [ ] Keyboard focus visible
- [ ] Color contrast passes WCAG AA
- [ ] Screen reader tested
- [ ] Error messages announced

---

## Next Steps

1. [ ] Finalize color palette
2. [ ] Document all components
3. [ ] Create component stories
4. [ ] Set up design system library
