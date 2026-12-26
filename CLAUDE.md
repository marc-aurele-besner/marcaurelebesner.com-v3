# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
yarn dev              # Start dev server at http://localhost:3000

# Build & Production
yarn build            # Build for production
yarn start            # Start production server

# Quality
yarn lint             # Run ESLint on src/
yarn type-check       # Run TypeScript type checking

# Testing
yarn test             # Run unit tests (Vitest)
yarn test:watch       # Run tests in watch mode
yarn test:coverage    # Run tests with coverage report
yarn test:storybook   # Run Storybook component tests

# Storybook
yarn storybook        # Start Storybook at http://localhost:6006
yarn build-storybook  # Build static Storybook site
```

## Architecture

This is a personal portfolio website built with Next.js 16 (App Router), React 19, and Tailwind CSS.

### Data-Driven Content

Content is centralized in config files, not hardcoded in components:
- `src/config/site.ts` - Site metadata, name, role, social links, SEO keywords, plus the hero, about and contact copy
- `src/config/projects.ts` - Project data with `ProjectData` interface (slug, title, summary, badges, featured flag). Projects in the home grid also have a `card` (tagline, year, role, stack, plate colours, optional clip) and are listed in `selectedWorkSlugs`
- `src/config/experience.ts` - Work experience with `ExperienceData` interface (slug, title, company, skills, isWeb3 flag). The optional `listing` holds the shorter copy shown on the home page

- `src/config/topics.ts` - Expertise pages. Each topic lists the projects and roles that back it; add one only when at least three indexable case studies support it
- `src/config/notes/` - Technical notes for `/writing`, the RSS feed and their Markdown versions, one file per note, ordered in `index.ts`. Cite sources, change `updated` only when the content changes, and skip topics that a product site (opendrift.app, fileonchain.org, mymultisig.app) already covers
- `src/config/about.ts` - Facts, short biography and questions for `/about`, the page that defines the person for search engines and AI agents
- `src/config/open-source.ts` - Repositories for `/open-source`; npm packages come from `project-details.ts`

Copy in `topics.ts`, `about.ts` and `notes/` is inline Markdown (`code` and `[links](/path)`), rendered by `InlineText`.

### Page Structure

The home page (`src/app/page.tsx`) renders: `Hero` → `WorkGrid` (#work, every project) → `CareerTimeline` (#experience) → `TopicList` (#expertise) → `ResourceShelf` (#resources: notes, packages, skills) → `ContactSection` (#contact). Data comes from the config files.

`SettleField` is one canvas behind the whole page: its points move between the `FieldSlot` of each chapter and draw that chapter's data (`utils/fieldShapes.ts`).

`/projects` lists everything through `ProjectBrowser` (search, topic, kind and sort, kept in the URL).

Dynamic routes:
- `/projects/[slug]` - Case-study pages generated from `projects.ts`; the plate animates between the grid and the case study (`utils/plateFlip.ts`)
- `/experience/[slug]` - Experience detail pages generated from `experience.ts`
- `/expertise/[slug]` - Topic pages generated from `topics.ts`
- `/writing/[slug]` - Notes generated from `config/notes`, with `/writing/[slug]/markdown` and `/feed.xml`

These pages, `/about`, `/advisory`, `/experience`, `/projects` and `/open-source` share the `DocPage` layout (`.doc` classes in `globals.css`). A new indexable route also needs an entry in `.discoverability/intents.json`, which CI checks against the sitemap.

Project clips live in `public/videos/<file>-<light|dark>.mp4` (+ `.webm`, `-poster.jpg`); `ProjectMedia` always shows the one matching the theme.

### Layout System

`src/app/layout.tsx` provides:
- Sticky header (`SiteHeader.tsx`): name, page links from `navItems` (behind `SiteMenu` on narrow screens), `SiteSearch` (`/` or Cmd/Ctrl+K), Montreal clock, theme switch
- `ScrollEffects`: sets `--p` (0 to 1) on `[data-fx]` elements as they scroll; without it, or with reduced motion, CSS shows the finished state
- Footer (`SiteFooter.tsx`)
- Theme provider (dark/light mode via `next-themes`)
- Google Analytics (conditional on `NEXT_PUBLIC_GA_ID`)

### Component Patterns

- Home and case-study styles are plain CSS classes in `globals.css` (`.wrap`, `.chapter`, `.plate`, `.shelf`, …) ported from the design prototype
- `ProjectCard` - Project preview used by the home page, `/projects` and the topic pages
- `GlassCard` - Bordered panel used by the Board docs
- `Badge` - Small outlined tag

### Analytics

All user interactions are tracked via `src/utils/analytics.ts`. Functions like `trackSocialLink()`, `trackProjectLink()`, `trackNavigation()` wrap Google Analytics events.

### Testing

Unit tests use Vitest with happy-dom. Test files are colocated with source files (`*.test.ts` or `*.test.tsx`). The setup file at `src/test/setup.ts` loads jest-dom matchers.

### Styling

- Tailwind CSS with custom theme in `tailwind.config.ts`
- CSS variables for theming defined in `src/app/globals.css`
- Monochrome palette as CSS variables: `--bg`, `--ink`, `--muted`, `--line` (redefined under `.dark`). The older `darkBlue`, `lightCyan`, `grayTone` and `--accent*` names map onto it
- Geist via `next/font/google` (self-hosted at build time)

### Environment Variables

- `NEXT_PUBLIC_SITE_URL` - Site URL for metadata (defaults to https://marcaurelebesner.com)
- `NEXT_PUBLIC_GA_ID` - Google Analytics 4 ID (optional)
