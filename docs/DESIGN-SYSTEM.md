# Design System

Visual language, component library, and animation patterns used throughout Sneakify.

## Color Palette

All colors are defined as CSS custom properties on `:root` and mapped to Tailwind tokens via `@theme inline`.

### Core Colors

| Token | Value | Tailwind Class | Usage |
|-------|-------|---------------|-------|
| `--background` | `#ffffff` | `bg-background` | Page background |
| `--foreground` | `#0a0a0a` | `text-foreground` | Primary text |
| `--primary` | `#141414` | `bg-primary` | Buttons, strong elements |
| `--primary-foreground` | `#ffffff` | `text-primary-foreground` | Text on primary backgrounds |
| `--muted` | `#f2f2f2` | `bg-muted` | Subtle backgrounds, card backgrounds |
| `--muted-foreground` | `#8a8a8a` | `text-muted-foreground` | Secondary text, labels |
| `--accent` | `#f97316` | `bg-accent` | CTAs, links, highlights |
| `--accent-foreground` | `#ffffff` | `text-accent-foreground` | Text on accent backgrounds |
| `--border` | `#e5e5e5` | `border-border` | Card borders, dividers |
| `--ring` | `#141414` | `ring-ring` | Focus ring color |
| `--input` | `#e5e5e5` | `border-input` | Input borders |

### Accent Color Rationale

