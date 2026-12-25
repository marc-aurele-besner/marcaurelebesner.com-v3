import { type NoteData, code, list, table, text } from "./types";

export const seoRegressionTestsNextjs: NoteData = {
  slug: "seo-regression-tests-nextjs",
  title: "SEO regression tests for Next.js in CI",
  seoTitle: "SEO regression tests for a Next.js site in CI",
  description:
    "How to fail a pull request when a Next.js change breaks canonicals, titles, the sitemap, internal links or server-rendered content, with one Node script.",
  summary:
    "Build the site, start it, and let a script request every URL in the sitemap the way a crawler does. Fail the pull request if a page is missing its canonical, title, heading or structured data, or cannot be reached by links from the home page. One Node script and jsdom are enough.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "Why unit tests are not enough",
      blocks: [
        text(
          "Unit tests check that a function returns the right metadata. They do not see the page that the framework finally sends. Layouts merge, defaults fill in missing values, and content can move out of the visible HTML.",
        ),
        text(
          "This site had good unit tests and still served 17 pages with their main content hidden until JavaScript ran. Another 13 pages were in the sitemap with no link path from the home page. Both problems were only visible in the production output.",
        ),
      ],
    },
    {
      heading: "What to check",
      blocks: [
        table(
          ["Check", "What it catches"],
          ["Every sitemap URL returns 200", "Deleted or renamed routes, redirects in the sitemap"],
          ["Canonical and `og:url` match the URL", "A page that inherits the home page's address"],
          ["No `noindex` in the HTML or the headers", "A staging setting that reached production"],
          ["Title and description exist and are unique", "Pages that fall back to the layout defaults"],
          ["Exactly one `h1` inside `main`", "Missing headings and duplicated layouts"],
          ["JSON-LD parses", "Broken structured data"],
          ["Every page is within two links of the home page", "Orphan pages"],
          ["`robots.txt` names the sitemap and does not block the site", "An accidental `Disallow: /`"],
        ),
        text(
          "The two-link limit suits a site with about 50 pages. Choose a number that fits your own structure.",
        ),
      ],
    },
    {
      heading: "The core of the script",
      blocks: [
        text("Read the sitemap, request each path from the local server and test the parsed HTML."),
        code(
          "js",
          `import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const server = process.argv[2] ?? "http://localhost:3000";
const read = async (path) => {
  const response = await fetch(new URL(path, server), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
};

const xml = new JSDOM(await read("/sitemap.xml"), { contentType: "application/xml" });
const urls = [...xml.window.document.querySelectorAll("url > loc")]
  .map((loc) => loc.textContent.trim());
assert.ok(urls.length > 0, "the sitemap is empty");

const titles = new Set();
for (const url of urls) {
  const { pathname } = new URL(url);
  const { document } = new JSDOM(await read(pathname)).window;

  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  assert.equal(new URL(canonical).href, new URL(url).href, pathname);

  const robots = document.querySelector('meta[name="robots"]')?.content ?? "";
  assert.doesNotMatch(robots, /noindex/i, pathname);

  assert.ok(document.title && !titles.has(document.title), pathname);
  titles.add(document.title);

  const headings = document.querySelectorAll("main h1");
  assert.equal(headings.length, 1, pathname);
  assert.equal(headings[0].closest("[hidden]"), null, pathname);
}`,
        ),
        text(
          "jsdom does not run the page's scripts by default, which is what you want here. The test sees the same HTML as a crawler that does not run JavaScript.",
        ),
      ],
    },
    {
      heading: "Running it on every pull request",
      blocks: [
        text("The script needs a production build, because the development server produces different HTML."),
        code(
          "yaml",
          `- name: Build
  run: yarn build

- name: Check the rendered pages
  run: |
    yarn start --port 4317 &
    site_pid=$!
    trap 'kill "$site_pid" 2>/dev/null || true' EXIT
    timeout 30s bash -c 'until curl -sf http://localhost:4317/ -o /dev/null; do sleep 1; done'
    node scripts/check-discoverability.mjs http://localhost:4317`,
        ),
        text("Because every pull request already builds the site, the extra cost is a few seconds."),
      ],
    },
    {
      heading: "Keep a list of the pages that must exist",
      blocks: [
        text(
          "A script that reads only the sitemap has a blind spot. If a change removes ten pages from the sitemap, the remaining pages all pass.",
        ),
        text(
          "Commit a file that lists each URL that should be indexed, and compare it with the sitemap. This site's list also records the question each page answers, which makes two pages with the same purpose easy to spot in review. Removing a page then becomes a visible decision.",
        ),
      ],
    },
    {
      heading: "What this does not tell you",
      blocks: [
        list(
          "Whether search engines have indexed a page. Use Search Console and Bing Webmaster Tools for that.",
          "Whether the content is useful, or matches what people search for.",
          "Whether a CDN or firewall blocks crawlers in production, because the test runs against a local server.",
        ),
      ],
    },
  ],
  sources: [
    { label: "The full script on GitHub", href: "https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/blob/main/scripts/check-discoverability.mjs" },
    { label: "The CI workflow of this site", href: "https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/tree/main/.github/workflows" },
    { label: "Next.js: sitemap file convention", href: "https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap" },
    { label: "jsdom", href: "https://github.com/jsdom/jsdom" },
  ],
  projects: [],
  topics: ["nextjs-development"],
};
