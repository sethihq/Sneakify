# Architecture

Technical architecture of the Sneakify sneaker e-commerce platform.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16.1.6 |
| Language | TypeScript (strict) | 5.x |
| Runtime | Bun | latest |
| UI Library | React | 19.2.3 |
| Styling | Tailwind CSS | 4.x |
| CSS Utilities | clsx + tailwind-merge | 2.1.1 / 3.5.0 |
| Component Variants | class-variance-authority (CVA) | 0.7.1 |
| Animation | motion (motion/react) | 12.34.3 |
| Icons | lucide-react | 0.575.0 |
| Primitives | Radix UI (Dialog, Label, Slot) | latest |
| Toasts | Sonner | 2.0.7 |
| Linting | Biome | 2.4.4 |
| PostCSS | @tailwindcss/postcss | 4.x |
| Deployment | Vercel | -- |

## Project Structure

```
sneakify/
├── public/
│   └── images/
│       ├── auth/              # Login/signup page imagery
│       │   ├── img-01.png
│       │   └── signup-image.jpg
│       └── sneakers/          # Product images (from original PHP repo)
│           ├── imghome.png    # Hero product (Yeezy)
│           ├── featured*.png  # Featured section products
│           ├── women*.png     # Women's section products
│           ├── new*.png       # New collection products
│           ├── offert.png     # Offers section product
│           └── collection*.png # Brand collection banners
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # Root layout (fonts, metadata, Toaster)
│   │   ├── page.tsx           # Homepage (assembles all sections)
│   │   ├── globals.css        # Tailwind v4 imports + CSS custom properties
│   │   ├── favicon.ico
│   │   ├── (auth)/            # Auth route group (no shared nav/footer)
│   │   │   ├── layout.tsx     # Centered gradient background
│   │   │   ├── login/
│   │   │   │   └── page.tsx   # Login page
│   │   │   └── signup/
│   │   │       └── page.tsx   # Signup page
│   │   └── (shop)/            # Shop route group (shared nav + footer)
│   │       ├── layout.tsx     # Navbar + Footer wrapper
│   │       └── sneakers/
│   │           └── page.tsx   # Full catalog with filtering
│   ├── components/
│   │   ├── ui/                # Primitive UI components
│   │   │   ├── button.tsx     # CVA button with 5 variants, 4 sizes
│   │   │   ├── badge.tsx      # CVA badge with 4 variants
│   │   │   └── input.tsx      # Styled input with focus ring
│   │   ├── sections/          # Homepage section components
│   │   │   ├── hero.tsx       # Full-viewport hero with animated product
│   │   │   ├── featured.tsx   # Featured products grid (3-col)
│   │   │   ├── brands.tsx     # Brand collection cards (2-col)
│   │   │   ├── women.tsx      # Women's sneakers grid (4-col)
│   │   │   ├── offers.tsx     # Promotional banner (50% off)
│   │   │   ├── new-collection.tsx  # New arrivals with hero + grid
│   │   │   └── newsletter.tsx # Email subscription form
│   │   ├── auth/              # Auth form components
│   │   │   ├── login-form.tsx # Login form with image panel
│   │   │   └── signup-form.tsx # Signup form with image panel
│   │   ├── navbar.tsx         # Fixed top navbar with scroll detection
│   │   ├── mobile-nav.tsx     # Radix Dialog mobile navigation drawer
│   │   ├── footer.tsx         # Site footer with links + social
│   │   ├── sneaker-card.tsx   # Product card with hover animation
│   │   ├── section-header.tsx # Reusable section title with accent bar
│   │   └── motion-wrapper.tsx # Animation wrapper components
│   └── lib/
│       ├── utils.ts           # cn() utility (clsx + tailwind-merge)
│       ├── types.ts           # TypeScript type definitions
│       └── data/              # Static data (Phase 1)
│           ├── products.ts    # Product catalog + query functions
│           ├── brands.ts      # Brand info with logos
│           └── navigation.ts  # Navigation link definitions
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── biome.json (if present)
```

## Route Architecture

Sneakify uses Next.js App Router with route groups to share layouts without affecting URL paths.

### Route Groups

**`(auth)` group** -- `/login`, `/signup`
- Layout: Centered flex container with purple-to-blue gradient background
- No Navbar or Footer -- clean auth experience
- Forms show toast notifications as auth placeholder (Supabase pending)

**`(shop)` group** -- `/sneakers`
- Layout: Wraps children with `<Navbar />` and `<Footer />`
- Shared navigation chrome for all shop pages

**Root** -- `/`
- No route group -- homepage assembles its own Navbar and Footer directly
- Contains all homepage sections in sequence

### Page Breakdown

