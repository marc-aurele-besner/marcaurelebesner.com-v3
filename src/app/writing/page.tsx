import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import { notes } from "@/config/notes";
import { siteConfig } from "@/config/site";
import { formatDay } from "@/utils/date";
import { JsonLdScript, breadcrumbListJsonLd, portfolioCollectionJsonLd } from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";

const description =
  "Technical notes by Marc-Aurèle Besner on AI agents, smart contract wallets and Next.js, each based on published code or measurements.";

export const metadata = pageMetadata({
  title: "Technical notes: AI agents, smart contracts, Next.js",
  description,
  path: "/writing",
  types: { "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.name}: writing` }] },
});

export default function WritingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      portfolioCollectionJsonLd(
        "/writing",
        `${siteConfig.name} — Writing`,
        description,
        notes.map((note) => ({ name: note.title, path: `/writing/${note.slug}` })),
      ),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Writing", item: `${siteConfig.url}/writing` },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Writing" }]}
      title="Writing"
      intro="Technical notes drawn from the software I build. Each one links to the code it describes."
      meta={<a href="/feed.xml">RSS feed</a>}
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <DocSection heading="Notes">
        <DocLinks
          links={notes.map((note) => ({
            href: `/writing/${note.slug}`,
            label: note.title,
            text: note.description,
            note: formatDay(note.published),
          }))}
        />
      </DocSection>
    </DocPage>
  );
}
