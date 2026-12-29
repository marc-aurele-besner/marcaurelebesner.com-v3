import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import InlineText from "@/components/InlineText";
import { getOpenSourceGroups, isNpmPackage } from "@/config/open-source";
import { siteConfig } from "@/config/site";
import { JsonLdScript, PERSON_ID, WEBSITE_ID, breadcrumbListJsonLd } from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";

const description =
  "npm packages and GitHub repositories by Marc-Aurèle Besner: MCP servers, TypeScript SDKs, Solidity contracts, Agent Skills and Hardhat tools.";

export const metadata = pageMetadata({
  title: "Open source: npm packages and repositories",
  description,
  path: "/open-source",
});

export default function OpenSourcePage() {
  const groups = getOpenSourceGroups();
  const items = groups.flatMap((group) => group.items);
  const url = `${siteConfig.url}/open-source`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: `${siteConfig.name} — Open source`,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: item.href,
          })),
        },
      },
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Open source", item: url },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Open source" }]}
      title="Open source"
      intro="The npm packages and public repositories I have built or contributed to, grouped by product."
      meta={<a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">All repositories on GitHub</a>}
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      {groups.map((group) => (
        <DocSection key={group.heading} heading={group.heading}>
          {group.projectSlug === "autonomys-auto-sdk" && (
            <p>Published by Autonomys. I am one of the main contributors to the repository.</p>
          )}
          <DocLinks
            links={group.items.map((item) => ({
              href: item.href,
              label: item.name,
              text: item.text,
              note: item.version,
              copy: isNpmPackage(item) ? `npm i ${item.name}` : undefined,
            }))}
          />
          {group.projectSlug && (
            <p><InlineText text={`[${group.heading} case study](/projects/${group.projectSlug})`} /></p>
          )}
        </DocSection>
      ))}
    </DocPage>
  );
}
