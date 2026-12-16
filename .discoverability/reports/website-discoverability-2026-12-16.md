# Portfolio discoverability audit

December 16, 2026. The production baseline used the live robots file, sitemap, served HTML and website configuration. The after column uses the local Next.js production build containing all changes.

| Check | Live baseline | Updated build |
| --- | ---: | ---: |
| Canonical portfolio URLs in sitemap | 30 | 30 |
| Sitemap URLs reachable from home without JavaScript | 17 | 30 |
| Indexable detail H1s directly inside the main HTML | 8 of 25 | 25 of 25 |
| Standalone contact H1 | 0 | 1 |
| Board docs with their own Open Graph URL | 0 of 3 | 3 of 3 |
| Case-study Markdown alternates | 0 | 17 |

The project and career hubs describe their visible lists in JSON-LD and link to canonical detail pages. Case-study articles identify the author and reference the external product and source when present. Advisory services retain their service descriptions and reference the same person. Schema.org has deprecated the general ProfessionalService type. [Schema.org ProfessionalService](https://schema.org/ProfessionalService)

The Markdown alternates are for clients that want to read or cite a single case study. The existing sitewide files include the revised facts and a link index for readers. Google’s generative search guidance continues to prioritize search index coverage and helpful content. [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

The production checker passed all 30 sitemap URLs and the Markdown exports. Controlled changes to a response confirmed that an unexpected noindex, a 404, a blocking robots rule, invalid JSON-LD and a missing sitemap entry each fail the check. Chrome displayed the sample project and career headings with JavaScript disabled.

Post-deployment measurement is tracked on the task board. Capture index coverage and errors first, then compare search impressions and clicks after a full 28-day window. Verified crawler traffic and AI referrals can be compared where logs or analytics provide them.
