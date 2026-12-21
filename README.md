# Hrutav Modha — Portfolio

Personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

## Tech Stack

- **Framework**: Next.js `16.3.8` (Turbopack, App Router, static prerendering)
- **UI**: React `19.2.8`, Tailwind CSS `v4`, `lucide-react`
- **Fonts**: `Geist` and `Geist Mono` via `next/font/google`
- **Package Manager**: `pnpm` (`pnpm@11.17.0`)

## Commands

```bash
pnpm dev        # Start local development server
pnpm build      # Production build (runs TypeScript check & static generation)
pnpm start      # Serve production build
pnpm lint       # Run ESLint
pnpm test       # Run automated unit tests (Node built-in test runner)
```

Posts with `draft: true` are visible in `pnpm dev` so you can preview them locally. They are excluded from `pnpm build` and `pnpm start`, so unfinished posts never ship live.

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` *(optional)*: Canonical deployed origin (e.g. `https://example.com`). Used for `metadataBase`, `openGraph.url`, and social preview image URLs. Falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` on Vercel.

## Project Structure

```text
public/              Static assets (avatar and project logos)
content/             Markdown blog posts
src/
  app/               Root layout, metadata, global styles, pages (home + blog)
  components/        Section components, Navbar, MobileNav, Footer, icons
  data/              Typed portfolio content (src/data/projects.ts)
  lib/               Shared utilities (blog, styles, clipboard, hooks)
tests/               Unit tests executed via `node --test`
```
