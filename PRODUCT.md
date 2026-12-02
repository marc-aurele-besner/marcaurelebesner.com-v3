# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Hiring managers, founders, recruiters and prospective clients evaluating Marc-Aurele Besner for senior engineering roles, contract work or advisory. They arrive from a link or search, skim to judge credibility, and want to reach out.

## Product Purpose
Personal portfolio at https://marcaurelebesner.com for a Senior AI/Web3 engineer. It presents About, Experience, Projects, Advisory and Contact sections, plus detail pages per project and experience. Success is a qualified visitor sending a message through the contact form.

## Positioning
AI and Web3, in that order: a senior engineer building AI agents, smart contracts, infrastructure and developer tools, who also advises early-stage teams on product, engineering and architecture.

## Operating Context
Content is data-driven from `src/config/` (site, projects, experience, advisory). Next.js App Router site; contact submissions are sent by email through Resend; optional GA4 analytics tracks interactions.

## Capabilities and Constraints
- Dark/light theme, project and experience detail routes, OG images per page.
- Contact form via Resend is the primary conversion path.
- Strict Content Security Policy and security headers (`next.config.ts`) must be preserved.
- Performance on slow first loads matters: content stays visible and layout stable.
- English only (no i18n planned).

## Brand Commitments
Name "Marc-Aurele Besner"; role line "Senior Web3/AI Engineer" in `src/config/site.ts`. Existing visual identity is incumbent; no new visual direction was set during init.

## Evidence on Hand
Real project and experience entries in `src/config/projects.ts` and `src/config/experience.ts`, advisory copy in `src/config/advisory.ts`, project cover images under `public/images`. No testimonials were provided; do not fabricate any.

## Product Principles
- Lead with AI, then Web3, in every summary of the work.
- Every page should make contacting Marc-Aurele one obvious step away.
- Show real shipped work and evidence over claims.
- Stay fast, stable and secure; never trade CSP or load performance for effect.

## Accessibility & Inclusion
Target WCAG 2.x AA, including reduced-motion support.
