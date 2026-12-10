import { type ExperienceData, experiences } from "@/config/experience";
import type { ProjectData } from "@/config/projects";
import { siteConfig } from "@/config/site";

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
];

/** Developer-facing projects (SDKs, libraries, CLIs) are not web apps. */
function isDeveloperTool(project: ProjectData): boolean {
  const badges = project.badges.map((b) => b.toLowerCase());
  if (["sdk", "developer tools", "open source"].some((b) => badges.includes(b))) {
    return true;
  }
  return /^https:\/\/(www\.)?(github\.com|npmjs\.com)\//.test(project.link ?? "");
}

function person(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    // A real portrait when configured, otherwise the social card.
    image: siteConfig.person.image
      ? `${siteConfig.url}${siteConfig.person.image}`
      : `${siteConfig.url}/opengraph-image`,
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

/**
 * Convert a "Apr 2024" / "2022" label to ISO-8601 month / year. Returns
 * `null` for unparseable input. Used to populate `startDate` and
 * `endDate` on OrganizationRole entries.
 */
function toIsoOrNull(label: string): string | null {
  const trimmed = label.trim();
  if (!trimmed) return null;
  if (/^\d{4}$/.test(trimmed)) return trimmed;
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (!match) return null;
  const monthNumber: Record<string, string> = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };
  const month = monthNumber[match[1] as keyof typeof monthNumber];
  if (!month) return null;
  return `${match[2]}-${month}`;
}

/**
 * OrganizationRole for a single experience entry, with a nested
 * Organization describing the employer. This is the schema.org
 * recommended way to represent a position on a CV.
 */
export function organizationRoleJsonLd(exp: ExperienceData): JsonLdNode {
  const start = toIsoOrNull(exp.startDate);
  const end = toIsoOrNull(exp.endDate);
  return {
    "@type": "OrganizationRole",
    roleName: exp.title,
    ...(start ? { startDate: start } : {}),
    // Current roles ("Present") have no end date; omit it rather than
    // serializing `null`.
    ...(end ? { endDate: end } : {}),
    description: exp.description,
    skills: exp.skills.join(", "),
    member: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    organization: {
      "@type": "Organization",
      name: exp.company,
      url: exp.companyUrl,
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
    sameAs: profileUrls(),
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

/**
 * SoftwareApplication schema for a project entry.
 */
export function softwareApplicationJsonLd(
  project: ProjectData,
  slug: string,
): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    image: `${siteConfig.url}${project.imageSrc}`,
    url: project.link ?? `${siteConfig.url}/projects/${slug}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(isDeveloperTool(project)
      ? { applicationCategory: "DeveloperApplication", operatingSystem: "Any" }
      : { applicationCategory: "WebApplication", operatingSystem: "Web" }),
    dateModified: project.updatedAt,
    ...(project.repoLink ? { codeRepository: project.repoLink } : {}),
    keywords: project.badges.join(", "),
  };
}

/**
 * Service schema for advisory offerings.
 */
export interface AdvisoryService {
  name: string;
  description: string;
}

export function professionalServiceJsonLd(
  services: ReadonlyArray<AdvisoryService>,
): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.description,
      provider: {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      serviceType: "Web3 Advisory",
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
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
