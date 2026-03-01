# Migration: PHP to Next.js

This document covers the complete rewrite of Sneakify from a PHP/MySQL application to a modern Next.js platform.

## Original Project

**Repository**: [github.com/sethihq/Sneakify](https://github.com/sethihq/Sneakify)

The original Sneakify was a PHP sneaker e-commerce site built in 2022:

- **Stack**: PHP 7.x, MySQL, raw HTML/CSS/JS
- **Hosting**: 000webhost (free tier, now defunct)
- **History**: 4 commits total, last activity in 2022
- **Auth**: Custom PHP login/signup with MySQL
- **Pages**: Homepage, login, signup, product browsing

### Original Features

| Feature | Implementation |
|---------|---------------|
| Homepage | PHP with inline HTML, hero section, featured products, brands, collections, newsletter |
| Login | PHP form posting to MySQL query |
| Signup | PHP form with INSERT into users table |
| Product Display | Hardcoded product data in PHP/HTML |
| Images | Static PNGs in `assets/img/` |
| Styling | Custom CSS with some responsiveness |
| Navigation | HTML navbar with anchor links |

## Security Vulnerabilities in the Original

The PHP codebase had several critical security issues. Every one of these has been addressed in the rewrite.

### 1. SQL Injection

**Original**: Raw user input concatenated directly into SQL queries.

```php
// VULNERABLE: direct string interpolation
$sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";
```

**Fixed**: The Next.js rewrite uses no raw SQL. In Phase 1, all data is static TypeScript. In Phase 2, Supabase will handle queries through its typed SDK with parameterized queries.

### 2. Plain-Text Passwords

**Original**: Passwords stored as plain text in MySQL with no hashing.

```php
// VULNERABLE: plain text password storage and comparison
$sql = "INSERT INTO users VALUES ('$name', '$email', '$password')";
```

**Fixed**: Phase 2 auth uses Supabase Auth, which handles password hashing (bcrypt), token management, and session security automatically.

### 3. Hardcoded Database Credentials

**Original**: Database host, username, password, and database name hardcoded directly in PHP files.

```php
// VULNERABLE: credentials in source code
$conn = mysqli_connect("localhost", "root", "password", "sneakify_db");
```

**Fixed**: No database credentials exist in the codebase. Environment variables (via `.env.local`) will be used for Supabase keys in Phase 2. The `.env.local` file is gitignored.

### 4. No CSRF Protection

**Original**: Forms submitted directly via POST with no CSRF tokens or validation.

**Fixed**: Next.js Server Actions (when used) include built-in CSRF protection. Client-side forms in Phase 1 do not submit to a backend. Phase 2 will use Supabase Auth endpoints which handle CSRF via token-based auth.

### 5. No Input Validation

**Original**: No server-side or client-side input validation beyond basic HTML `required` attributes.

**Fixed**: HTML5 validation on all form inputs (type="email", required). Server-side validation will be added in Phase 2 with Supabase Auth's built-in validation. TypeScript enforces data shape correctness at compile time.

### 6. No HTTPS Enforcement

**Original**: Deployed on 000webhost free tier without HTTPS guarantees.

**Fixed**: Deployed on Vercel with automatic HTTPS, HTTP/2, and HSTS headers.

## Feature Mapping

| Original (PHP) | Rewrite (Next.js) | Notes |
|----------------|-------------------|-------|
| `index.php` homepage | `src/app/page.tsx` + section components | Decomposed into 7 isolated section components |
| `login.php` | `src/app/(auth)/login/page.tsx` + `LoginForm` | Client component, Supabase auth in Phase 2 |
| `signup.php` | `src/app/(auth)/signup/page.tsx` + `SignupForm` | Client component, Supabase auth in Phase 2 |
| Product display (inline) | `src/app/(shop)/sneakers/page.tsx` | Dedicated catalog page with filtering |
| `assets/img/*.png` | `public/images/sneakers/*.png` | Same images, reorganized into `/public` |
| Raw CSS | Tailwind CSS v4 + CSS custom properties | Utility-first with design tokens |
| Inline JS | motion/react animations | Proper animation library with viewport triggers |
| `mysqli_connect()` | Static TypeScript data (Phase 1) | Supabase SDK in Phase 2 |
| No navigation structure | App Router route groups | `(auth)` and `(shop)` groups with shared layouts |
| Basic HTML links | `next/link` with prefetching | Client-side navigation, no full page reloads |
| `<img>` tags | `next/image` with optimization | Automatic format conversion, lazy loading, sizing |

## What Was Kept

### Product Images
All original sneaker product images from `assets/img/` were preserved and moved to `public/images/sneakers/`. The same filenames are used: `featured1.png`, `women1.png`, `new1.png`, `offert.png`, `imghome.png`, etc.

### Product Data
The same products, prices, and categorization from the original site are reflected in `src/lib/data/products.ts`. Product names, brands, and pricing were carried over.

### Section Layout Concept
The homepage follows the same general section flow as the original:
1. Hero with featured product
2. Featured products grid
3. Brand collections
4. Women's sneakers
5. Special offers / promotions
6. New collection
7. Newsletter signup

### Auth Page Structure
Login and signup pages maintain the same split-panel design (image on one side, form on the other) from the original.

## What Was Improved

### Design
- Modern, polished visual design with consistent spacing and typography
- Poppins for body text, Plus Jakarta Sans for display headings
- Orange accent color (`#f97316`) for CTAs and interactive elements
- Consistent border radius, shadow, and hover states across all components
- Proper responsive design with mobile-first approach

### Animations
- Scroll-triggered entrance animations (fade, scale, stagger)
- Hover interactions on product cards (scale + shadow)
- Hero entrance sequence with staggered text and product image
- Bouncing scroll indicator
- Mobile navigation slide-in with backdrop overlay

### Responsiveness
- Full mobile support with hamburger menu
- Responsive grids (1 -> 2 -> 3 -> 4 columns depending on viewport)
- Touch-friendly tap targets
- Mobile-first CSS approach via Tailwind breakpoints

### Code Quality
- TypeScript with strict mode for compile-time type safety
- Component-based architecture with clear separation of concerns
- Reusable UI primitives (Button, Badge, Input) with CVA variants
- Shared animation wrappers to eliminate duplication
- Static data layer with typed query functions
- No inline styles or script tags
- Proper semantic HTML elements (`<section>`, `<nav>`, `<main>`, `<footer>`)

### Performance
- `next/image` for automatic image optimization
- `next/font` for zero-layout-shift font loading
- Server Components by default (client only where interaction is needed)
- Automatic code splitting per route
- Prefetched navigation via `next/link`

### Developer Experience
- Hot module replacement with `bun dev`
- Type checking across the entire codebase
- Path aliases (`@/` -> `./src/`)
- Biome for fast linting and formatting
- Clear project structure with logical file organization
