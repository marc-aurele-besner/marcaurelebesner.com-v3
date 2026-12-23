import { render, screen, cleanup, within } from "@testing-library/react";
import ProjectPage, { generateStaticParams, generateMetadata } from "./page";
import * as projectModule from "@/config/projects";
import * as siteConfigModule from "@/config/site";
import { notFound } from "next/navigation";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
}));

// Mock components
vi.mock("next/link", () => ({
  __esModule: true,
  default: vi.fn(({ children, href }) => <a href={href}>{children}</a>),
}));
vi.mock("next/image", () => ({
  __esModule: true,
  default: vi.fn((props) => {
    const { priority, ...rest } = props;
    return <img {...rest} priority={priority ? "true" : undefined} />;
  }),
}));
vi.mock("@/components/CaseStudyPlate", () => ({
  __esModule: true,
  CaseStudyPlate: vi.fn(({ alt }) => <div data-testid="case-plate">{alt}</div>),
  BackToWork: vi.fn(({ children }) => <a href="/#work">{children}</a>),
  NextCaseLink: vi.fn(({ slug, children }) => <a href={`/projects/${slug}`}>{children}</a>),
}));

// Mock project data
const mockProjects = [
  {
    slug: "proj-1",
    title: "Project 1",
    summary: "Summary of Proj 1",
    description: "Full description of Proj 1",
    projectType: "personal" as const,
    updatedAt: "2024-05",
    imageSrc: "/image1.png",
    imageAlt: "Alt 1",
    repoLink: "https://github.com/repo1",
    link: "https://link1.com",
    badges: ["React", "Node"],
    highlights: ["Highlight 1", "Highlight 2"],
    problem: "Problem of Proj 1",
    role: "Role on Proj 1",
    outcome: "Outcome of Proj 1",
  },
  {
    slug: "proj-2",
    title: "Project 2",
    summary: "Summary of Proj 2",
    description: "Full description of Proj 2",
    projectType: "work" as const,
    updatedAt: "2024-05",
    imageSrc: "/image2.png",
    imageAlt: "Alt 2",
    repoLink: "https://github.com/repo2",
    link: "https://link2.com",
    badges: ["Vue", "TypeScript"],
    highlights: ["Highlight 3", "Highlight 4"],
  },
  {
    slug: "proj-3",
    title: "Project 3",
    summary: "Summary of Proj 3",
    description: "Full description of Proj 3",
    projectType: "personal" as const,
    updatedAt: "2024-05",
    imageSrc: "/image3.png",
    imageAlt: "Alt 3",
    repoLink: undefined,
    link: undefined,
    badges: ["Angular", "Go"],
    highlights: [],
    noindex: true,
  },
];

