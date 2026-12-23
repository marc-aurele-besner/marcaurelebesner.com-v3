import Breadcrumbs from "@/components/Breadcrumbs";
import { ExperienceCard } from "@/components/ExperienceCard";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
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
  const web3 = experiences.filter((exp) => exp.isWeb3);
  const other = experiences.filter((exp) => !exp.isWeb3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      portfolioCollectionJsonLd(
        "/experience",
        `${siteConfig.name} — Experience`,
        description,
        [...web3, ...other].map((exp) => ({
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
    <div className="wrap py-8">
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <Breadcrumbs
        className="mb-6"
        items={[
          { label: "Home", href: "/" },
          { label: "Experience" },
        ]}
      />

      <header className="mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white/95">
          Experience
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-grayTone max-w-2xl">
          The full timeline, most-recent first. Web3, AI, and engineering
          leadership roles across startups and protocols.
        </p>
        <p className="mt-2 text-sm text-slate-500 dark:text-grayTone/80">
          {experiences.length} roles · {web3.length} Web3
        </p>
      </header>

      <section aria-labelledby="web3-experience" className="mb-10">
        <h2
          id="web3-experience"
          className="text-xl font-bold text-slate-900 dark:text-white/95 mb-6"
        >
          Web3 &amp; AI
        </h2>
        <div className="space-y-6">
          {web3.map((exp) => (
            <ExperienceCard key={exp.slug} {...exp} />
          ))}
        </div>
      </section>

      {other.length > 0 && (
        <section aria-labelledby="earlier-experience" className="mb-10">
          <h2
            id="earlier-experience"
            className="text-xl font-bold text-slate-900 dark:text-white/95 mb-6"
          >
            Earlier experience
          </h2>
          <div className="space-y-4">
            {other.map((exp) => (
              <ExperienceCard key={exp.slug} {...exp} minimal />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
