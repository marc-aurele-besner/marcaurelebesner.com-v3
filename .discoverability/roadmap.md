# Portfolio discoverability roadmap

December 16, 2026. Implementation pass. Impact estimates use the public crawl and repository data.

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
