import { render, screen } from "@testing-library/react";
import ExperiencePage from "./page";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({
    children,
    href,
  }: React.PropsWithChildren<{ href: string }>) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("@/components/Breadcrumbs", () => ({
  __esModule: true,
  default: ({ items }: { items: { label: string; href?: string }[] }) => (
    <nav aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={i}>{item.label}</li>
        ))}
      </ol>
    </nav>
  ),
}));

describe("ExperiencePage", () => {
  it("renders an h1 with 'Experience'", () => {
    render(<ExperiencePage />);
    expect(screen.getByRole("heading", { level: 1, name: "Experience" })).toBeInTheDocument();
  });

  it("links every role to its page", () => {
    render(<ExperiencePage />);
    for (const exp of experiences) {
      expect(document.querySelector(`a[href="/experience/${exp.slug}"]`)).toHaveTextContent(exp.title);
    }
  });

  it("lists the role pages in the collection graph", () => {
    render(<ExperiencePage />);
    const script = screen.getByTestId("json-ld") as HTMLScriptElement;
    const json = JSON.parse(script.innerHTML);
    const collection = json["@graph"].find(
      (n: { "@type": string }) => n["@type"] === "CollectionPage",
    );
    expect(collection.url).toBe(`${siteConfig.url}/experience`);
    expect(collection.mainEntity["@type"]).toBe("ItemList");
    expect(collection.mainEntity.itemListElement.map((entry: { url: string }) => entry.url).sort())
      .toEqual(experiences.map((exp) => `${siteConfig.url}/experience/${exp.slug}`).sort());
  });
});
