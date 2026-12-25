import { type NoteData, code, list, table, text } from "./types";

export const nextjsLlmsTxtMarkdown: NoteData = {
  slug: "nextjs-llms-txt-markdown",
  title: "llms.txt and Markdown pages in the Next.js App Router",
  seoTitle: "How to add llms.txt and Markdown pages to Next.js",
  description:
    "Generate llms.txt and a Markdown version of each page from the same data as your Next.js routes, with the right headers, and what to expect from it.",
  summary:
    "Use static route handlers that build the Markdown from the same data as your pages, so the two cannot drift apart. Serve it as `text/markdown`, point its canonical header at the HTML page, and link to it from the page. Google ignores llms.txt, so treat it as a convenience for AI agents, not as a ranking factor.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "What each file is for",
      blocks: [
        table(
          ["File", "Purpose"],
          ["`/llms.txt`", "A short Markdown index: who or what the site is about, and links to the main pages"],
          ["`/llms-full.txt`", "The full content in one file, for an agent that wants everything at once"],
          ["A Markdown version of each page", "The page's content without navigation, scripts or layout"],
        ),
        text(
          "The first and third come from the [llms.txt proposal](https://llmstxt.org/). `llms-full.txt` is a common addition. The simplest version is a file in `public`, but a hand-written file is out of date as soon as someone edits a page and forgets it.",
        ),
      ],
    },
    {
      heading: "Generate llms.txt from your data",
      blocks: [
        text("A folder name can contain a dot, so the route handler lives at `app/llms.txt/route.ts`."),
        code(
          "ts",
          `import { buildLlmsTxt } from "@/utils/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}`,
        ),
        text(
          "`force-static` renders the file at build time. `noindex` keeps the file out of search results, where the HTML pages should appear. `buildLlmsTxt` is an ordinary function that loops over the same arrays as the pages and the sitemap.",
        ),
      ],
    },
    {
      heading: "Add a Markdown version of each page",
      blocks: [
        text("Put a second route handler below the page, at `app/writing/[slug]/markdown/route.ts`."),
        code(
          "ts",
          `export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const note = getNoteBySlug((await params).slug);
  if (!note) return new Response("Not found", { status: 404 });

  return new Response(buildNoteMarkdown(note), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: \`<https://example.com/writing/\${note.slug}>; rel="canonical"\`,
    },
  });
}`,
        ),
        text(
          "The `Link` header tells search engines that the HTML page is the original, so the two versions do not compete.",
        ),
      ],
    },
    {
      heading: "Tell agents that it exists",
      blocks: [
        text("Next.js can add the link to the page's head through the metadata API."),
        code(
          "ts",
          `export const metadata = {
  alternates: {
    canonical: "/writing/my-note",
    types: { "text/markdown": "/writing/my-note/markdown" },
  },
};`,
        ),
        text("Link to the same address from `llms.txt`, so an agent that starts there can skip the HTML."),
      ],
    },
    {
      heading: "Mistakes to avoid",
      blocks: [
        list(
          "Relative links. An agent may read the file outside your site, so make every link absolute.",
          "Pages you keep out of the index. Apply the same filter to `llms.txt` as to your sitemap.",
          "Extra claims. The Markdown should say what the page says, and nothing more.",
          "No test. A check in CI should request each file and compare it with the sitemap, as in these [SEO regression tests](/writing/seo-regression-tests-nextjs).",
        ),
      ],
    },
    {
      heading: "What to expect",
      blocks: [
        text(
          "Google says you do not need AI text files or Markdown to appear in its search results, and that [Google Search ignores llms.txt](https://developers.google.com/search/docs/appearance/ai-features). I have no measurements yet that show more visits or citations from these files.",
        ),
        text(
          "The reason to do it is practical. An agent that a person sends to your site gets clean text in one request. On a site that already keeps its content as data, it is a small addition. If your pages are not readable without JavaScript, [fix that first](/writing/nextjs-loading-hidden-html).",
        ),
      ],
    },
  ],
  sources: [
    { label: "The llms.txt proposal", href: "https://llmstxt.org/" },
    { label: "Google: AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
    { label: "Next.js: route handlers", href: "https://nextjs.org/docs/app/getting-started/route-handlers" },
    { label: "This site's Markdown builder on GitHub", href: "https://github.com/marc-aurele-besner/marcaurelebesner.com-v3/blob/main/src/utils/llms.ts" },
  ],
  projects: [],
  topics: ["nextjs-development"],
};
