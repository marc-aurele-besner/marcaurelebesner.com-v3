# Portfolio discoverability roadmap

## December 25, 2026: brand and depth pass

The December 23 pages are merged and live. Two gaps were left: nothing on the site defined the person as an entity, and three notes were too few to be found for much. Scores run from 1 to 3 and are reasoned from the data, because no query export is available.

| Order | Skill | Evidence and scope | Potential | Confidence | Effort | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Entity disambiguation | A search for the name returned no page about the person; no About page existed | 3 | 2 | 1 | Implemented as `/about` |
| 2 | Information gain, original research | 7 notes from public code and new measurements | 3 | 2 | 2 | Implemented in `/writing` |
| 3 | Attribute pages | The home page leads with AI products, and most projects use Next.js, but neither had a topic page | 2 | 2 | 1 | Implemented in `/expertise` |
| 4 | Internal linking | The home page body had no link to the notes; notes did not link to each other | 2 | 3 | 1 | Implemented |
| 5 | Image SEO | Notes and topics shared one generic social card | 1 | 3 | 1 | Implemented |
| 6 | Structured data | Person had no main page or award; case studies had no date | 1 | 3 | 1 | Implemented |
| 7 | Content decay | Skillable has 161 skills; the site said 160 | 1 | 3 | 1 | Implemented |

Rejected after checking the product sites: a note on Verbalized Sampling (opendrift.app has one) and a note on audit trails for AI agents (fileonchain.org has a page and guides). They would compete with pages that should rank for those questions.

## December 23, 2026: content pass

The December 16 pass fixed crawling, rendering, schema and regression checks, and all of it is merged and live. The remaining gap was content: every detail page targeted a product or employer name, so nothing matched a search from someone who did not already know it. Scores run from 1 to 3. Demand is reasoned from the data, because no query export is available.

| Order | Skill | Evidence and scope | Potential | Confidence | Effort | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Metadata optimization | 17 indexable case studies and 3 hubs had a bare name as their title | 3 | 2 | 1 | Implemented |
| 2 | Content decay | Skillable count, VibeInProd offer name and FileOnChain repository were out of date | 2 | 3 | 1 | Implemented |
| 3 | Attribute pages | 5 topics with 3 to 5 case studies each | 3 | 2 | 2 | Implemented as `/expertise` |
| 4 | Information gain | 3 notes based on published code, with sources | 3 | 2 | 2 | Implemented as `/writing` |
| 5 | Entity pages | npm packages and repositories had no page | 2 | 2 | 1 | Implemented as `/open-source` |
| 6 | Internal linking, feeds, llms.txt | Connect the 11 new URLs to case studies, roles, advisory and the footer | 2 | 3 | 1 | Implemented |
| 7 | Discoverability regression | Cover notes, Markdown and the feed in the CI check | 2 | 3 | 1 | Implemented |

This changes two December 16 decisions. Attribute pages were skipped because stack tags alone cannot support a page; the topics are written pages with a minimum of three case studies. Feeds were deferred because nothing was published on a schedule; the notes are dated.

## December 16, 2026: implementation pass

 Impact estimates use the public crawl and repository data.

| Order | Skill | Evidence and scope | Potential | Effort | Risk | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Crawlability | Four hub links make 13 orphaned sitemap URLs reachable | High | Low | Low | [PR #367](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/367) |
| 2 | Metadata optimization | Restore the contact H1 and align the Board pages’ social URLs with their canonicals | Medium | Low | Low | [PR #368](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/368) |
| 3 | Structured data | Connect project case studies, career entries and collections to their canonical pages and shared author | Medium | Medium | Low | [PR #369](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/369) |
| 4 | Machine-readable content | Extend and link the existing Markdown exports from the portfolio facts and case-study configuration | Medium | Low | Low | [PR #370](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/370) |
| 5 | Rendering optimization | 17 of 25 indexable detail pages put their H1 outside the main HTML in hidden stream fragments | High | Low | Low | [PR #371](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/371) |
| 6 | Discoverability regression | Check all 30 sitemap pages and their discovery endpoints after a production build | High | Medium | Low | Implemented in the integration change |

See the [skill assessment](reports/skill-assessment-2026-12-16.md) and [backlog](backlog.md). The pass targets existing pages. The project indexability gate remains the quality threshold for content growth.

After deployment, compare indexed sitemap URLs and HTML crawl errors in Search Console and Bing Webmaster Tools against the 30-URL baseline. Compare impressions, clicks and landing pages by route type. Track verified AI-crawler fetches and available AI referrers separately from ordinary search traffic.
