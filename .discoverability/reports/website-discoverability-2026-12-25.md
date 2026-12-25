# Portfolio discoverability: brand and depth pass

December 25, 2026. Baseline: production and `main` at 378b9b9. The after column is a local production build.

| Check | Before | After |
| --- | ---: | ---: |
| Sitemap URLs | 41 | 51 |
| Page that defines the person, with facts and a quotable biography | 0 | 1 |
| Technical notes | 3 | 10 |
| Expertise topics | 5 | 7 |
| Notes linked from the home page body | 0 | 4 |
| Notes and topics with their own social card | 0 | 17 |

## Evidence behind the notes

- `nextjs-loading-hidden-html`: two builds of this site with Next.js 16.5.3, identical except for a `loading.tsx` in the two dynamic routes. 12 of 28 pages moved their H1 into a hidden element. Page size separated the groups (10,097 characters and below, 10,964 and above), in line with React's 12,800-byte default in the bundled renderer.
- `agent-skills-context-cost`: all 161 `SKILL.md` files of Skillable at commit cd3b77c8. Token figures are estimated at four characters per token.
- `seo-regression-tests-nextjs`: the published script was run as written. It passed on this build and failed on the build with `loading.tsx`.
- `create2-multisig-address`, `erc-4337-multisig-contract-owners`, `hardhat-and-foundry-together`: read from the mymultisig-contract source, configuration and tests on its main branch. The contract tests were not run for this pass.
- `nextjs-llms-txt-markdown`: this site's own route handlers. The note says that Google ignores llms.txt and that no effect has been measured.

## Quality gate

- One intent per page: `ledger.py check` reports no problems on 57 entries.
- `node scripts/check-discoverability.mjs` passes on all 51 pages. It now also fails when an H1 is hidden until JavaScript runs.
- External links were requested. npm and LinkedIn block automated requests, so the packages were confirmed through the npm registry.

## Measurement

No query, index or traffic data was available, so demand is unmeasured. After 28 days, compare impressions for the name, for `/about` and for each note. After three months, merge or rewrite notes that are indexed but have no impressions.
