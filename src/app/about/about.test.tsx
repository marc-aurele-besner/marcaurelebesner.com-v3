import { render, screen, within } from "@testing-library/react";
import { shortBio } from "@/config/about";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import AboutPage, { metadata } from "./page";

describe("about page", () => {
  it("states who the person is, with career, profiles and biography", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1, name: `About ${siteConfig.name}` })).toBeInTheDocument();
    expect(screen.getByText(shortBio)).toBeInTheDocument();
    for (const exp of experiences) {
      const links = screen.getAllByRole("link", { name: `${exp.title}, ${exp.company}` });
      expect(links[0]).toHaveAttribute("href", `/experience/${exp.slug}`);
    }
    const profiles = screen.getByRole("heading", { name: "Official profiles" }).closest("section")!;
    expect(within(profiles).getByRole("link", { name: "GitHub" })).toHaveAttribute("href", siteConfig.links.github);
  });

  it("makes the shared Person node its main entity", () => {
    render(<AboutPage />);
    const graph = JSON.parse(screen.getByTestId("json-ld").textContent!)["@graph"];
    const personId = `${siteConfig.url}/#person`;
    expect(graph[0]).toMatchObject({ "@type": "AboutPage", mainEntity: { "@id": personId } });
    expect(graph[1]).toMatchObject({ "@type": "Person", "@id": personId, mainEntityOfPage: `${siteConfig.url}/about` });
    expect(graph[1].sameAs).toEqual(expect.arrayContaining(siteConfig.person.otherProfiles));
    expect(metadata.alternates?.canonical).toBe("/about");
  });
});
