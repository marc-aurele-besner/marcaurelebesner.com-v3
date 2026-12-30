import { experiences } from "@/config/experience";
import { isProjectIndexable, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { buildLlmsFullTxt, buildLlmsTxt, buildProjectMarkdown } from "./llms";

describe("buildLlmsTxt", () => {
  const txt = buildLlmsTxt();

  it("starts with the llmstxt.org title and summary", () => {
    const [title, , summary] = txt.split("\n");
    expect(title).toBe(`# ${siteConfig.name}`);
    expect(summary).toBe(`> ${siteConfig.description}`);
  });

  it("links every experience page", () => {
    for (const exp of experiences) {
      expect(txt).toContain(`${siteConfig.url}/experience/${exp.slug}`);
    }
  });

  it("links indexable projects only", () => {
    for (const project of projects) {
      const link = `${siteConfig.url}/projects/${project.slug})`;
      const markdownLink = `${siteConfig.url}/projects/${project.slug}/markdown)`;
      if (isProjectIndexable(project)) expect(txt).toContain(link);
      else expect(txt).not.toContain(link);
      if (isProjectIndexable(project)) expect(txt).toContain(markdownLink);
      else expect(txt).not.toContain(markdownLink);
    }
  });

  it("names the current role from config", () => {
    const current = experiences.find((exp) => exp.endDate === "Present");
    if (current) {
      expect(txt).toContain(`${current.title} at ${current.company}`);
    }
  });

  it("points at the full file", () => {
    expect(txt).toContain(`${siteConfig.url}/llms-full.txt`);
  });
});

describe("buildProjectMarkdown", () => {
  it("includes the canonical URL, story, implementation details and screenshot references", () => {
    const project = projects.find((entry) => entry.slug === "opendrift")!;
    const text = buildProjectMarkdown(project);

    expect(text).toMatch(/^# OpenDrift\n/);
    expect(text).toContain(`Portfolio case study: ${siteConfig.url}/projects/opendrift`);
    expect(text).toContain(project.outcome);
    expect(text).toContain("1. One prompt goes in");
    expect(text).toContain(`${siteConfig.url}/images/projects/shots/opendrift-light-1.webp`);
  });
});

describe("buildLlmsFullTxt", () => {
  const txt = buildLlmsFullTxt();

  it("includes each role and indexable project description", () => {
    for (const exp of experiences) expect(txt).toContain(exp.description);
    for (const project of projects.filter(isProjectIndexable)) {
      expect(txt).toContain(project.description);
    }
  });

  it("leaves out noindex projects", () => {
    for (const project of projects.filter((p) => !isProjectIndexable(p))) {
      expect(txt).not.toContain(`/projects/${project.slug}`);
    }
  });
});