describe("Project Page", () => {
  let originalProjects: typeof projectModule.projects;
  let originalGetProjectBySlug: typeof projectModule.getProjectBySlug;
  let originalGetAdjacentProjects: typeof projectModule.getAdjacentProjects;
  let originalSiteConfig: typeof siteConfigModule.siteConfig;

  beforeEach(() => {
    originalProjects = projectModule.projects;
    Object.defineProperty(projectModule, "projects", {
      value: mockProjects,
      writable: true,
    });

    originalGetProjectBySlug = projectModule.getProjectBySlug;
    Object.defineProperty(projectModule, "getProjectBySlug", {
      value: (slug: string) => mockProjects.find((p) => p.slug === slug),
      writable: true,
    });

    originalGetAdjacentProjects = projectModule.getAdjacentProjects;
    Object.defineProperty(projectModule, "getAdjacentProjects", {
      value: (slug: string) => {
        const idx = mockProjects.findIndex((p) => p.slug === slug);
        if (idx === -1) return { prev: null, next: null };
        return {
          prev: idx > 0 ? mockProjects[idx - 1] : null,
          next: idx < mockProjects.length - 1 ? mockProjects[idx + 1] : null,
        };
      },
      writable: true,
    });

    originalSiteConfig = siteConfigModule.siteConfig;
    Object.defineProperty(siteConfigModule, "siteConfig", {
      value: {
        ...originalSiteConfig,
        name: "Mock Name",
        url: "https://mock.com",
        twitterHandle: "@mockhandle",
      },
      writable: true,
    });
    vi.clearAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(projectModule, "projects", {
      value: originalProjects,
      writable: true,
    });
    Object.defineProperty(projectModule, "getProjectBySlug", {
      value: originalGetProjectBySlug,
      writable: true,
    });
    Object.defineProperty(projectModule, "getAdjacentProjects", {
      value: originalGetAdjacentProjects,
      writable: true,
    });
    Object.defineProperty(siteConfigModule, "siteConfig", {
      value: originalSiteConfig,
      writable: true,
    });
    cleanup(); // Clean up the DOM after each test
    vi.restoreAllMocks();
  });

  it("should generate static params correctly", async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([{ slug: "proj-1" }, { slug: "proj-2" }, { slug: "proj-3" }]);
  });

  describe("generateMetadata", () => {
    it("should return correct metadata for a found project", async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: "proj-1" }) });
      expect(metadata.title).toBe("Project 1");
      expect(metadata.description).toBe("Summary of Proj 1 A case study by Mock Name.");
      expect(metadata.keywords).toContain("Personal Project");
      expect(metadata.alternates?.types?.["text/markdown"]).toEqual([
        { url: "/projects/proj-1/markdown", title: "Project 1 case study" },
      ]);
    });

    it("should not set robots for indexable projects", async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: "proj-1" }) });
      expect(metadata.robots).toBeUndefined();
    });

    it("should mark noindex projects as noindex, follow", async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: "proj-3" }) });
      expect(metadata.robots).toEqual({ index: false, follow: true });
      expect(metadata.alternates?.types).toBeUndefined();
    });

    it("should include work project keyword for non-personal projects", async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: "proj-2" }) });
      expect(metadata.keywords).toContain("Work Project");
    });

    it("should return 'Project Not Found' metadata for an unknown project", async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: "unknown" }) });
      expect(metadata.title).toBe("Project Not Found");
    });
  });

  describe("ProjectPage", () => {
    it("should call notFound if project is not found", async () => {
      await expect(ProjectPage({ params: Promise.resolve({ slug: "unknown" }) })).resolves.toBe(null);
      expect(notFound).toHaveBeenCalled();
    });

    it("should render the case-study header for a found project", async () => {
      render(await ProjectPage({ params: Promise.resolve({ slug: "proj-1" }) }));

      expect(screen.getByRole("heading", { level: 1, name: "Project 1" })).toBeInTheDocument();
      // without a card: the summary as subtitle, the project type as role, the first badges as stack
      expect(screen.getByText("Summary of Proj 1.")).toBeInTheDocument();
      expect(screen.getByText("Personal Project")).toBeInTheDocument();
      expect(screen.getByText("React, Node")).toBeInTheDocument();
      expect(screen.getByText("2024")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "link1.com ↗" })).toHaveAttribute("href", "https://link1.com");
      expect(screen.getByTestId("case-plate")).toHaveTextContent("Alt 1");
      expect(screen.getByRole("link", { name: "← All work" })).toHaveAttribute("href", "/#work");

      const script = document.querySelector('script[type="application/ld+json"]');
      expect(script).toBeInTheDocument();
      const json = JSON.parse(script?.textContent || '{}');
      expect(json["@graph"][0].name).toBe("Project 1");
    });

    it("should render problem, role, and outcome sections when provided", async () => {
      render(await ProjectPage({ params: Promise.resolve({ slug: "proj-1" }) }));

      expect(screen.getByRole("heading", { name: "The problem" })).toBeInTheDocument();
      expect(screen.getByText("Problem of Proj 1")).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "My role" })).toBeInTheDocument();
      expect(screen.getByText("Role on Proj 1")).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "What shipped" })).toBeInTheDocument();
      expect(screen.getByText("Outcome of Proj 1")).toBeInTheDocument();
    });

    it("should fall back to the description when there is no case-study copy", async () => {
      render(await ProjectPage({ params: Promise.resolve({ slug: "proj-2" }) }));

      expect(screen.queryByRole("heading", { name: "The problem" })).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "My role" })).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "What shipped" })).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Overview" })).toBeInTheDocument();
      expect(screen.getByText("Full description of Proj 2")).toBeInTheDocument();
    });

    it("should omit the link when a project has neither a site nor a repository", async () => {
      render(await ProjectPage({ params: Promise.resolve({ slug: "proj-3" }) }));

      expect(screen.queryByText("Link")).not.toBeInTheDocument();
    });

    it("should link to the next project", async () => {
      render(await ProjectPage({ params: Promise.resolve({ slug: "proj-2" }) }));

      const nextLink = screen.getByRole("link", { name: /Next project/i });
      expect(nextLink).toHaveAttribute("href", "/projects/proj-3");
      expect(within(nextLink).getByText("Project 3")).toBeInTheDocument();
    });
  });
});
