import { describe, it, expect } from "vitest";
import { projects } from "./projects";
import { projectDetails, getProjectDetail } from "./project-details";

describe("project details", () => {
  it("only describes projects that exist", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const slug of Object.keys(projectDetails)) expect(slugs.has(slug)).toBe(true);
  });

  it("keeps every entry non-empty and complete", () => {
    for (const [slug, d] of Object.entries(projectDetails)) {
      expect(Object.keys(d).length, slug).toBeGreaterThan(0);
      d.stats?.forEach((s) => expect(s.value && s.label, slug).toBeTruthy());
      d.flow?.forEach((s) => expect(s.title, slug).toBeTruthy());
      d.features?.forEach((f) => expect(f.title && f.text, slug).toBeTruthy());
    }
  });

  it("merges design tokens and packages into the detail", () => {
    const d = getProjectDetail("payxor");
    expect(d?.design?.palette.length).toBeGreaterThan(0);
    expect(d?.packages?.items.map((p) => p.name)).toContain("@payxor/sdk");
    expect(getProjectDetail("skillable")?.stats?.[0]).toEqual({ value: "161", label: "Agent Skills" });
  });

  it("looks up by slug", () => {
    expect(getProjectDetail("payxor")?.stats?.[0].value).toBe("7");
    expect(getProjectDetail("nope")).toBeUndefined();
  });
});
