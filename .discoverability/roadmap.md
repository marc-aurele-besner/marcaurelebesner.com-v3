# Portfolio discoverability roadmap

December 16, 2026. Implementation pass. Impact estimates use the public crawl and repository data.

| Order | Skill | Evidence and scope | Potential | Effort | Risk |
| --- | --- | --- | --- | --- | --- |
| 1 | Crawlability | Four hub links make 13 orphaned sitemap URLs reachable | High | Low | Low |
| 2 | Metadata optimization | Restore the contact H1 and align the Board pages’ social URLs with their canonicals | Medium | Low | Low |
| 3 | Structured data | Connect project case studies, career entries and collections to their canonical pages and shared author | Medium | Medium | Low |
| 4 | Machine-readable content | Extend and link the existing Markdown exports from the portfolio facts and case-study configuration | Medium | Low | Low |
| 5 | Discoverability regression | Check the HTML and discovery endpoints emitted by a production build | High | Medium | Low |

See the [skill assessment](reports/skill-assessment-2026-12-16.md) and [backlog](backlog.md). The pass targets existing pages. The project indexability gate remains the quality threshold for content growth.

After deployment, compare indexed sitemap URLs and HTML crawl errors in Search Console and Bing Webmaster Tools against the 30-URL baseline. Compare impressions, clicks and landing pages by route type. Track verified AI-crawler fetches and available AI referrers separately from ordinary search traffic.
