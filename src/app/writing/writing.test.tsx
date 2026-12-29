import { render, screen } from "@testing-library/react";
import { notes } from "@/config/notes";
import { siteConfig } from "@/config/site";
import { buildFeed } from "@/utils/feed";
import NotePage, { generateMetadata, generateStaticParams } from "./[slug]/page";
import { GET } from "./[slug]/markdown/route";
import ResourceShelf from "@/components/ResourceShelf";
import WritingPage from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("writing", () => {
  it("lists every note", () => {
    render(<WritingPage />);
    for (const note of notes) {
      expect(screen.getByRole("link", { name: note.title })).toHaveAttribute("href", `/writing/${note.slug}`);
    }
    expect(generateStaticParams()).toHaveLength(notes.length);
  });

  it("shows the latest notes on the home page and links to the rest", () => {
    render(<ResourceShelf />);
    expect(screen.getByRole("link", { name: notes[0].title })).toHaveAttribute("href", `/writing/${notes[0].slug}`);
    expect(screen.getByRole("link", { name: `All ${notes.length} notes` })).toHaveAttribute("href", "/writing");
  });

  it("renders a note with its answer, date, code, table and sources", async () => {
    const note = notes.find(({ slug }) => slug === "eip-712-signed-quotes")!;
    const { container } = render(await NotePage(params(note.slug)));
    expect(screen.getByRole("heading", { level: 1, name: note.title })).toBeInTheDocument();
    expect(screen.getByText(note.summary)).toBeInTheDocument();
    expect(container.querySelector("time")).toHaveAttribute("datetime", note.published);
    expect(container.querySelector("pre code")).toHaveTextContent("getQuote");
    expect(screen.getByRole("table")).toBeInTheDocument();
    for (const source of note.sources) {
      expect(screen.getByRole("link", { name: source.label })).toHaveAttribute("href", source.href);
    }
    const [article] = JSON.parse(screen.getByTestId("json-ld").textContent!)["@graph"];
    expect(article).toMatchObject({
      "@type": "TechArticle",
      headline: note.title,
      datePublished: note.published,
      author: { "@id": `${siteConfig.url}/#person` },
    });
  });

  it("dates notes in their metadata and advertises Markdown", async () => {
    const [note] = notes;
    const metadata = await generateMetadata(params(note.slug));
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: note.published });
    expect(metadata.alternates?.types?.["text/markdown"]).toBeDefined();
  });

  it("serves notes as Markdown with absolute links", async () => {
    const response = await GET(new Request("https://example.com"), params("eip-712-signed-quotes"));
    const markdown = await response.text();
    expect(markdown).toMatch(/^# EIP-712 signed quotes/);
    expect(markdown).toContain(`](${siteConfig.url}/projects/payxor)`);
    expect(markdown).not.toContain("](/");
    expect((await GET(new Request("https://example.com"), params("nope"))).status).toBe(404);
  });

  it("publishes a well-formed feed with one item per note", () => {
    const feed = new DOMParser().parseFromString(buildFeed(), "text/xml");
    expect(feed.querySelectorAll("item")).toHaveLength(notes.length);
    expect(feed.querySelector("item > guid")?.textContent).toBe(`${siteConfig.url}/writing/${notes[0].slug}`);
  });
});
