# Portfolio discoverability: content pass

December 23, 2026. Baseline: production and `main` at 9ff059f. The after column is a local production build.

| Check | Before | After |
| --- | ---: | ---: |
| Sitemap URLs | 30 | 41 |
| Indexable case studies whose title says what the project is | 0 of 17 | 17 of 17 |
| Pages that answer a question not tied to a product or employer name | 0 | 8 |
| Pages listing published packages and repositories | 0 | 1 |
| Pages with a Markdown version | 17 | 20 |

## Quality gate

- Each expertise page is backed by at least three indexable case studies and one role. A unit test enforces it.
- Each note cites its sources. Product behavior comes from published READMEs and package types, read on December 23, 2026. No measurements, clients or results were added.
- Internal links in the new copy must resolve to an indexable page. A unit test enforces it.
- `node scripts/check-discoverability.mjs` passed on all 41 pages. Pointing one intent at a missing page made it fail, as expected.

## Measurement

No query, index or traffic data was available, so demand for the new pages is unmeasured. After deployment, compare impressions and clicks per route type after 28 days. Review any new page that is indexed but has no impressions after three months.