The accent color is orange (`#f97316` -- Tailwind's `orange-500`). It was chosen for:
- High contrast against the neutral black/white/gray palette
- Energy and dynamism fitting a sneaker brand
- Strong CTA visibility without feeling aggressive
- Works well against both light backgrounds and the dark footer/newsletter sections

### Border Radius

| Token | Value | Tailwind Class |
|-------|-------|---------------|
| `--radius` | `0.75rem` (12px) | `rounded-lg` |
| `--radius-sm` | `0.5rem` (8px) | `rounded-sm` |
| `--radius-md` | `0.625rem` (10px) | `rounded-md` |
| `--radius-xl` | `1rem` (16px) | `rounded-xl` |

Cards and containers use `rounded-2xl` (1rem) for a soft, modern look.

## Typography

### Font Families

| Font | Variable | Tailwind Class | Weights | Usage |
|------|----------|---------------|---------|-------|
| Poppins | `--font-poppins` | `font-sans` (default) | 300, 400, 500, 600, 700 | All body text, UI elements |
| Plus Jakarta Sans | `--font-plus-jakarta-sans` | `font-display` | 700, 800 | Hero headlines, section titles |

Both fonts are loaded via `next/font/google` with automatic subsetting and zero layout shift.

### Type Scale

| Element | Classes | Usage |
|---------|---------|-------|
| Hero headline | `font-display text-4xl md:text-6xl font-extrabold` | Main hero text |
| Section title | `font-display text-2xl font-semibold uppercase tracking-wider` | Section headers via `SectionHeader` |
| Card title | `font-semibold text-foreground` | Product names in `SneakerCard` |
| Body text | `text-muted-foreground` (default size) | Descriptions, paragraphs |
| Small label | `text-xs uppercase tracking-wide text-muted-foreground` | Brand labels, category tags |
| Button text | `text-sm font-medium` | Default button size |
| Price | `font-bold text-foreground` | Product prices |
| Old price | `text-sm text-muted-foreground line-through` | Crossed-out original prices |

### Usage Rules

- **Display font** (`font-display`): Only for hero headlines and section headers. Never for body text.
- **Uppercase tracking**: Used on section headers (`tracking-wider`) and small labels (`tracking-wide`, `tracking-widest`). Never on body paragraphs.
- **Font weight hierarchy**: 700/800 for headlines, 600 for component titles, 500 for nav links, 400 for body text.

## Component Library

### Button

**File**: `src/components/ui/button.tsx`

Built with CVA. Supports `asChild` prop via Radix Slot for rendering as links.

#### Variants

| Variant | Visual | Usage |
|---------|--------|-------|
| `default` | Dark background (`bg-primary`), white text | Primary actions |
| `accent` | Orange background (`bg-accent`), white text | CTAs (Shop Now, Explore, Subscribe) |
| `outline` | Transparent with border, fills on hover | Filter toggles, secondary actions |
| `ghost` | Transparent, muted hover | Subtle actions |
| `link` | Underline on hover, no background | Inline text links |

#### Sizes

| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| `default` | `h-11` (44px) | `px-6` | `text-sm` |
| `sm` | `h-9` (36px) | `px-4` | `text-xs` |
| `lg` | `h-12` (48px) | `px-8` | `text-base` |
| `icon` | `h-10 w-10` (40px) | -- | -- |

All buttons have a subtle `hover:-translate-y-0.5` lift effect (except ghost and link).

#### Props

```tsx
type ButtonProps = ComponentPropsWithRef<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;  // Render as child element (e.g., <Link>)
  };
```

### Badge

**File**: `src/components/ui/badge.tsx`

Pill-shaped labels for product tags.

| Variant | Visual | Usage |
|---------|--------|-------|
| `default` | Dark background | General labels |
| `sale` | Orange background | Sale/discount indicators |
| `new` | Green background (`bg-emerald-500`) | New product markers |
| `outline` | Border only | Subtle tags |

All badges use `rounded-full`, `px-2.5 py-0.5`, `text-xs font-semibold`.

### Input

**File**: `src/components/ui/input.tsx`

Styled text input with consistent sizing and focus states.

- Height: `h-11` (44px) to match button default size
- Border: `border-input` with `rounded-lg`
- Focus: `focus-visible:ring-2 focus-visible:ring-ring`
- Accepts all native `<input>` props via `ComponentPropsWithRef<"input">`

### SneakerCard

**File**: `src/components/sneaker-card.tsx`

Product display card with hover animation.

- Rounded container with border and shadow
- Product image centered on muted background
- Brand label (uppercase, small), product name, and price
- Optional "Sale" badge (when `isFeatured && hasDiscount`)
- Optional "New" badge (when `isNew`)
- Whole card is a link to `/sneakers/[slug]`
- `whileHover` scale animation (1.03x)
- Image scales to 1.1x on hover via CSS transition

### SectionHeader

**File**: `src/components/section-header.tsx`

Reusable section title block.

- Orange accent bar (12px wide, 4px tall) centered above title
- Display font, uppercase, wide tracking
- Optional subtitle in muted text
- Centered layout with bottom margin (`mb-12`)

```tsx
<SectionHeader title="Featured" subtitle="Check out our top picks" />
```

## Animation Patterns

All animation wrappers live in `src/components/motion-wrapper.tsx` and use `motion/react`.

### FadeIn

Fades content up into view when it enters the viewport.

```tsx
<FadeIn delay={0.2} className="...">
  {children}
</FadeIn>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Content to animate |
| `className` | `string` | `undefined` | Additional classes |
| `delay` | `number` | `0` | Delay in seconds before animation starts |

Animation: `opacity: 0 -> 1`, `y: 30px -> 0`. Duration: 0.6s. Triggers once.

### ScaleIn

Scales content in from slightly smaller when it enters the viewport.

```tsx
<ScaleIn delay={0.15} className="...">
  {children}
</ScaleIn>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Content to animate |
| `className` | `string` | `undefined` | Additional classes |
| `delay` | `number` | `0` | Delay in seconds |

Animation: `opacity: 0 -> 1`, `scale: 0.95 -> 1`. Duration: 0.5s. Triggers once.

### StaggerContainer + StaggerItem

Parent-child pair for staggered grid animations. The container orchestrates timing; items define their individual animation.

```tsx
<StaggerContainer className="grid grid-cols-3 gap-6">
  {items.map(item => (
    <StaggerItem key={item.id}>
      <SneakerCard product={item} />
    </StaggerItem>
  ))}
</StaggerContainer>
```

- Container staggers children by **0.1s** intervals
- Each item fades up: `opacity: 0 -> 1`, `y: 20px -> 0`
- Duration per item: 0.5s
- Triggers once when container enters viewport

### Shared Animation Config

- **Easing**: `[0.21, 0.47, 0.32, 0.98]` -- smooth ease-out curve used across all wrappers
- **Viewport margin**: `-100px` -- triggers animation 100px before element is visible
- **Once**: `true` -- all viewport animations play only once

## Spacing Conventions

| Context | Pattern |
|---------|---------|
| Page horizontal padding | `px-6` (24px) |
| Max content width | `max-w-7xl` (80rem / 1280px) with `mx-auto` |
| Section vertical padding | `py-16` to `py-24` (64-96px) |
| Grid gaps | `gap-6` (24px) standard |
| Card internal padding | `p-4` to `p-8` (16-32px) |
| Section header bottom margin | `mb-12` (48px) |
| Stack spacing | `space-y-1` to `space-y-4` depending on context |

## Responsive Breakpoints

Tailwind v4 default breakpoints are used:

| Breakpoint | Width | Usage |
|------------|-------|-------|
| `sm` | 640px | 2-column grids, form layout changes |
| `md` | 768px | Desktop navigation visible, hide mobile menu button, 3-column grids |
| `lg` | 1024px | 4-column grids, expanded layouts |

### Responsive Patterns

- **Navigation**: Mobile hamburger menu (Radix Dialog drawer) below `md`, horizontal nav at `md+`
- **Product grids**: 1 col -> 2 col (`sm`) -> 3 col (`md`) -> 4 col (`lg`)
- **Hero**: Stacked (text above image) on mobile, side-by-side at `md`
- **Auth forms**: Single column on mobile, split panel (image + form) at `md`
- **Brand cards**: Stacked on mobile, 2-column grid at `md`
- **Hero product circle**: 300px on mobile, 400px at `md`
