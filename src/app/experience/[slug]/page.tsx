import { experiences, getExperienceBySlug, getAdjacentExperiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import Badge from "@/components/Badge";
import Breadcrumbs from "@/components/Breadcrumbs";
import DateRange from "@/components/DateRange";
import { DocSection } from "@/components/DocPage";
import ExperiencePositions from "@/components/ExperiencePositions";
import RelatedReading from "@/components/RelatedReading";
import { getTopicsForRole } from "@/config/topics";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locationRepeatsType, workTypeLabel } from "@/utils/location";
import { Metadata } from "next";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  organizationRoleJsonLd,
  experiencePageJsonLd,
} from "@/utils/jsonld";

interface ExperiencePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return experiences.map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  const title = `${experience.title} at ${experience.company}`;
  // Keep the <title> within 70 characters: drop the site-name suffix when it would overflow.
  const pageTitle =
    `${title} | ${siteConfig.name}`.length > 70 ? { absolute: title } : title;
  const description = experience.summary;
  const url = `/experience/${slug}`;

  return {
    title: pageTitle,
    description,
    keywords: [
      experience.title,
      experience.company,
      ...experience.skills.slice(0, 5),
      "Web3",
      "Blockchain",
      "Software Engineer",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      type: "article",
      url,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      creator: siteConfig.twitterHandle,
    },
  };
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    notFound();
    return null; // Explicitly return null after notFound()
  }

  const { prev: prevExperience, next: nextExperience } = getAdjacentExperiences(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      experiencePageJsonLd(experience),
      organizationRoleJsonLd(experience),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Experience", item: `${siteConfig.url}/experience` },
        {
          name: `${experience.title} at ${experience.company}`,
          item: `${siteConfig.url}/experience/${slug}`,
        },
      ]),
    ],
  };

  const { companyUrl, company, positions } = experience;
  const neighbours = [
    { role: prevExperience, label: "← Previous" },
    { role: nextExperience, label: "Next →" },
  ];

  return (
    <div className="wrap doc">
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <Breadcrumbs
        className="doc-trail"
        items={[
          { label: "Home", href: "/" },
          { label: "Experience", href: "/experience" },
          { label: `${experience.title} at ${company}` },
        ]}
      />
      <h1>{experience.title}</h1>
      <p className="doc-intro">
        {companyUrl ? (
          <a href={companyUrl} target="_blank" rel="noopener noreferrer">
            {company}
          </a>
        ) : (
          company
        )}
      </p>
      <p className="doc-meta doc-meta-row">
        <DateRange startDate={experience.startDate} endDate={experience.endDate} />
        {!locationRepeatsType(experience.location, experience.type) && <span>{experience.location}</span>}
        <span>{workTypeLabel(experience.type)}</span>
      </p>
      {positions && positions.length > 1 && (
        <DocSection heading="Positions">
          <ExperiencePositions positions={positions} />
        </DocSection>
      )}
      <DocSection heading="The role">
        <p>{experience.description}</p>
      </DocSection>
      {experience.highlights.length > 0 && (
        <DocSection heading="Key achievements">
          <ul>
            {experience.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </DocSection>
      )}
      <DocSection heading="Technologies used">
        <div className="flex flex-wrap gap-2">
          {experience.skills.map((skill) => (
            <Badge key={skill} text={skill} />
          ))}
        </div>
      </DocSection>
      <RelatedReading topics={getTopicsForRole(slug)} />
      <nav className="role-nav" aria-label="Experience navigation">
        {neighbours.map(({ role, label }) =>
          role ? (
            <Link key={label} href={`/experience/${role.slug}`}>
              <small>{label}</small>
              <div>
                <b>{role.title}</b>
                <span>{role.company}</span>
              </div>
            </Link>
          ) : (
            <span key={label} />
          ),
        )}
      </nav>
    </div>
  );
}
