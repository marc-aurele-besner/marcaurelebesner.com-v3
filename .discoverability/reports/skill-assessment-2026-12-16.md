# Discoverability skill assessment

December 16, 2026. The evidence comes from the public HTML crawl, sitemap, config and route inventory. See the [profile](../profile.md) for the baseline.

| Skill | Status | Evidence |
| --- | --- | --- |
| technical-seo | Audited in this pass | Crawled all 30 sitemap pages, robots, canonical and social tags. |
| crawlability | Implement | The homepage link graph misses 13 sitemap URLs. |
| indexability | Covered | All 30 sitemap URLs respond and are indexable in served HTML. Search-engine index counts are unmeasured. |
| sitemap-optimization | Covered | Sitemap derives from config, includes content dates and excludes the three gated projects. |
| robots-optimization | Covered | Explicit crawler groups allow the portfolio and advertise its sitemap. |
| canonical-optimization | Covered | The 30 portfolio URLs have self canonicals. The home canonical can omit the origin’s trailing slash. |
| metadata-optimization | Implement | Contact lost its H1 and Board’s three share URLs point to home. |
| structured-data | Implement | Project pages conflate portfolio articles with external software. Role and author references need consistent identifiers. |
| core-web-vitals | Defer | No field data for a traffic-weighted audit. |
| rendering-optimization | Implemented | 17 of 25 indexable detail pages placed their content in hidden streaming fragments. The production build now delivers all detail H1s inside the main HTML. |
| entity-pages | Covered | All 20 projects and 8 roles already have detail routes. |
| faq-pages | Skip | Advisory and contact questions fit their existing pages. |
| glossary-pages | Skip | Technical terms describe case studies, with insufficient independent definitions for a glossary. |
| comparison-pages | Skip | The portfolio catalog is not a set of evaluated substitutes. |
| alternative-pages | Skip | Project entries cannot support independent alternative rankings. |
| how-to-pages | Defer | Existing case studies describe flows, but instructions for using the products belong with the products. |
| use-case-pages | Defer | Advisory and project pages already cover scenarios. Query evidence could identify gaps. |
| problem-solution-pages | Covered | Case studies already describe problems and shipped work. |
| troubleshooting-pages | Skip | No portfolio-facing support corpus. |
| category-pages | Covered | Projects and Experience already organize the relevant work. |
| attribute-pages | Skip | Stack and role tags are context, without data for independent landing pages. |
| combination-pages | Skip | 20 projects are insufficient to justify tag intersections. |
| listicle-pages | Skip | Featured work has no comparative ranking criteria. |
| statistics-pages | Skip | 20 projects and 8 roles offer little beyond the counts already shown. |
| example-pages | Covered | The portfolio publishes concrete examples in the project case studies. |
| myth-busting-pages | Skip | No recurring misconceptions documented in source content. |
| audience-pages | Defer | Advisory serves early-stage teams. No evidence of distinct needs for more pages. |
| location-pages | Skip | Montreal is a profile fact. Advisory delivery is remote. |
| historical-pages | Covered | Experience already publishes roles, positions and dates. |
| long-tail-discovery | Defer | Search Console, site search and support-query data are unavailable. |
| answer-engine-optimization | Covered in part | Home states the role and focus. Advisory and contact include direct answers. |
| generative-engine-optimization | Implement through exports and schema | Case studies contain facts and external references missing from the current full export. |
| conversational-search | Defer | No question logs beyond the visible FAQs. |
| content-extractability | Implement through exports | Config already contains labeled project facts, role dates and case-study detail sections. |
| entity-disambiguation | Implement through schema | The same author appears in multiple disconnected nodes. Project and employment entries can share a name. |
| citation-optimization | Defer | Source links exist. Verify specific outcome claims with the author before adding citations. |
| information-gain | Covered in part | Flow diagrams, screenshots and implementation details are already published. |
| ai-crawler-access | Covered in part | Robots allows named search and retrieval agents. Verified production crawler logs were unavailable. |
| machine-readable-content | Implemented | 17 case studies now advertise page-specific Markdown. The full export includes the newer case-study fields. |
| llms-txt | Implement through exports | Existing generated files provide a distribution channel for consistent profile and project facts. |
| internal-linking | Implement through crawlability | Missing links to four task-relevant portfolio destinations. |
| topic-clusters | Covered | Work and career are small, distinct hubs. |
| pillar-pages | Covered | Projects, Experience and Advisory already serve the broad intents. |
| orphan-page-detection | Audited in this pass | Compared the HTML link graph from home with the sitemap. |
| breadcrumb-optimization | Defer | Hubs and career entries have trails. Case studies already have return and next links. |
| related-content | Covered in part | Adjacent links are present. The career listing also links selected related projects. |
| semantic-linking | Defer | Role-to-project mappings exist for two employers. More connections require owner-sourced data. |
| crawl-depth-optimization | Implement through crawlability | Each portfolio detail URL can be reached through a one-click hub. |
| calculator-generation | Skip | No input-output formulas in the portfolio data. |
| converter-generation | Skip | No unit or file conversion task. |
| interactive-tools | Skip | The site’s job is to present work and support contact. |
| decision-trees | Skip | There are no structured eligibility or recommendation rules. |
| comparison-tools | Skip | No comparable specifications for the project catalog. |
| reference-tables | Skip | The project stack and timeline already appear on their relevant pages. |
| data-visualization | Skip | No quantitative dataset to visualize. |
| downloadable-resources | Defer | A downloadable résumé would require owner-provided source material. |
| image-seo | Covered in part | Screenshots already ship as images with descriptive alt text and nearby captions. |
| video-seo | Skip | Theme-matched loops illustrate the case studies. No standalone watch intent. |
| international-seo | Skip | One English site and no localized counterparts. |
| feed-generation | Defer | There is no dated publication stream or changelog for subscribers. |
| content-gap-analysis | Defer | Existing routes cover the available entity records. Search data could justify new topics. |
| search-intent-mapping | Covered in this pass | The ledger assigns distinct intents to the profile, hubs, case studies, roles and Board docs. |
| keyword-cannibalization | Defer | Oamo and Antler Labs each have distinct project and role intents. Query overlap is unmeasured. |
| content-decay | Defer | No historical search data or owner verification for stale third-party facts. |
| content-consolidation | Skip | Distinct role and case-study evidence warrants separate URLs. |
| topical-authority | Skip | The site is a personal portfolio, with case studies providing topical evidence. |
| internal-search-mining | Skip | No internal search or query logs. |
| zero-result-analysis | Skip | No faceted navigation or searchable catalog. |
| semantic-coverage | Covered in part | Profile, case studies and career pages name roles, products and technical domains. |
| trust-signals | Implement through schema | Visible personal attribution and official profile links already exist. Use their stable identity across graphs. |
| original-research | Skip | No proprietary measurement dataset in the repository. |
| agent-readiness | Covered in part | The contact form opens on the standalone page and has explicit labels. |
| api-discoverability | Skip | No public API contract. |
| discoverability-regression | Implement | Current CI checks source and unit tests. It has no check of the production HTML link graph. |
