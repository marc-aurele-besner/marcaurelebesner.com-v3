import { aboutFaqs, facts, shortBio } from "./about";
import { experiences } from "./experience";
import { notes, getNoteBySlug, getNotesForProject, getNotesForTopic, getRelatedNotes } from "./notes";
import { getOpenSourceGroups } from "./open-source";
import { isProjectIndexable, projects } from "./projects";
import { topics, getTopicsForProject, getTopicsForRole } from "./topics";

const indexable = new Set(projects.filter(isProjectIndexable).map((p) => p.slug));
const roles = new Set(experiences.map((e) => e.slug));
const paths = new Set([
  "/", "/about", "/projects", "/experience", "/advisory", "/contact", "/expertise", "/writing", "/open-source",
  ...[...indexable].map((slug) => `/projects/${slug}`),
  ...[...roles].map((slug) => `/experience/${slug}`),
  ...topics.map(({ slug }) => `/expertise/${slug}`),
  ...notes.map(({ slug }) => `/writing/${slug}`),
]);
const internalLinks = (value: unknown) =>
  [...JSON.stringify(value).matchAll(/\]\((\/[^)]*)\)/g)].map(([, href]) => href);

describe("expertise topics", () => {
  it("back every page with indexable projects, known roles and answers", () => {
    for (const topic of topics) {
      expect(topic.work.length, topic.slug).toBeGreaterThanOrEqual(3);
      expect(topic.roles.length, topic.slug).toBeGreaterThan(0);
      expect(topic.faqs.length, topic.slug).toBeGreaterThan(0);
      for (const { slug } of topic.work) expect(indexable, `${topic.slug} -> ${slug}`).toContain(slug);
      for (const slug of topic.roles) expect(roles, `${topic.slug} -> ${slug}`).toContain(slug);
    }
  });

  it("can be found from a project or a role", () => {
    expect(getTopicsForProject("payxor").map((t) => t.slug)).toContain("mcp-servers");
    expect(getTopicsForRole("gluwa").map((t) => t.slug)).toEqual(["smart-contracts"]);
  });
});

describe("notes", () => {
  it("cite sources and reference known projects and topics", () => {
    const topicSlugs = new Set(topics.map(({ slug }) => slug));
    for (const note of notes) {
      expect(note.sources.length, note.slug).toBeGreaterThan(0);
      expect(note.updated >= note.published, note.slug).toBe(true);
      for (const slug of note.projects) expect(indexable, note.slug).toContain(slug);
      for (const slug of note.topics) expect(topicSlugs, note.slug).toContain(slug);
    }
  });

  it("suggest other notes on the same topic", () => {
    const note = getNoteBySlug("nextjs-loading-hidden-html")!;
    const related = getRelatedNotes(note).map(({ slug }) => slug);
    expect(related).toContain("seo-regression-tests-nextjs");
    expect(related).not.toContain(note.slug);
    expect(related.length).toBeLessThanOrEqual(3);
  });

  it("are listed newest first and found by project and topic", () => {
    const dates = notes.map((note) => note.published);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(getNotesForProject("payxor").length).toBeGreaterThan(0);
    expect(getNotesForTopic("mcp-servers").length).toBeGreaterThan(0);
  });
});

describe("search metadata", () => {
  it("keeps slugs and descriptions unique, and descriptions within a search snippet", () => {
    for (const entries of [topics, notes]) {
      expect(new Set(entries.map((entry) => entry.slug)).size).toBe(entries.length);
    }
    const descriptions = [...topics, ...notes].map((entry) => entry.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const title of [...topics, ...notes].map((entry) => entry.seoTitle ?? (entry as { title: string }).title)) {
      expect(title.length, title).toBeLessThanOrEqual(65);
    }
    for (const description of descriptions) expect(description.length, description).toBeLessThanOrEqual(165);
  });

  it("only links to pages that exist and are indexable", () => {
    for (const href of internalLinks([topics, notes, facts])) expect(paths).toContain(href);
  });
});

describe("about page copy", () => {
  it("names the current employer and links only to real pages", () => {
    const current = experiences.find((exp) => exp.endDate === "Present")!;
    expect(shortBio).toContain(current.company);
    expect(facts.find(({ label }) => label === "Current position")?.value).toContain(`/experience/${current.slug}`);
    expect(aboutFaqs.length).toBeGreaterThan(0);
  });
});

describe("open source groups", () => {
  it("list each package or repository once, over https", () => {
    const items = getOpenSourceGroups().flatMap((group) => group.items);
    expect(items.map((item) => item.name)).toEqual(expect.arrayContaining(["@payxor/sdk", "mymultisig-mcp", "skillable"]));
    expect(new Set(items.map((item) => item.href)).size).toBe(items.length);
    for (const item of items) expect(item.href).toMatch(/^https:\/\//);
  });
});
