import { type ExperienceData, experiences } from "@/config/experience";
import { displayName, type ProjectData } from "@/config/projects";
import type { NoteData } from "@/config/notes";
import { getProjectShots } from "@/config/project-shots";
import { siteConfig } from "@/config/site";
import { toIsoMonthOrYear } from "@/utils/date";

/**
 * Centralized JSON-LD helpers.
 *
 * All helpers return plain objects suitable for serialization into a
 * `<script type="application/ld+json">` tag. The wrapper component
 * `JsonLdScript` injects the script and is safe to render from server
 * components, so structured data always ships in initial HTML.
 */

/**
 * A schema.org node. Nodes carry no `@context`: they are meant to be
 * placed inside a `@graph` whose root declares the context once.
 */
export interface JsonLdNode {
  "@type": string;
  [key: string]: unknown;
}

/**
 * A standalone JSON-LD document with a single root node.
 */
export interface JsonLdDocument extends JsonLdNode {
  "@context": "https://schema.org";
}

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
}

/** Stable node ids so pages can reference the same Person and WebSite. */
export const PERSON_ID = `${siteConfig.url}/#person`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

const profileUrls = (): string[] => [
  siteConfig.links.github,
  siteConfig.links.linkedin,
  siteConfig.links.twitter,
  siteConfig.links.instagram,
  ...siteConfig.person.otherProfiles,
];

const personReference = () => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: siteConfig.name,
  url: siteConfig.url,
});

/** The full Person node. Other pages should reference it by `PERSON_ID`. */
export function person(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    alternateName: siteConfig.person.alternateName,
    url: siteConfig.url,
    mainEntityOfPage: `${siteConfig.url}/about`,
    award: siteConfig.person.awards,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    ...(siteConfig.person.image && {
      image: `${siteConfig.url}${siteConfig.person.image}`,
    }),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: "QC",
      addressCountry: "CA",
    },
    ...(siteConfig.person.email ? { email: siteConfig.person.email } : {}),
    ...(siteConfig.person.alumniOf.length
      ? {
          alumniOf: siteConfig.person.alumniOf.map((name) => ({
            "@type": "EducationalOrganization",
            name,
          })),
        }
      : {}),
    knowsAbout: siteConfig.person.knowsAbout,
    hasOccupation: siteConfig.person.hasOccupation.map((entry) => ({
      "@type": "Occupation",
      name: entry.role,
      occupationLocation: {
        "@type": "Country",
        name: "Canada",
      },
      description: entry.occupation,
    })),
    sameAs: profileUrls(),
    worksFor: experiences
      .filter((exp) => exp.endDate === "Present")
      .map((exp) => ({
        "@type": "Organization",
        name: exp.company,
        url: exp.companyUrl,
      })),
  };
}

/**
 * Homepage Person schema, exposed as a top-level (non-graph) document so
 * the JSON-LD in `<head>` is small and easy for crawlers to parse.
 */
export function personJsonLd(): JsonLdDocument {
  return { "@context": "https://schema.org", ...person() };
}

/**
 * BreadcrumbList entries for a typical detail-page trail.
 */
export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function breadcrumbListJsonLd(
  items: ReadonlyArray<BreadcrumbItem>,
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function organizationRoleJsonLd(exp: ExperienceData): JsonLdNode {
  const startDate = toIsoMonthOrYear(exp.startDate);
  const endDate = toIsoMonthOrYear(exp.endDate);
  const url = `${siteConfig.url}/experience/${exp.slug}`;

  return {
    "@type": exp.companyUrl ? "OrganizationRole" : "Role",
    "@id": `${url}#role`,
    url,
    roleName: exp.title,
    description: exp.description,
    ...(startDate && { startDate }),
    ...(endDate && { endDate }),
    ...(exp.companyUrl && {
      member: personReference(),
      "@reverse": {
        member: { "@type": "Organization", name: exp.company, url: exp.companyUrl },
      },
    }),
  };
}

export function experiencePageJsonLd(exp: ExperienceData): JsonLdNode {
  const url = `${siteConfig.url}/experience/${exp.slug}`;
  return {
    "@type": "WebPage",
    "@id": url,
    url,
    name: `${exp.title} at ${exp.company}`,
    description: exp.summary,
    isPartOf: { "@id": WEBSITE_ID },
    about: personReference(),
    mainEntity: { "@id": `${url}#role` },
  };
}

export function portfolioCollectionJsonLd(
  path: `/${string}`,
  name: string,
  description: string,
  entries: ReadonlyArray<{ name: string; path: string }>,
): JsonLdNode {
  const url = `${siteConfig.url}${path}`;
  return {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    author: personReference(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: entries.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        url: `${siteConfig.url}${entry.path}`,
      })),
    },
  };
}

