import { describe, expect, it } from "vitest";
import { type ExperienceData, experiences } from "@/config/experience";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  breadcrumbListJsonLd,
  contactPageJsonLd,
  organizationRoleJsonLd,
  personJsonLd,
  advisoryServicesJsonLd,
  caseStudyJsonLd,
  JsonLdScript,
  PERSON_ID,
  workHistoryJsonLd,
} from "./jsonld";

const baseExperience: ExperienceData = {
  slug: "test-role",
  title: "Engineer",
  company: "Test Co",
  location: "Remote",
  type: "remote",
  startDate: "Jan 2020",
  endDate: "Dec 2020",
  updatedAt: "2020-12",
  summary: "Engineer at Test Co.",
  description: "Did things.",
  highlights: [],
  skills: ["TypeScript"],
  companyUrl: "https://example.com",
  isWeb3: false,
};

describe("caseStudyJsonLd", () => {
  it("identifies the portfolio article and cites the product and repository separately", () => {
    const project = projects.find((entry) => entry.slug === "repovitals")!;
    const url = `${siteConfig.url}/projects/${project.slug}`;

    expect(caseStudyJsonLd(project)).toMatchObject({
      "@type": "Article",
      "@id": `${url}#case-study`,
      url,
      mainEntityOfPage: url,
      author: { "@id": PERSON_ID },
      citation: [project.link, project.repoLink],
      image: expect.arrayContaining([
        expect.stringMatching(/\/images\/projects\/shots\/repovitals-light-1\.webp$/),
      ]),
    });
  });

  it("deduplicates a repository that is also the project link", () => {
    const repo = "https://github.com/example/project";
    expect(caseStudyJsonLd({ ...projects[0], link: repo, repoLink: repo }).citation)
      .toEqual([repo]);
  });
});

describe("person worksFor", () => {
  it("only lists organizations for roles that are still current", () => {
    const person = personJsonLd();
    const current = experiences
      .filter((exp) => exp.endDate === "Present")
      .map((exp) => exp.company);
    const worksFor = person.worksFor as Array<{ name: string }>;
    expect(worksFor.map((org) => org.name)).toEqual(current);

    const former = experiences
      .filter((exp) => exp.endDate !== "Present")
      .map((exp) => exp.company)
      .filter((company) => !current.includes(company));
    for (const company of former) {
      expect(worksFor.map((org) => org.name)).not.toContain(company);
    }
  });
});

describe("@context placement", () => {
  it("is declared on the graph root only, never on @graph nodes", () => {
    const graphs = [
      workHistoryJsonLd(experiences),
      advisoryServicesJsonLd([
        { name: "Advisory", description: "Advice." },
      ]),
    ];
    for (const graph of graphs) {
      expect(graph["@context"]).toBe("https://schema.org");
      for (const node of graph["@graph"]) {
        expect(node).not.toHaveProperty("@context");
      }
    }
  });

  it("omits @context from node helpers meant for @graph composition", () => {
    const nodes = [
      organizationRoleJsonLd(baseExperience),
      breadcrumbListJsonLd([{ name: "Home", item: "https://example.com" }]),
      caseStudyJsonLd(projects[0]),
      contactPageJsonLd("https://example.com/contact"),
    ];
    for (const node of nodes) {
      expect(node).not.toHaveProperty("@context");
    }
  });

  it("keeps @context on the standalone Person document", () => {
    expect(personJsonLd()["@context"]).toBe("https://schema.org");
  });
});

describe("organizationRoleJsonLd", () => {
  it("omits endDate for a current role instead of emitting null", () => {
    const node = organizationRoleJsonLd({
      ...baseExperience,
      endDate: "Present",
    });
    expect(node).not.toHaveProperty("endDate");
    expect(JSON.stringify(node)).not.toContain('"endDate":null');
    expect(node.startDate).toBe("2020-01");
  });

  it("serializes endDate for a past role", () => {
    const node = organizationRoleJsonLd(baseExperience);
    expect(node.endDate).toBe("2020-12");
  });
});

describe("JsonLdScript", () => {
  it("preserves the serialized text without letting it end the script tag", () => {
    const data = { description: "</script><p>Example</p>" };
    const html = renderToStaticMarkup(createElement(JsonLdScript, { data }));
    const json = html.slice(html.indexOf(">") + 1, html.lastIndexOf("</script>"));
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(data);
  });
});

describe("person details", () => {
  it("publishes the Montreal address", () => {
    const node = personJsonLd();
    expect(node.address).toMatchObject({ addressLocality: "Montreal", addressCountry: "CA" });
  });
});