| Route | Component | Type | Description |
|-------|-----------|------|-------------|
| `/` | `Home` | Server Component | Composes Navbar + 7 sections + Footer |
| `/login` | `LoginPage` | Server Component | Renders `<LoginForm />` (client) |
| `/signup` | `SignupPage` | Server Component | Renders `<SignupForm />` (client) |
| `/sneakers` | `SneakersPage` | Client Component | Full catalog with brand/category filters |

## Component Hierarchy

```
RootLayout (fonts, metadata, Toaster)
├── Home (/)
│   ├── Navbar (client -- scroll detection + mobile menu)
│   │   └── MobileNav (client -- Radix Dialog)
│   ├── Hero (client -- motion animations)
│   ├── Featured (server)
│   │   ├── SectionHeader
│   │   ├── FadeIn / StaggerContainer / StaggerItem
│   │   └── SneakerCard[] (client -- motion hover)
│   ├── Brands (server)
│   │   ├── FadeIn / ScaleIn
│   │   └── Brand cards with images
│   ├── Women (server)
│   │   ├── SectionHeader
│   │   ├── FadeIn / StaggerContainer / StaggerItem
│   │   └── SneakerCard[]
│   ├── Offers (server)
│   │   ├── FadeIn / ScaleIn
│   │   └── Promotional content
│   ├── NewCollection (server)
│   │   ├── SectionHeader
│   │   ├── ScaleIn (hero product)
│   │   ├── StaggerContainer / StaggerItem
│   │   └── SneakerCard[]
│   ├── Newsletter (client -- form state)
│   │   ├── FadeIn
│   │   ├── Input
│   │   └── Button
│   └── Footer (server)
│
├── AuthLayout ((auth) group)
│   ├── LoginPage
│   │   └── LoginForm (client -- form + toast)
│   └── SignupPage
│       └── SignupForm (client -- form + toast)
│
└── ShopLayout ((shop) group)
    ├── Navbar
    ├── SneakersPage (client -- filtering state)
    │   ├── Filter buttons (Button[])
    │   └── SneakerCard[]
    └── Footer
```

## Data Flow

### Phase 1 (Current): Static Data

All product data lives in `src/lib/data/` as typed TypeScript arrays:

```
products.ts  -->  getFeaturedProducts()  -->  Featured section
             -->  getWomensProducts()    -->  Women section
             -->  getNewProducts()       -->  NewCollection section
             -->  products (full array)  -->  Sneakers catalog page

brands.ts    -->  brands array           -->  Brands section

navigation.ts -->  navLinks array        -->  Navbar + MobileNav + Footer
```

Products are filtered client-side on the `/sneakers` page using `useState` for brand and category. The brand filter can be pre-set via URL search params (`?brand=nike`).

### Phase 2 (Planned): Supabase

- Product data will move to Supabase Postgres tables
- Auth will use Supabase Auth (email/password, social providers)
- Server Components will fetch data directly via Supabase client
- Client components will use Supabase client for auth state

## Styling Approach

### Tailwind CSS v4 + CSS Custom Properties

The project uses Tailwind v4's `@theme inline` directive to map CSS custom properties to Tailwind tokens:

```css
@theme inline {
  --color-background: var(--background);
  --color-accent: var(--accent);
  --font-sans: var(--font-poppins);
  --font-display: var(--font-plus-jakarta-sans);
  /* ... */
}
```

CSS variables are defined on `:root` and consumed by both Tailwind classes and direct CSS references. This enables future dark mode support by swapping variable values.

### CVA (class-variance-authority)

Used for components with multiple visual variants:

- **Button**: 5 variants (default, accent, outline, ghost, link) x 4 sizes (default, sm, lg, icon)
- **Badge**: 4 variants (default, sale, new, outline)

### Utility Composition

The `cn()` function (`clsx` + `tailwind-merge`) handles conditional class merging with proper Tailwind conflict resolution.

## Animation System

All animations use `motion/react` (the React binding of Motion). Animation wrappers in `motion-wrapper.tsx` provide consistent, reusable patterns:

| Wrapper | Trigger | Animation | Usage |
|---------|---------|-----------|-------|
| `FadeIn` | `whileInView` | Fade up (opacity 0 -> 1, y 30 -> 0) | Section headers, containers |
| `ScaleIn` | `whileInView` | Scale in (opacity 0 -> 1, scale 0.95 -> 1) | Brand cards, promotional banners |
| `StaggerContainer` | `whileInView` | Staggers children by 0.1s | Product grids |
| `StaggerItem` | parent variant | Fade up (opacity 0 -> 1, y 20 -> 0) | Individual grid items |

The Hero section uses direct `motion` components with `animate` (not `whileInView`) for immediate entrance animations.

`SneakerCard` uses `motion.div` with `whileHover` for scale-on-hover interaction.

All viewport-triggered animations use `{ once: true, margin: "-100px" }` to trigger slightly before the element enters the viewport and only animate once.

### Easing

All animations use a custom cubic bezier: `[0.21, 0.47, 0.32, 0.98]` -- a smooth ease-out curve.
