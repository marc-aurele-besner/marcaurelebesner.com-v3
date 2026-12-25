import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const server = new URL(process.argv[2] ?? "http://localhost:3000");
const intents = JSON.parse(await readFile(new URL("../.discoverability/intents.json", import.meta.url), "utf8"));
const canonicalOrigin = new URL(intents[0].url).origin;
const portfolio = intents.filter(({ status, url }) => status === "live" && !new URL(url).pathname.startsWith("/board"));
const gated = intents.filter(({ status }) => status === "noindex");
const normalize = (href) => new URL(href).href;
const bot = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

function fetchPage(path) {
  return fetch(new URL(path, server), {
    headers: { "User-Agent": bot },
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
}

async function requireOk(path) {
  const response = await fetchPage(path);
  assert.equal(response.status, 200, `${path} should return HTTP 200`);
  return response;
}

async function documentAt(path, contentType = "text/html") {
  const response = await requireOk(path);
  assert.ok(response.headers.get("content-type")?.startsWith(contentType), `${path} should serve ${contentType}`);
  const { window } = new JSDOM(await response.text(), {
    contentType: contentType.endsWith("+xml") ? "application/xml" : contentType,
  });
  return { window, response };
}

const { window: sitemapWindow } = await documentAt("/sitemap.xml", "application/xml");
const urls = [...sitemapWindow.document.querySelectorAll("url > loc")].map((loc) => normalize(loc.textContent.trim()));
sitemapWindow.close();
assert.equal(new Set(urls).size, urls.length, "sitemap URLs must be unique");
for (const { url } of portfolio) {
  assert.ok(urls.includes(url), `${url} is missing from the sitemap`);
}

const robots = await (await requireOk("/robots.txt")).text();
assert.match(robots, new RegExp(`^Sitemap: ${RegExp.escape(canonicalOrigin)}/sitemap\\.xml$`, "mi"));
assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/mi, "robots.txt blocks the entire site");

const pages = new Map();
const descriptions = new Set();
const titles = new Set();

for (const url of urls) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, canonicalOrigin, `${url} should use the canonical host`);
  const { window, response } = await documentAt(pathname);
  const doc = window.document;
  const meta = (key) => doc.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.content;

  assert.equal(normalize(doc.querySelector('link[rel="canonical"]')?.href), url, `${pathname} should be self-canonical`);
  assert.equal(normalize(meta("og:url")), url, `${pathname} should have a matching Open Graph URL`);
  assert.ok(meta("og:image") && meta("twitter:image"), `${pathname} should include both share images`);
  assert.doesNotMatch(
    [meta("robots"), meta("googlebot"), response.headers.get("X-Robots-Tag")].join(" "),
    /\b(?:noindex|none)\b/i,
    `${pathname} must be indexable`,
  );

  const description = meta("description")?.trim();
  assert.ok(description && !descriptions.has(description), `${pathname} has a missing or duplicate description`);
  descriptions.add(description);
  assert.ok(doc.title.trim() && !titles.has(doc.title.trim()), `${pathname} has a missing or duplicate title`);
  titles.add(doc.title.trim());

  const headings = doc.querySelectorAll("main h1");
  assert.equal(headings.length, 1, `${pathname} should have one main H1`);
  assert.ok(headings[0].textContent.trim(), `${pathname} should have H1 text`);
  assert.equal(headings[0].closest("[hidden]"), null, `${pathname} hides its H1 until JavaScript runs`);

  const ld = [...doc.querySelectorAll('script[type="application/ld+json"]')];
  assert.ok(ld.length > 0, `${pathname} is missing JSON-LD`);
  for (const script of ld) {
    assert.doesNotThrow(() => JSON.parse(script.textContent), `${pathname} contains invalid JSON-LD`);
  }

  pages.set(url, [...doc.querySelectorAll("a[href]")].map((link) => new URL(link.getAttribute("href"), url)));
  if (/^\/(?:projects|writing)\/[^/]+$/.test(pathname)) {
    const alternate = doc.querySelector('link[rel="alternate"][type="text/markdown"]');
    const alternateUrl = `${url}/markdown`;
    assert.equal(alternate?.href, alternateUrl, `${pathname} should advertise its own Markdown alternate`);
    const markdown = await requireOk(`${pathname}/markdown`);
    assert.match(markdown.headers.get("content-type") ?? "", /^text\/markdown\b/i);
    assert.equal(markdown.headers.get("link"), `<${url}>; rel="canonical"`);
    assert.ok((await markdown.text()).startsWith(`# ${headings[0].textContent.trim()}\n`));
  }
  window.close();
}

const home = `${canonicalOrigin}/`;
const depths = new Map([[home, 0]]);
const queue = [home];
for (const url of queue) {
  for (const link of pages.get(url) ?? []) {
    if (link.origin !== canonicalOrigin) continue;
    const target = `${link.origin}${link.pathname}`;
    if (!depths.has(target) && pages.has(target)) {
      depths.set(target, depths.get(url) + 1);
      queue.push(target);
    }
  }
}
for (const url of urls) {
  assert.ok((depths.get(url) ?? Infinity) <= 2, `${url} should be reachable from home within two clicks`);
}

for (const { url } of gated) {
  const { pathname } = new URL(url);
  assert.ok(!urls.includes(url), `${pathname} must stay out of the sitemap`);
  const { window } = await documentAt(pathname);
  assert.match(window.document.querySelector('meta[name="robots"]')?.content ?? "", /\bnoindex\b/i);
  assert.equal((await fetchPage(`${pathname}/markdown`)).status, 404);
  window.close();
}

const { window: feedWindow } = await documentAt("/feed.xml", "application/rss+xml");
const feedLinks = [...feedWindow.document.querySelectorAll("item > link")].map((link) => normalize(link.textContent));
feedWindow.close();
assert.deepEqual(
  feedLinks.toSorted(),
  urls.filter((url) => /^\/writing\/[^/]+$/.test(new URL(url).pathname)).toSorted(),
  "the feed should list every note",
);

for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const file = await requireOk(path);
  assert.match(file.headers.get("content-type") ?? "", /^text\/markdown\b/i);
  assert.equal(file.headers.get("x-robots-tag"), "noindex");
  const markdown = await file.text();
  const contentLinks = urls.filter((url) => /^\/(?:projects|writing|expertise)\/[^/]+$/.test(new URL(url).pathname));
  for (const url of contentLinks) {
    assert.ok(markdown.includes(url), `${path} is missing ${url}`);
  }
}

console.log(`Checked ${urls.length} sitemap pages, their HTML link paths, and the portfolio’s Markdown exports.`);
