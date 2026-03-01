# Roadmap

Current status and planned features for Sneakify.

## Phase 1: Foundation (Complete)

The core frontend application is built and functional.

- [x] Next.js 16 App Router setup with TypeScript strict mode
- [x] Homepage with hero, featured products, brands, women's section, offers, new collection, newsletter
- [x] Auth pages (login + signup) with form UI and placeholder toasts
- [x] Sneakers catalog page with brand and category filtering
- [x] Responsive design with mobile navigation (Radix Dialog drawer)
- [x] Animation system with motion/react (FadeIn, ScaleIn, StaggerContainer)
- [x] Component library (Button, Badge, Input, SneakerCard, SectionHeader)
- [x] Static product data with typed query functions
- [x] Tailwind CSS v4 with CSS custom properties design token system
- [x] Original product images migrated from PHP project

## Phase 2: Supabase Auth Integration

Wire up real authentication using Supabase.

- [ ] Install `@supabase/supabase-js` and `@supabase/ssr`
- [ ] Set up Supabase project and configure environment variables
- [ ] Create Supabase client utilities (browser client, server client)
- [ ] Connect login form to `supabase.auth.signInWithPassword()`
- [ ] Connect signup form to `supabase.auth.signUp()`
- [ ] Add auth state management (session provider or server-side check)
- [ ] Implement middleware for route protection (`/account`, etc.)
- [ ] Add sign-out functionality to navbar
- [ ] Show authenticated user state in navbar (avatar, name)
- [ ] Add email verification flow
- [ ] Add password reset / forgot password page
- [ ] Consider social auth providers (Google, GitHub)

## Phase 3: Enhanced Features

Expand the platform with core e-commerce functionality.

### Product Detail Pages

- [ ] Create `/sneakers/[slug]` dynamic route
- [ ] Product detail layout (large image gallery, description, sizing)
- [ ] Related products section
- [ ] Breadcrumb navigation

### Shopping Cart

- [ ] Cart state management (React context or Zustand)
- [ ] Add to cart from product cards and detail pages
- [ ] Cart drawer / sheet in navbar
- [ ] Cart item quantity adjustment
- [ ] Cart total calculation
- [ ] Persist cart in localStorage (or Supabase for authenticated users)

### Search

- [ ] Search input in navbar
- [ ] Search results page or dropdown
- [ ] Filter by name, brand, category, price range
- [ ] Debounced search input

### Dark Mode

- [ ] Define dark mode CSS custom property values
- [ ] Theme toggle component in navbar
- [ ] Persist theme preference (localStorage + system preference detection)
- [ ] Ensure all components render correctly in both themes

### Wishlist / Favorites

- [ ] Heart icon on product cards
- [ ] Wishlist page for authenticated users
- [ ] Persist wishlist in Supabase (auth required)
- [ ] Optimistic UI updates

### Product Data Migration

- [ ] Create Supabase products table with RLS policies
- [ ] Seed database with current static product data
- [ ] Replace static imports with Supabase queries
- [ ] Server Component data fetching (no client-side loading states for initial data)

## Phase 4: Production Hardening

Polish and optimize for production deployment.

### SEO

- [ ] Per-page metadata with `generateMetadata`
- [ ] Open Graph images (static or `next/og` generated)
- [ ] JSON-LD structured data for products
- [ ] Sitemap generation (`sitemap.ts`)
- [ ] robots.txt configuration

### Performance

- [ ] Image optimization audit (sizes, formats, priority flags)
- [ ] Lazy loading for below-fold images
- [ ] Bundle analysis and code splitting review
- [ ] Core Web Vitals audit (LCP, CLS, INP)
- [ ] Consider `loading.tsx` skeletons for dynamic routes

### Accessibility

- [ ] Full keyboard navigation audit
- [ ] Screen reader testing (VoiceOver, NVDA)
- [ ] Focus management on route changes
- [ ] ARIA labels and roles audit
- [ ] Color contrast verification (WCAG AA minimum)
- [ ] Skip-to-content link
- [ ] Reduced motion media query support for animations

### Monitoring and Analytics

- [ ] Error monitoring (Sentry or similar)
- [ ] Analytics integration (Vercel Analytics, Plausible, or PostHog)
- [ ] Performance monitoring (Vercel Speed Insights)
- [ ] Uptime monitoring

### Testing

- [ ] Unit tests for utility functions and data queries
- [ ] Component tests with React Testing Library
- [ ] E2E tests with Playwright (auth flow, filtering, navigation)
- [ ] Visual regression tests

### Infrastructure

- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Preview deployments for PRs
- [ ] Environment variable management for staging vs production
- [ ] Rate limiting on auth endpoints
- [ ] CSP headers configuration
