import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import InlineText from "@/components/InlineText";
import { aboutFaqs, facts, shortBio } from "@/config/about";
import { experiences } from "@/config/experience";
import { siteConfig, socialLinks } from "@/config/site";
import { topics } from "@/config/topics";
import {
  JsonLdScript,
  PERSON_ID,
  WEBSITE_ID,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  person,
} from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";

const description =
  "Who Marc-Aurèle Besner is: an AI and Web3 engineer in Montreal, with current role, career history, areas of work, official profiles and a short biography.";

export const metadata = pageMetadata({
  title: "About Marc-Aurèle Besner, AI and Web3 engineer",
  description,
  path: "/about",
});

export default function AboutPage() {
  const url = `${siteConfig.url}/about`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": url,
        url,
        name: `About ${siteConfig.name}`,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      person(),
      faqPageJsonLd(aboutFaqs),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "About", item: url },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "About" }]}
      title={`About ${siteConfig.name}`}
      intro={`I am an AI and Web3 engineer in ${siteConfig.city}. ${siteConfig.about.lead} ${siteConfig.about.leadMuted}`}
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <DocSection heading="Facts">
        <dl className="doc-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><InlineText text={value} /></dd>
            </div>
          ))}
        </dl>
      </DocSection>
      <DocSection heading="Areas of work">
        <DocLinks
          links={topics.map((topic) => ({ href: `/expertise/${topic.slug}`, label: topic.name, text: topic.description }))}
        />
      </DocSection>
      <DocSection heading="Career">
        <DocLinks
          links={experiences.map((exp) => ({
            href: `/experience/${exp.slug}`,
            label: `${exp.title}, ${exp.company}`,
            note: `${exp.startDate} to ${exp.endDate}`,
            text: exp.listing?.summary ?? exp.summary,
          }))}
        />
      </DocSection>
      <DocSection heading="Official profiles">
        <DocLinks
          links={[
            ...socialLinks.map(({ href, title }) => ({ href, label: title })),
            ...siteConfig.person.otherProfiles.map((href) => ({ href, label: "npm" })),
          ]}
        />
      </DocSection>
      <DocSection heading="Short biography">
        <p>For event pages, articles and directories. You can copy this text as it is.</p>
        <blockquote>{shortBio}</blockquote>
      </DocSection>
      <DocSection heading="Questions">
        {aboutFaqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </DocSection>
      <DocSection heading="Contact">
        <p>
          <InlineText text="[Send a message](/contact) about a project, or read about [advisory work](/advisory). I reply within two business days." />
        </p>
      </DocSection>
    </DocPage>
  );
}
