import { render, screen } from "@testing-library/react";
import ProjectsPage from "./page";
import { displayName, isProjectIndexable, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({
    children,
    href,
    ...rest
  }: React.PropsWithChildren<{ href: string }>) => (
    <a href={href} {...rest}>
      {children}
    </a>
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

vi.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
  getImageProps: ({ src }: { src: string }) => ({ props: { src } }),
}));

describe("ProjectsPage", () => {
  it("renders an h1 with 'Projects'", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
  });

  it("describes the project pages as they are", () => {
    render(<ProjectsPage />);
    expect(
      screen.queryByText(/Each project page includes the problem/),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/Most project pages cover the problem, my role/),
    ).toBeInTheDocument();
  });

  it("renders the full list of projects as detail links", () => {
    render(<ProjectsPage />);
    for (const project of projects) {
      expect(document.querySelector(`a[href="/projects/${project.slug}"]`)).toHaveTextContent(displayName(project));
    }
  });

  it("lists the indexable portfolio pages in the collection graph", () => {
    render(<ProjectsPage />);
    const script = screen.getByTestId("json-ld") as HTMLScriptElement;
    const json = JSON.parse(script.innerHTML);
    const collection = json["@graph"].find(
      (n: { "@type": string }) => n["@type"] === "CollectionPage",
    );
    expect(collection.url).toBe(`${siteConfig.url}/projects`);
    expect(collection.mainEntity["@type"]).toBe("ItemList");
    const urls = collection.mainEntity.itemListElement.map(
      (entry: { url: string }) => entry.url,
    );
    expect(urls.sort()).toEqual(projects.filter(isProjectIndexable)
      .map((project) => `${siteConfig.url}/projects/${project.slug}`).sort());
  });
});
