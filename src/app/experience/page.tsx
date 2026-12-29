import { DocPage } from "@/components/DocPage";
import ExperienceList from "@/components/ExperienceList";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import { toRoleView } from "@/utils/experienceListing";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  portfolioCollectionJsonLd,
} from "@/utils/jsonld";
import type { Metadata } from "next";

const description =
  "Career timeline of Marc-Aurèle Besner — Web3, AI, and developer-tooling roles across Autonomys, Oamo, Gluwa, and more.";

export const metadata: Metadata = {
  title: "AI and Web3 engineering experience",
  description,
  keywords: [
    "Web3 Experience",
    "Smart Contract Engineer Experience",
    "AI Engineer Experience",
    "Solidity Engineer",
    "Marc-Aurèle Besner",
  ],
  alternates: { canonical: "/experience" },
  openGraph: {
    title: `Experience | ${siteConfig.name}`,
    description:
      "Career timeline of Marc-Aurèle Besner — Web3, AI, and developer-tooling roles.",
    type: "website",
    url: "/experience",
    siteName: siteConfig.name,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Experience | ${siteConfig.name}`,
    description:
      "Career timeline of Marc-Aurèle Besner — Web3, AI, and developer-tooling roles.",
    creator: siteConfig.twitterHandle,
    images: ["/twitter-image"],
  },
};

export default function ExperiencePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      portfolioCollectionJsonLd(
        "/experience",
        `${siteConfig.name} — Experience`,
        description,
        experiences.map((exp) => ({
          name: `${exp.title} at ${exp.company}`,
          path: `/experience/${exp.slug}`,
        })),
      ),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Experience", item: `${siteConfig.url}/experience` },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Experience" }]}
      title="Experience"
      intro="The full timeline, most recent first: Web3, AI, and engineering leadership roles across startups and protocols."
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <ExperienceList roles={experiences.map(toRoleView)} />
    </DocPage>
  );
}
