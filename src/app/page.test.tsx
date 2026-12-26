import { render, screen } from "@testing-library/react";
import HomePage from "./page";
import { experiences } from "@/config/experience";
import { notes } from "@/config/notes";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { topics } from "@/config/topics";

// Mock imported components
vi.mock("@/components/Hero", () => ({ default: () => <div>MockHero</div> }));
vi.mock("@/components/WorkGrid", () => ({
  default: ({ projects }: { projects: { slug: string }[] }) => (
    <div>MockWorkGrid: {projects.map((p) => p.slug).join(",")}</div>
  ),
}));
vi.mock("@/components/ContactSection", () => ({ default: () => <div>MockContact</div> }));

describe("HomePage", () => {
  it("should render every chapter, with every project, role and topic", () => {
    render(<HomePage />);
    expect(screen.getByText("MockHero")).toBeInTheDocument();
    expect(
      screen.getByText(
        /MockWorkGrid: opendrift,repovitals,bedtimewhitepaper,antler-labs,vibeinprod,circus-connect,chaptrly,channlize,mymultisig,fileonchain,payxor,skillable,astral-block-explorer,autonomys-auto-sdk,ai3-info,eternal-mint,plantswap-finance,collage-of-myself,oamo,golf-alpine/,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(`All ${projects.length} projects, 2022 to 2026.`)).toBeInTheDocument();
    for (const role of experiences) {
      expect(document.querySelector(`a[href="/experience/${role.slug}"]`)).toHaveTextContent(role.title);
    }
    for (const topic of topics) {
      expect(screen.getByRole("link", { name: topic.name })).toHaveAttribute("href", `/expertise/${topic.slug}`);
    }
    expect(screen.getByText("MockContact")).toBeInTheDocument();
  });

  it("should offer the latest notes, install commands and the free report", () => {
    render(<HomePage />);
    expect(screen.getByRole("link", { name: notes[0].title })).toHaveAttribute("href", `/writing/${notes[0].slug}`);
    expect(screen.getByRole("link", { name: `All ${notes.length} notes` })).toHaveAttribute("href", "/writing");
    expect(screen.getAllByRole("button", { name: /^Copy install/ })).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Get the free report" })).toBeInTheDocument();
  });

  it("should render an enriched Person + work-history JSON-LD graph", () => {
    render(<HomePage />);
    const script = screen.getByTestId("json-ld") as HTMLScriptElement;
    expect(script).toBeInTheDocument();
    const json = JSON.parse(script.innerHTML);
    expect(json["@context"]).toBe("https://schema.org");
    expect(Array.isArray(json["@graph"])).toBe(true);

    const person = json["@graph"].find(
      (n: { "@type": string }) => n["@type"] === "Person",
    );
    expect(person).toBeDefined();
    expect(person.name).toBe(siteConfig.name);
    expect(person.jobTitle).toBe(siteConfig.role);
    expect(person.image).toBeUndefined();
    expect(person.knowsAbout).toEqual(
      expect.arrayContaining([
        "Web3",
        "Smart Contracts",
        "Solidity",
        "AI Agents",
        "DevTooling",
      ]),
    );
    expect(person.hasOccupation[0]["@type"]).toBe("Occupation");
    expect(person.worksFor.length).toBeGreaterThan(0);

    const orgRoles = json["@graph"].filter(
      (n: { "@type": string }) => n["@type"] === "OrganizationRole",
    );
    expect(orgRoles.length).toBeGreaterThan(0);
    expect(orgRoles[0]["@reverse"].member["@type"]).toBe("Organization");
    expect(orgRoles[0].member["@id"]).toBe(person["@id"]);
  });

  it("should mark the homepage as a ProfilePage of the Person on a WebSite", () => {
    render(<HomePage />);
    const json = JSON.parse(
      (screen.getByTestId("json-ld") as HTMLScriptElement).innerHTML,
    );
    const byType = (type: string) =>
      json["@graph"].find((n: { "@type": string }) => n["@type"] === type);

    const person = byType("Person");
    const website = byType("WebSite");
    const profile = byType("ProfilePage");
    expect(person["@id"]).toBe(`${siteConfig.url}/#person`);
    expect(website.url).toBe(siteConfig.url);
    expect(website.author["@id"]).toBe(person["@id"]);
    expect(profile.mainEntity["@id"]).toBe(person["@id"]);
    expect(profile.isPartOf["@id"]).toBe(website["@id"]);
  });
});
