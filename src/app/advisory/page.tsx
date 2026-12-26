import { DocPage, DocSection } from "@/components/DocPage";
import { advisoryServices } from "@/config/advisory";
import { siteConfig } from "@/config/site";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  advisoryServicesJsonLd,
} from "@/utils/jsonld";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI and Web3 engineering advisory",
  description:
    "Web3 and AI advisory with Marc-Aurèle Besner: smart contract architecture, SDKs and DevTooling, and engineering strategy. Hourly, retainer, or project-based.",
  keywords: [
    "Web3 Advisory",
    "Smart Contract Consultant",
    "Solidity Advisory",
    "Web3 Consultant",
    "Smart Contract Architect",
    "AI Agents Consultant",
    "Marc-Aurèle Besner",
  ],
  alternates: { canonical: "/advisory" },
  openGraph: {
    title: `Advisory | ${siteConfig.name}`,
    description:
      "Web3 and AI advisory with Marc-Aurèle Besner — smart contracts, SDKs, and engineering strategy.",
    type: "website",
    url: "/advisory",
    siteName: siteConfig.name,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Advisory | ${siteConfig.name}`,
    description:
      "Web3 and AI advisory with Marc-Aurèle Besner — smart contracts, SDKs, and engineering strategy.",
    creator: siteConfig.twitterHandle,
    images: ["/twitter-image"],
  },
};

const engagementTypes = [
  {
    label: "Hourly",
    description: "Flexible consulting for specific questions or code reviews",
  },
  {
    label: "Retainer",
    description: "Ongoing advisory with dedicated weekly hours",
  },
  {
    label: "Project-Based",
    description: "Fixed-scope engagements for defined deliverables",
  },
];

const faqs = [
  {
    question: "What types of projects do you take on?",
    answer:
      "Early-stage Web3, AI, and developer-tooling teams. I focus on smart contracts, SDKs, AI agents, and infrastructure: anything where deep technical expertise compounds with product judgment.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Most engagements kick off within one to two weeks. I reply to inbound within two business days and can usually fit a discovery call inside the same week.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes. Standard mutual NDAs are no problem. I can also work inside your existing legal templates.",
  },
  {
    question: "What's your typical engagement size?",
    answer:
      "Anything from a one-hour code review to multi-month retainers. Project-based work is usually scoped between 2 and 12 weeks.",
  },
  {
    question: "Do you write code, or just advise?",
    answer:
      "Both. Architecture reviews, design docs, and code audits are common. I also embed as a hands-on engineer for SDKs, smart contracts, and infrastructure when that is the fastest path to shipping.",
  },
];

export default function AdvisoryPage() {
  const serviceJsonLd = advisoryServicesJsonLd(advisoryServices);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Advisory", item: `${siteConfig.url}/advisory` },
      ]),
      ...serviceJsonLd["@graph"],
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <DocPage
      trail={[{ label: "Home", href: "/" }, { label: "Advisory" }]}
      title="Work with me"
      intro="I advise early-stage Web3 and AI teams on smart contracts, infrastructure, developer experience, and engineering strategy. Whether you need architecture guidance, code reviews, or hands-on engineering support, I can help you ship with confidence."
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <div className="actions">
        <Link className="btn" href="/contact">
          Get in touch <i aria-hidden="true">→</i>
        </Link>
      </div>
      <DocSection heading="Services">
        {advisoryServices.map((service) => (
          <div key={service.name} className="doc-item">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            {service.topic && (
              <p>
                <Link href={`/expertise/${service.topic}`}>
                  See related work<span className="sr-only">: {service.name}</span>
                </Link>
              </p>
            )}
          </div>
        ))}
      </DocSection>
      <DocSection heading="Engagement types">
        <dl className="doc-facts">
          {engagementTypes.map((type) => (
            <div key={type.label}>
              <dt>{type.label}</dt>
              <dd>{type.description}</dd>
            </div>
          ))}
        </dl>
      </DocSection>
      <DocSection heading="Frequently asked questions">
        {faqs.map((faq) => (
          <div key={faq.question} className="doc-item">
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </DocSection>
      <DocSection heading="Ready to talk?">
        <p>
          Send a short note about your project and what you&apos;re trying to ship. I&apos;ll reply within two
          business days.
        </p>
        <p>
          <Link href="/contact">Get in touch</Link>
        </p>
      </DocSection>
    </DocPage>
  );
}