/**
 * WebSite node: names the site and ties it to its author, which helps
 * search engines show the right site name and AI engines attribute it.
 */
export function websiteJsonLd(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

/**
 * ProfilePage node: Google's recommended markup for a page about one
 * person, with the Person as its main entity.
 */
export function profilePageJsonLd(): JsonLdNode {
  return {
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/#profilepage`,
    url: siteConfig.url,
    name: `${siteConfig.name} — ${siteConfig.role}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
}

/**
 * Work history graph for the homepage. Combines the WebSite, ProfilePage
 * and Person schema with one OrganizationRole per experience, surfaced
 * as a `@graph` so that the homepage advertises the work history directly.
 */
export function workHistoryJsonLd(
  items: ReadonlyArray<ExperienceData>,
): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      profilePageJsonLd(),
      person(),
      ...items.map(organizationRoleJsonLd),
    ],
  };
}

/** A portfolio case study, with optional links to the product and its source. */
export function caseStudyJsonLd(project: ProjectData): JsonLdNode {
  const url = `${siteConfig.url}/projects/${project.slug}`;
  const images = getProjectShots(project.slug).map((shot) => `${siteConfig.url}${shot.src}`);
  const references = [...new Set(
    [project.link, project.repoLink].filter((href): href is string => Boolean(href)),
  )];

  return {
    "@type": "Article",
    "@id": `${url}#case-study`,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": `${siteConfig.url}/projects` },
    name: displayName(project),
    headline: displayName(project),
    description: project.summary,
    dateModified: project.updatedAt,
    author: personReference(),
    ...(images.length > 0 && { image: images }),
    ...(references.length > 0 && { citation: references }),
  };
}

/** A technical note, dated and tied to the site's author and its sources. */
export function noteJsonLd(note: NoteData): JsonLdNode {
  const url = `${siteConfig.url}/writing/${note.slug}`;
  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    isPartOf: { "@id": WEBSITE_ID },
    headline: note.title,
    description: note.description,
    inLanguage: "en",
    datePublished: note.published,
    dateModified: note.updated,
    image: `${url}/opengraph-image`,
    author: personReference(),
    publisher: personReference(),
    citation: note.sources.map((source) => source.href),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/** FAQPage node. Only use it for questions that are visible on the page. */
export function faqPageJsonLd(faqs: ReadonlyArray<FaqEntry>): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/**
 * Service schema for advisory offerings.
 */
export interface AdvisoryService {
  name: string;
  description: string;
}

export function advisoryServicesJsonLd(
  services: ReadonlyArray<AdvisoryService>,
): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: personReference(),
      serviceType: "Web3 and AI advisory",
      areaServed: "Worldwide",
    })),
  };
}

/**
 * ContactPage schema for the contact page.
 */
export function contactPageJsonLd(url: string): JsonLdNode {
  return {
    "@type": "ContactPage",
    url,
    name: `Contact ${siteConfig.name}`,
    description: `Get in touch with ${siteConfig.name} for collaboration, Web3 projects, blockchain consulting, or career opportunities.`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      ...personReference(),
      contactPoint: [
        {
          "@type": "ContactPoint",
          url: `${siteConfig.url}/contact`,
          contactType: "collaboration",
        },
      ],
    },
  };
}

/**
 * Renders a JSON-LD object as a server-friendly `<script>` tag. The
 * content is JSON-stringified on the server so it appears in the initial
 * HTML and is independent of any client JS execution. Extra attributes
 * (e.g. `data-testid`) are forwarded to the underlying script element.
 */
export function JsonLdScript({
  data,
  ...rest
}: { data: unknown } & React.HTMLAttributes<HTMLScriptElement>) {
  return (
    <script
      type="application/ld+json"
      {...rest}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
