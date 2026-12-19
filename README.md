# Marc-Aurèle Besner — Portfolio (v3)

[![RepoVitals](https://repovitals.dev/b/marc-aurele-besner/marcaurelebesner.com-v3.svg)](https://repovitals.dev/r/marc-aurele-besner/marcaurelebesner.com-v3)

A fast, accessible personal site built with Next.js 15, React 19 RC, Tailwind CSS, and Framer Motion. It showcases About, Experience, Projects, and Contact sections with dark mode, animated sections, strong SEO, and a strict Content Security Policy.

Live: https://marcaurelebesner.com

## Tech Stack
- Next.js 15 (App Router)
- React 19 RC
- Tailwind CSS
- Framer Motion
- next-themes (dark mode)
- Resend (email API for contact form)

## Quick Start
Prerequisites: Node.js 18.18+ (or 20+ recommended) and your preferred package manager.

```bash
# Install dependencies
yarn
# or: npm i

# Start dev server
yarn dev
# or: npm run dev

# Build for production
yarn build
# or: npm run build

# Start production server
yarn start
# or: npm run start
```

Open http://localhost:3000 to view the site.

## Configuration
- Environment variables (copy `.env.example` to `.env.local` and fill in the values)
  - `NEXT_PUBLIC_SITE_URL` (optional): Public site URL used for metadata. Defaults to `https://marcaurelebesner.com`.
  - `NEXT_PUBLIC_GA_ID` (optional): Google Analytics 4 measurement ID (e.g., `G-XXXXXXXXXX`). If not provided, Google Analytics will not be loaded.
  - `RESEND_API_KEY` (required): Resend API key for contact form emails. Get yours at [resend.com](https://resend.com).
  - `RESEND_FROM_EMAIL` (recommended): Email address to send from, on a domain verified in Resend. Defaults to `onboarding@resend.dev`, which Resend only allows to send to your own Resend account email, so set this in production.
  - `RESEND_TO_EMAIL` (optional): Email address to receive contact form submissions. Defaults to `contact@marcaurelebesner.com`.
- Content & SEO
  - Edit `src/config/site.ts` to update name, role, description, links, and SEO keywords.
  - Edit `src/constants/projects.ts` to change the projects list.
- Theming & Fonts
  - Dark mode via `next-themes`.
  - Local Geist fonts configured in `src/app/layout.tsx`.
- Security
  - Strict CSP and security headers are defined in `next.config.ts`.

## Scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

## Project Structure
```
src/
  app/
    layout.tsx         # Global layout, metadata, providers, UI shell
    page.tsx           # Home: About, Experience, Projects, Contact
    globals.css        # Tailwind base and design tokens
    contact/           # Contact route
  components/          # UI components (Header, Menu, Experience, etc.)
  config/site.ts       # Site metadata and social links
  constants/projects.ts# Project data
```

## Deployment
- Recommended: Vercel
  1) Create a new project in Vercel and import this repo
  2) Add environment variables:
     - `RESEND_API_KEY` (required for contact form)
     - `RESEND_FROM_EMAIL` (recommended, must be a verified domain in Resend)
     - `RESEND_TO_EMAIL` (optional)
     - `NEXT_PUBLIC_SITE_URL` (optional)
  3) Deploy. Vercel will run `next build` automatically.

Self‑hosting: `yarn build && yarn start` (ensure Node 18.18+).

## Accessibility & Performance
- Skip link, focus styles, and semantic sections
- Prefers-reduced-motion friendly animations
- Optimized images and font loading
- Smooth scrolling and dark mode support

## License
MIT © 2024 Marc-Aurèle Besner

## Storybook

Run Storybook locally:

```bash
yarn storybook
```

Build static Storybook site:

```bash
yarn build-storybook
```

The Storybook output will be in `storybook-static/`. Global styles and theming are provided via `ThemeProvider` in `.storybook/preview.tsx`.
