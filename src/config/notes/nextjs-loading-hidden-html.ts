import { type NoteData, code, list, table, text } from "./types";

export const nextjsLoadingHiddenHtml: NoteData = {
  slug: "nextjs-loading-hidden-html",
  title: "Next.js loading.tsx can hide static content from crawlers",
  seoTitle: "Next.js loading.tsx hides content without JavaScript",
  description:
    "Why a loading.tsx file can leave a static Next.js page showing only its fallback without JavaScript, the 12,800-byte React limit behind it, and how to check.",
  summary:
    "Adding `loading.tsx` wraps a page in a Suspense boundary. When the finished content is larger than about 12.8 kB, React sends the fallback first and puts the real content in a hidden element that JavaScript moves into place. This happens on fully static pages too. If the page does not need a loading state, delete the file.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "What went wrong on this site",
      blocks: [
        text(
          "In December 2026 I crawled this site without running JavaScript. On 17 of its 25 indexable project and experience pages, the `h1` was missing from the visible part of `main`. The text was in the response, but inside a hidden element near the end of the document.",
        ),
        text(
          "Every one of those pages was generated at build time, so nothing was loading. The cause was a `loading.tsx` file next to each dynamic route, which showed a placeholder for content that was already there.",
        ),
      ],
    },
    {
      heading: "Reproducing it",
      blocks: [
        text(
          "To confirm the cause, I built the current site twice with Next.js 16.5.3. The second build had one difference, this file in the two dynamic routes:",
        ),
        code(
          "tsx",
          `export default function Loading() {
  return <p>Loading</p>;
}`,
        ),
        table(
          ["Measured in the built HTML", "Without the file", "With the file"],
          ["Detail pages built", "28", "28"],
          ["Pages whose `h1` is in a hidden element", "0", "12"],
          ["Words visible in `main`, median page", "156", "76"],
          ["Words visible in `main`, `/projects/antler-labs`", "153", "1"],
        ),
        text("That page is the worst case. The only word left in `main` was \"Loading\"."),
      ],
    },
    {
      heading: "Why only some pages are affected",
      blocks: [
        text(
          "Size separates the two groups exactly. The largest page that rendered normally had 10,097 characters of HTML inside `main`. The smallest page with hidden content had 10,964.",
        ),
        text(
          "React's server renderer explains it. A completed Suspense boundary is written in place while the output stays small. Once the bytes already sent plus the boundary go over `progressiveChunkSize`, React writes the fallback and sends the content later as a hidden segment. The default limit is 12,800 bytes, and the count includes the header and other markup sent before the page.",
        ),
        text(
          "That makes the bug easy to miss. A short test page looks fine, and the same route breaks when someone adds a few paragraphs or images.",
        ),
      ],
    },
    {
      heading: "Does it matter for search?",
      blocks: [
        text(
          "For Google, probably less than it looks. Google renders pages with a recent version of Chromium, and the Next.js documentation says streaming does not affect SEO.",
        ),
        text(
          "Other readers are different. Google's own guide notes that [not all bots can run JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics). A tool that extracts the text of `main` from the raw response gets the word \"Loading\". A visitor whose script fails to load sees the same thing.",
        ),
      ],
    },
    {
      heading: "How to check your pages",
      blocks: [
        text("Look for a hidden segment in the raw response. React gives these elements an ID that starts with `S:`."),
        code("bash", `curl -s https://example.com/your-page | grep -o '<div hidden id="S:[0-9a-f]*"'`),
        text(
          "Any output means that some content depends on JavaScript to become visible. Check your longest pages, not your shortest.",
        ),
        text(
          "For a permanent check, parse the HTML and fail the build when the main heading is hidden. I describe that setup in [SEO regression tests for Next.js](/writing/seo-regression-tests-nextjs).",
        ),
      ],
    },
    {
      heading: "How to fix it",
      blocks: [
        list(
          "If the route is static, delete `loading.tsx`. There is nothing to wait for.",
          "If one part of the page is slow, put a `Suspense` boundary around that part only, and keep the heading and main text outside it.",
          "Check parent folders. A `loading.tsx` higher up also wraps the pages below it.",
          "Rebuild and test the largest page of the route again.",
        ),
      ],
    },
  ],
  sources: [
    { label: "Next.js: loading.js file convention", href: "https://nextjs.org/docs/app/api-reference/file-conventions/loading" },
    { label: "React: Suspense reference", href: "https://react.dev/reference/react/Suspense" },
    { label: "Google: JavaScript SEO basics", href: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
    { label: "The fix on this site, pull request 371", href: "https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/pull/371" },
  ],
  projects: [],
  topics: ["nextjs-development"],
};
