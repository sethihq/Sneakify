# Sneakify

A modern sneaker e-commerce platform built with Next.js, TypeScript, and Tailwind CSS.

> Complete rewrite of the [original PHP project](https://github.com/sethihq/Sneakify) -- modernized with a contemporary stack, proper security, and polished design.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4
- **Animation**: motion/react
- **Auth**: Supabase (Phase 2)
- **Runtime**: Bun
- **Deployment**: Vercel

## Getting Started

```bash
# Clone the repo
git clone https://github.com/sethihq/Sneakify.git
cd Sneakify

# Install dependencies
bun install

# Start dev server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage -- hero, featured, brands, collections, offers, newsletter |
| `/login` | Login page (Supabase auth coming in Phase 2) |
| `/signup` | Registration page |
| `/sneakers` | Full catalog with brand/category filtering |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── (auth)/          # Auth pages (login, signup)
│   ├── (shop)/          # Shop pages (sneakers catalog)
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/
│   ├── ui/              # Primitives (button, input, badge)
│   ├── sections/        # Homepage sections
│   ├── auth/            # Auth forms
│   └── ...              # Navbar, footer, cards
└── lib/
    ├── data/            # Static product data
    ├── types.ts         # TypeScript types
    └── utils.ts         # Utilities
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Migration from PHP](docs/MIGRATION.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)

## License

MIT
