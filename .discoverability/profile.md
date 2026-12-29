# MarcAureleBesner.com discoverability profile

Reviewed December 25, 2026. The canonical origin is [marcaurelebesner.com](https://marcaurelebesner.com). The portfolio serves people evaluating Marc-Aurèle Besner’s AI, developer tooling and Web3 work, including prospective collaborators and advisory clients.

Next.js 16 App Router produces static HTML from TypeScript configuration. Production runs on Netlify. The site has no CMS, public database, multilingual routes or public API. On-site search runs in the browser over a static index (`/search-index.json`) and records no queries. The contact form uses a server action and Resend.

| Routes | Source | Index coverage |
| --- | --- | --- |
| `/`, `/projects`, `/experience`, `/advisory`, `/contact` | Site, project, experience and advisory configs | 5 sitemap URLs |
| `/about` | `src/config/about.ts`, with career and topics from their configs | 1 sitemap URL |
| `/projects/[slug]` | 20 projects, supplemented by case-study details, screenshots and looping clips | 17 sitemap URLs and 3 reachable pages with `noindex` |
| `/experience/[slug]` | 8 entries, some with individual positions | 8 sitemap URLs |
| `/expertise`, `/expertise/[slug]` | 7 topics in `src/config/topics.ts`, each backed by projects and roles | 8 sitemap URLs |
| `/writing`, `/writing/[slug]` | 10 notes in `src/config/notes/`, with Markdown versions and `/feed.xml` | 11 sitemap URLs |
| `/open-source` | Packages from `project-details.ts`, repositories from `src/config/open-source.ts` | 1 sitemap URL |
| `/board`, `/board/privacy`, `/board/terms` | Documentation for an owner-only application | Public, outside the portfolio sitemap |
| `/secret` and error pages | Easter egg and framework routes | Outside the portfolio sitemap |

The portfolio already has self-referencing canonicals, a generated sitemap with content dates, explicit crawler rules, JSON-LD, social images and generated `/llms.txt` and `/llms-full.txt`. The site is in English.

The December 16 baseline crawl used the 30 live sitemap URLs and parsed server HTML with no JavaScript. Only 17 sitemap URLs were reachable from the homepage. Production answered direct requests to missing graph nodes, including the four portfolio hubs. The contact page had no H1. The Board pages inherited the homepage share URL.

The product sites are part of the same footprint. opendrift.app, fileonchain.org and mymultisig.app have their own guides, docs or blogs, and they own the questions about their products. This site links to them instead of repeating them.

Measurement available for this pass consists of served HTML, HTTP responses and source configuration. Traffic, indexed counts, search queries, verified crawler logs and field performance were unavailable.

## Production-build checks

Run `yarn build`, start the build with `yarn start --port 4317`, and run `node scripts/check-discoverability.mjs http://localhost:4317`. CI uses the same check. It compares the HTML link graph against the sitemap and tests titles, descriptions, canonical and share tags, headings, JSON-LD, robots and Markdown responses. Public project Markdown lives at `/projects/[slug]/markdown`. Its HTTP canonical points to the case study. Indexable portfolio routes belong in `intents.json` when added or intentionally retired.
