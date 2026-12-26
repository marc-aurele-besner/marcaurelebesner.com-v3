import { DocPage } from "@/components/DocPage";
import ProjectBrowser from "@/components/ProjectBrowser";
import { getSelectedWork, isProjectIndexable } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { topics } from "@/config/topics";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  portfolioCollectionJsonLd,
} from "@/utils/jsonld";
import type { Metadata } from "next";

const description =
  "Web3, AI, and developer-tooling projects by Marc-Aurèle Besner. Solidity smart contracts, SDKs, block explorers, and AI agents.";

export const metadata: Metadata = {
  title: "AI, Web3 and developer tool projects",
  description,
  keywords: [
    "Web3 Projects",
    "Smart Contract Projects",
    "AI Projects",
    "SDK Projects",
    "Blockchain Portfolio",
    "Marc-Aurèle Besner",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description:
      "Web3, AI, and developer-tooling projects by Marc-Aurèle Besner.",
    type: "website",
    url: "/projects",
    siteName: siteConfig.name,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${siteConfig.name}`,
    description:
      "Web3, AI, and developer-tooling projects by Marc-Aurèle Besner.",
    creator: siteConfig.twitterHandle,
    images: ["/twitter-image"],
  },
};

const topicFilters = topics.map((topic) => ({
  slug: topic.slug,
  label: topic.shortName ?? topic.name,
  projects: topic.work.map(({ slug }) => slug),
}));

export default function ProjectsPage() {
  const projects = getSelectedWork();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      portfolioCollectionJsonLd(
        "/projects",
        `${siteConfig.name} — Projects`,
        description,
        projects.filter(isProjectIndexable).map((project) => ({
          name: project.title,
          path: `/projects/${project.slug}`,
        })),
      ),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Projects", item: `${siteConfig.url}/projects` },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      title="Projects"
      intro="A cross-section of Web3, AI, and developer-tooling work from 2022 to today. Most project pages cover the problem, my role, the stack and what shipped; a few are short summaries."
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <ProjectBrowser projects={projects} topics={topicFilters} />
    </DocPage>
  );
}
