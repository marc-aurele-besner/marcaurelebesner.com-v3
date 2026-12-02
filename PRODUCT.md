# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and recruiters evaluating Marc-Aurèle Besner for senior AI and Web3 engineering roles. They skim, then look for depth in experience and case studies. Other audiences (advisory clients, peers) are not confirmed as primary.

## Product Purpose

Personal portfolio of Marc-Aurèle Besner, Senior AI & Web3 Engineer (smart contracts, AI agents, infrastructure, developer tools). It shows work and experience and moves the visitor to get in touch. Success is a visitor reaching out through the Contact section.

## Positioning

A single engineer's firsthand record of shipped Web3 and AI work: project case studies and experience detail pages, with an advisory offer for early-stage teams.

## Operating Context

Next.js 16 App Router site with content driven by config files (`src/config/site.ts`, `projects.ts`, `experience.ts`). Home page runs Hero, Work grid, Experience list, Contact. Case studies live at `/projects/[slug]` and `/experience/[slug]`. Light and dark themes. Optional Google Analytics.

## Capabilities and Constraints

- Strict Content Security Policy must be preserved.
- Content is data-driven from config files, not hardcoded in components.
- Project clips are theme-matched videos in `public/videos`.
- Primary conversion: contact.

## Brand Commitments

Name: Marc-Aurèle Besner. Role line: Senior AI & Web3 Engineer. Existing monochrome visual identity is incumbent; no visual changes were decided during init.

## Evidence on Hand

Real projects and experience entries in `src/config/projects.ts` and `src/config/experience.ts`, with project clips in `public/videos`. No testimonials, client logos or metrics are on hand; future work must not invent them.

## Product Principles

- Show real shipped work; never fabricate proof.
- Make getting in touch the easiest next step from anywhere.
- Depth on demand: skimmable first, case studies for those who dig.
- Content lives in config; design adapts to data.

## Accessibility & Inclusion

Target WCAG AA, including reduced-motion support.
