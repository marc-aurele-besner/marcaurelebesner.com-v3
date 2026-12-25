import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import { siteConfig } from "@/config/site";
import { topics } from "@/config/topics";
import { JsonLdScript, breadcrumbListJsonLd, portfolioCollectionJsonLd } from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";

const description =
  "What Marc-Aurèle Besner builds, with the evidence: AI products, MCP servers, Solidity contracts, coding-agent tools, TypeScript SDKs, indexers and Next.js apps.";

export const metadata = pageMetadata({
  title: "Engineering expertise: AI, SDKs and Web3",
  description,
  path: "/expertise",
});

export default function ExpertisePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      portfolioCollectionJsonLd(
        "/expertise",
        `${siteConfig.name} — Expertise`,
        description,
        topics.map((topic) => ({ name: topic.name, path: `/expertise/${topic.slug}` })),
      ),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Expertise", item: `${siteConfig.url}/expertise` },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Expertise" }]}
      title="Expertise"
      intro="Seven areas I work in. Each page lists the projects, packages and roles behind it, so you can check the work instead of taking my word for it."
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <DocSection heading="Areas">
        <DocLinks
          links={topics.map((topic) => ({
            href: `/expertise/${topic.slug}`,
            label: topic.name,
            text: topic.intro,
          }))}
        />
      </DocSection>
    </DocPage>
  );
}
