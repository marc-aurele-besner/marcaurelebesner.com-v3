import { matchesQuery, searchEntries } from "./search";
import { buildSearchIndex } from "./siteSearch";
import { notes } from "@/config/notes";
import { projects } from "@/config/projects";

describe("matchesQuery", () => {
  it("needs every word, in any order, without minding case or accents", () => {
    expect(matchesQuery("besner AURELE", "Marc-Aurèle Besner")).toBe(true);
    expect(matchesQuery("besner payments", "Marc-Aurèle Besner")).toBe(false);
    expect(matchesQuery("  ", "anything")).toBe(true);
  });
});

describe("site search", () => {
  const index = buildSearchIndex();

  it("covers every project and note, with links that are unique per kind and title", () => {
    const hrefs = index.map((e) => e.href);
    for (const { slug } of projects) expect(hrefs).toContain(`/projects/${slug}`);
    for (const { slug } of notes) expect(hrefs).toContain(`/writing/${slug}`);
    expect(new Set(index.map((e) => `${e.kind} ${e.title}`)).size).toBe(index.length);
  });

  it("puts title matches first", () => {
    const [first] = searchEntries(index, "multisig");
    expect(first).toMatchObject({ kind: "Project", title: "MyMultisig" });
    expect(searchEntries(index, "no such thing")).toEqual([]);
  });
});
